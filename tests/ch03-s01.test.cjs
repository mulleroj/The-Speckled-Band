const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const previewPath = '/previews/m13.1-ch03-s01/index.html';
let browser;
before(async () => { browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'chrome' } : {}) }); });
after(async () => { if (browser) await browser.close(); });

async function open(options = {}) {
  const context = await browser.newContext(options);
  await context.route('http://m13.test/**', route => {
    const url = new URL(route.request().url());
    const file = path.resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' });
    const type = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.json') ? 'application/json; charset=utf-8' : file.endsWith('.png') ? 'image/png' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(file) });
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`http://m13.test${previewPath}`);
  return { context, page, errors };
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/audio/case01/audio-runtime-manifest.json'), 'utf8'));
const expectedIds = [
  'ch03.s01.narration.arrival', 'ch03.s01.narration.house', 'ch03.s01.holmes.question',
  'ch03.s01.driver.confirm', 'ch03.s01.narration.path', 'ch03.s01.driver.path'
];

test('S01 preview renders the locked scene, all six text blocks, approved visual, and exact audio mappings', async () => {
  const { context, page, errors } = await open({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    const content = await import('../src/content/ch03.js');
    const blocks = [...content.chapterThree.story.s01Opening, ...content.chapterThree.story.s01Arrival];
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), blocks.map(block => block.id));
    assert.deepEqual(blocks.map(block => block.id), expectedIds);
    assert.deepEqual(await page.getByRole('button', { name: /^Play audio:/ }).evaluateAll(nodes => nodes.map(node => node.getAttribute('aria-label').replace('Play audio: ', ''))), blocks.map(block => block.text));
    const audioItems = expectedIds.map(id => manifest.items.find(item => item.audioMomentId === id));
    assert.ok(audioItems.every(Boolean));
    for (const item of audioItems) {
      const source = path.join(root, item.audioPath.replace(/^\//, ''));
      assert.ok(fs.existsSync(source), `missing ${item.audioPath}`);
      assert.match(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), /^[a-f0-9]{64}$/);
    }
    assert.equal(await page.locator('.scene-art').getAttribute('src'), '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png');
    assert.equal(await page.locator('.scene-art').evaluate(img => img.naturalWidth), 1536);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'no horizontal overflow at mobile width');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('audio is user initiated, maps each line to its manifest path, and denied playback leaves text available', async () => {
  const { context, page, errors } = await open();
  try {
    await page.evaluate(() => {
      window.audioEvents = [];
      window.Audio = class {
        constructor(src) { this.src = src; this.dataset = {}; this.paused = true; window.audioEvents.push({ type: 'create', src }); }
        play() { this.paused = false; window.audioEvents.push({ type: 'play', src: this.src }); return Promise.resolve(); }
        pause() { this.paused = true; window.audioEvents.push({ type: 'pause', src: this.src }); }
        removeAttribute(name) { if (name === 'src') this.src = ''; }
        load() { window.audioEvents.push({ type: 'release' }); }
      };
    });
    assert.deepEqual(await page.evaluate(() => window.audioEvents), [], 'nothing autoplays');
    const blocks = await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => ({ id: node.dataset.contentId, text: [...node.childNodes].filter(child => child.nodeType === Node.TEXT_NODE).map(child => child.textContent).join('').trim() })));
    for (let i = 0; i < blocks.length; i++) {
      await page.getByRole('button', { name: `Play audio: ${manifest.items.find(item => item.audioMomentId === blocks[i].id).text}` }).click();
      const created = await page.evaluate(() => window.audioEvents.filter(event => event.type === 'create').map(event => event.src));
      assert.equal(created.at(-1), manifest.items.find(item => item.audioMomentId === blocks[i].id).audioPath);
    }
    assert.ok((await page.evaluate(() => window.audioEvents.filter(event => event.type === 'pause').length)) >= 1, 'next line stops the previous one');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }

  const denied = await open();
  try {
    await denied.page.addInitScript(() => { window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; } play() { return Promise.reject(new Error('blocked')); } pause() {} removeAttribute() {} load() {} }; });
    await denied.page.reload();
    const textNode = denied.page.locator('[data-content-id="ch03.s01.narration.arrival"]');
    const before = await textNode.evaluate(node => node.firstChild.textContent);
    await denied.page.getByRole('button', { name: /^Play audio:/ }).first().click();
    assert.match(await denied.page.getByRole('status').innerText(), /text remains available/i);
    assert.equal(await textNode.evaluate(node => node.firstChild.textContent), before);
  } finally { await denied.context.close(); }
});

test('optional look is repeatable; continuing enters S02 and stops S01 audio without save or evidence writes', async () => {
  const { context, page } = await open();
  try {
    await page.addInitScript(() => {
      window.audioEvents = [];
      window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; window.audioEvents.push('create'); } play() { this.paused = false; return Promise.resolve(); } pause() { this.paused = true; window.audioEvents.push('pause'); } removeAttribute() {} load() {} };
    });
    await page.reload();
    const house = page.locator('#s01-house-description');
    const houseCopy = await house.innerText();
    await page.getByRole('button', { name: 'Look across the fields.' }).click();
    assert.equal(await page.getByRole('button', { name: 'Look across the fields.' }).getAttribute('aria-pressed'), 'true');
    assert.equal(await house.innerText(), houseCopy, 'no duplicate story text');
    await page.getByRole('button', { name: 'Look across the fields.' }).click();
    await page.getByRole('button', { name: /^Play audio:/ }).first().click();
    await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s02.old-manor');
    assert.ok(await page.evaluate(() => window.audioEvents.includes('pause')));
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    assert.equal(await page.locator('[data-evidence-id]').count(), 0);
  } finally { await context.close(); }
});

test('look action is keyboard operable and touch targets work on a narrow viewport', async () => {
  const { context, page } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    const look = page.getByRole('button', { name: 'Look across the fields.' });
    await look.focus();
    await page.keyboard.press('Enter');
    assert.equal(await look.getAttribute('aria-pressed'), 'true');
    await look.tap();
    assert.equal(await look.getAttribute('aria-pressed'), 'false');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally { await context.close(); }
});

test('S01 remains isolated: Chapter III uses separate linked progress and is not registered or linked from the game', async () => {
  const { caseManifest } = await import('../src/content/case.js');
  const c3 = caseManifest.chapters.find(chapter => chapter.id === 'ch03');
  assert.equal(c3.status, 'linked');
  assert.deepEqual(c3.sceneIds, []);
  const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.doesNotMatch(main, /mountChapterThreeS01|ch03-view/);
  assert.doesNotMatch(index, /m13\.1-ch03-s01|Chapter III.*href/i);
});
