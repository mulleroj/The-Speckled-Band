const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createServer } = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');

async function withLocalBrowser(t, callback) {
  const browser = await chromium.launch({ headless:true, ...(process.platform === 'win32' ? { channel:'chrome' } : {}) });
  const { createRequestHandler } = await import('../tools/serve.mjs');
  const server = createServer(createRequestHandler(root));
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); await browser.close(); });
  const context = await browser.newContext({ acceptDownloads:true });
  t.after(() => context.close());
  return callback(context, `http://127.0.0.1:${server.address().port}`);
}

test('M14.8 author launcher selects private loopback mode and isolated browser storage', () => {
  const cmd = fs.readFileSync(path.join(root, 'open-chapter-three-production-author-qa.cmd'), 'utf8');
  const launcher = fs.readFileSync(path.join(root, 'tools/start-full-game-author-playtest.ps1'), 'utf8');
  const bootstrap = fs.readFileSync(path.join(root, 'previews/m14.8-ch03-production/bootstrap.html'), 'utf8');
  assert.match(cmd, /-ChapterThreeProduction/);
  assert.match(launcher, /127\.0\.0\.1:\$port/);
  assert.match(launcher, /The-Speckled-Band-M14\.8-/);
  assert.match(launcher, /--user-data-dir=/);
  assert.match(bootstrap, /devProduction=ch03/);
  assert.match(bootstrap, /fixture\.chapters\?\.ch02\?\.completed !== true/);
  assert.match(bootstrap, /localStorage\.getItem\(saveKey\)/);
});

test('M14.8 bootstrap opens gated production S01 with an isolated synthetic save and real audio controls', async t => withLocalBrowser(t, async (context, base) => {
  const page = await context.newPage();
  await page.goto(`${base}/previews/m14.8-ch03-production/bootstrap.html`);
  await page.waitForURL(/\?chapter=ch03&devProduction=ch03$/);
  await page.locator('.ch03-production').waitFor();
  assert.equal(await page.locator('.ch03-production__visual h2').innerText(), 'Arrival at Leatherhead');
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('baker-street-save:v2:case.speckled-band')));
  assert.equal(save.version, 3);
  assert.equal(save.activeChapterId, 'ch02');
  assert.equal(save.chapters.ch02.completed, true);
  assert.equal(save.chapters.ch01.completed, true);
  assert.equal(save.chapters.ch03.sceneId, 'ch03.s01.arrival-leatherhead');
  assert.deepEqual(save.chapters.ch03.clues, []);
  assert.equal(await page.getByRole('heading', { level:2 }).evaluate(element => document.activeElement === element), true, 'the entered scene returns focus to its heading');
  assert.equal(await page.getByRole('button', { name:/Play audio:/ }).count(), 6);
  const audioButton = page.getByRole('button', { name:/Play audio:/ }).first();
  await audioButton.focus();
  assert.equal(await audioButton.evaluate(element => element.ownerDocument.activeElement === element), true);
  const audioSourceBlock = await page.locator('.audio-playback-control').first().evaluate(element => element.parentElement.dataset.contentId);
  assert.match(audioSourceBlock, /^ch03\.s01\./);
  assert.equal(await page.locator('.ch03-production__visual img').getAttribute('alt') !== '', true);
  assert.equal(await page.getByRole('main').count(), 1);
  assert.equal(await page.evaluate(() => 'HTMLAudioElement' in window && !window.__m14MockAudio), true, 'the author route does not install the test Audio mock');
}));

test('M14.8 bootstrap does not replace an existing save in its browser origin', async t => withLocalBrowser(t, async (context, base) => {
  const page = await context.newPage();
  const existing = JSON.stringify({ marker:'existing-origin-data' });
  await page.addInitScript(value => localStorage.setItem('baker-street-save:v2:case.speckled-band', value), existing);
  await page.goto(`${base}/previews/m14.8-ch03-production/bootstrap.html`);
  assert.match(await page.locator('#status').innerText(), /already has test progress/i);
  assert.equal(await page.evaluate(() => localStorage.getItem('baker-street-save:v2:case.speckled-band')), existing);
  assert.equal(await page.locator('.ch03-production').count(), 0);
}));

test('M14.8 QA checklist covers all author and screen-reader checks and exports only local JSON', async t => withLocalBrowser(t, async (context, base) => {
  const page = await context.newPage();
  await page.goto(`${base}/previews/m14.8-ch03-production/author-qa.html`);
  assert.equal(await page.locator('#scenes fieldset').count(), 6);
  assert.equal(await page.locator('#screenreader-checks select').count(), 9);
  assert.equal(await page.locator('#whole-checks select').count(), 9);
  assert.ok(await page.getByLabel('Voice matches the intended speaker').count());
  assert.ok(await page.getByLabel('Audio matches the displayed line').count());
  assert.ok(await page.getByLabel('Progress saves and restores after reload').count());
  const fields = await page.locator('#scenes fieldset').evaluateAll(fieldsets => fieldsets.map(fieldset => fieldset.querySelectorAll('select').length));
  assert.deepEqual(fields, [9,9,9,9,9,9]);
  const storageBefore = await page.evaluate(() => [localStorage.length, sessionStorage.length]);
  await page.locator('#s03-pairing').selectOption('Needs attention');
  await page.locator('#s03-problems').fill('S03 line pairing: sample note');
  await page.locator('#screenreader-image-alt').selectOption('Not reviewed');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name:'Download QA notes as JSON' }).click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  let body = ''; for await (const chunk of stream) body += chunk.toString('utf8');
  const result = JSON.parse(body);
  assert.equal(result.scenes.length, 6);
  assert.equal(result.scenes[2].checks.pairing, 'Needs attention');
  assert.equal(result.scenes[2].problems, 'S03 line pairing: sample note');
  assert.equal(result.screenReader.checks['image-alt'], 'Not reviewed');
  assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), storageBefore);
  assert.match(await page.locator('#export-status').innerText(), /does not upload or store/i);
}));
