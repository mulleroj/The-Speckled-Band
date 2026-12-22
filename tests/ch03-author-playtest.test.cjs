const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const previewPath = '/previews/m13.1-ch03-s01/';
let browser;
before(async () => { browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'chrome' } : {}) }); });
after(async () => { if (browser) await browser.close(); });

async function openPage(page, pathname) {
  await page.route('http://m13.test/**', route => {
    const url = new URL(route.request().url());
    const file = path.resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' });
    const type = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.json') ? 'application/json' : file.endsWith('.png') ? 'image/png' : file.endsWith('.css') ? 'text/css' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(file) });
  });
  await page.goto(`http://m13.test${pathname}`);
}

test('author checklist exports scene comments locally and links to the isolated six-scene preview', async () => {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  try {
    await openPage(page, `${previewPath}author-playtest.html`);
    assert.equal(await page.title(), 'Author playtest — Chapter III');
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex,nofollow');
    assert.equal(await page.locator('#scenes fieldset').count(), 6);
    assert.deepEqual(await page.locator('#scenes legend').allTextContents(), [
      'S01 — Arrival at Leatherhead', 'S02 — The Old Manor', 'S03 — The Three Windows',
      'S04 — Unusual Details', "S05 — Roylott's Room", 'S06 — Before Nightfall'
    ]);
    const preview = page.getByRole('link', { name: 'Open S01–S06 preview in a new tab' });
    assert.equal(await preview.getAttribute('href'), 'index.html');
    assert.equal(await preview.getAttribute('target'), '_blank');
    await page.locator('#s03-story').selectOption({ label: 'Needs attention' });
    await page.locator('#s03-comments').fill('At the room-order question, I was unsure which direction “outward” means.');
    await page.locator('#transitions').selectOption({ label: 'Looks right' });
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download comments as JSON' }).click();
    const download = await downloadPromise;
    const stream = await download.createReadStream();
    let body = '';
    for await (const chunk of stream) body += chunk.toString('utf8');
    const result = JSON.parse(body);
    assert.equal(result.scenes.length, 6);
    assert.equal(result.scenes[2].story, 'Needs attention');
    assert.equal(result.scenes[2].comments, 'At the room-order question, I was unsure which direction “outward” means.');
    assert.equal(result.wholeChapter.transitions, 'Looks right');
    assert.match(await page.locator('#export-status').innerText(), /JSON downloaded/i);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
  } finally { await context.close(); }
});
