const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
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
    const type = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.json') ? 'application/json' : file.endsWith('.png') ? 'image/png' : file.endsWith('.css') ? 'text/css' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(file) });
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`http://m13.test${previewPath}`);
  return { context, page, errors };
}

async function enterS03(page) {
  await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
  await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
  await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
  await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/audio/case01/audio-runtime-manifest.json'), 'utf8'));
const s03Ids = [
  'ch03.s03.narration.windows', 'ch03.s03.holmes.map', 'ch03.s03.helen.map',
  'ch03.s03.holmes.close-shutters', 'ch03.s03.narration.shutter-test', 'ch03.s03.holmes.shutter-result',
  'ch03.s03.holmes.corridor-question', 'ch03.s03.helen.corridor', 'ch03.s03.narration.entry'
];

test('S03 renders its approved narrative art and exact locked story text with the three source events', async () => {
  const { context, page, errors } = await open({ viewport: { width: 1280, height: 900 } });
  try {
    await enterS03(page);
    const content = await import('../src/content/ch03.js');
    const blocks = [...content.chapterThree.story.s03Opening, ...content.chapterThree.story.s03Corridor];
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s03.three-windows');
    assert.equal(await page.locator('h1').innerText(), 'The Three Windows');
    assert.equal(await page.locator('.scene-art').getAttribute('src'), '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s03.three-windows__v01__approved.png');
    assert.equal(await page.locator('.scene-art').evaluate(img => img.naturalWidth), 1536);
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), blocks.slice(0, 3).map(block => block.id));
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), ['bedroom-windows', 'room-order-report']);
    assert.equal(await page.locator('.investigation-room__image').getAttribute('src'), '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png');
    assert.notEqual(await page.locator('.scene-art').getAttribute('src'), await page.locator('.investigation-room__image').getAttribute('src'));
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('M10.2 facade exploration preserves approved positional copy, geometry, answer-first details, and touch access', async () => {
  const { context, page } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await enterS03(page);
    assert.equal(await page.getByRole('heading', { name: 'Observe the windows' }).count(), 1);
    assert.equal(await page.locator('.investigation-room__list-button').filter({ hasText: 'Examine Left window' }).count(), 1);
    assert.equal(await page.locator('.investigation-room__list-button').filter({ hasText: 'Examine Middle window' }).count(), 1);
    assert.equal(await page.locator('.investigation-room__list-button').filter({ hasText: 'Examine Right window' }).count(), 1);
    await page.locator('.investigation-room__target[data-hotspot="facade-window-middle"]').tap();
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').count(), 0);
    await page.getByRole('button', { name: 'Glass panes are visible.' }).tap();
    assert.equal(await page.locator('.investigation-room__feedback').first().innerText(), 'Look at the opening again. Wooden shutters cover it.');
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').first().innerText(), 'Closed wooden shutters cover the window inside its stone frame.');
    await page.getByRole('button', { name: 'Closed wooden shutters cover the opening.' }).tap();
    await page.getByRole('button', { name: 'Look more closely at the shutters' }).tap();
    await page.getByRole('button', { name: 'Clear glass fills the panels.' }).tap();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').innerText(), 'The visible wooden panels have several horizontal slats.');
    assert.equal(await page.locator('[data-evidence-id]').count(), 2, 'facade exploration itself grants no evidence');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.equal(await page.getByRole('button', { name: 'Continue to the shutter check' }).count(), 1);
  } finally { await context.close(); }
});

test('S02 to S03 stops audio; all nine S03 story IDs play their existing runtime paths without overlap', async () => {
  const { context, page } = await open();
  try {
    await page.addInitScript(() => {
      window.audioEvents = [];
      window.Audio = class {
        constructor(src) { this.src = src; this.dataset = {}; this.paused = true; window.audioEvents.push({ type: 'create', src }); }
        play() { this.paused = false; window.audioEvents.push({ type: 'play', src: this.src }); return Promise.resolve(); }
        pause() { this.paused = true; window.audioEvents.push({ type: 'pause', src: this.src }); }
        removeAttribute(name) { if (name === 'src') this.src = ''; }
        load() { window.audioEvents.push({ type: 'release' }); }
      };
    });
    await page.reload();
    await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
    await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
    const s02Item = manifest.items.find(item => item.audioMomentId === 'ch03.s02.helen.repairs');
    await page.getByRole('button', { name: `Play audio: ${s02Item.text}` }).click();
    await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
    await page.getByRole('button', { name: `Play audio: ${s02Item.text}` }).click();
    await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s03.three-windows');
    assert.ok(await page.evaluate(() => window.audioEvents.some(event => event.type === 'pause')), 'S02 audio stops at the S03 transition');
    const opening = [...(await import('../src/content/ch03.js')).chapterThree.story.s03Opening];
    const corridor = [...(await import('../src/content/ch03.js')).chapterThree.story.s03Corridor];
    const texts = [...opening, ...corridor].map(block => block.text);
    for (let i = 0; i < s03Ids.length; i++) {
      const item = manifest.items.find(entry => entry.audioMomentId === s03Ids[i]);
      assert.ok(item, `manifest missing ${s03Ids[i]}`);
      assert.equal(item.text, texts[i]);
      assert.ok(fs.existsSync(path.join(root, item.audioPath.replace(/^\//, ''))), `missing ${item.audioPath}`);
    }
    for (const id of s03Ids.slice(0, 3)) {
      const item = manifest.items.find(entry => entry.audioMomentId === id);
      await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
    }
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    for (const id of s03Ids.slice(3, 6)) {
      const item = manifest.items.find(entry => entry.audioMomentId === id);
      await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
    }
    await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
    for (const id of s03Ids.slice(6, 9)) {
      const item = manifest.items.find(entry => entry.audioMomentId === id);
      await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
    }
    const playedPaths = await page.evaluate(() => window.audioEvents.filter(event => event.type === 'play').map(event => event.src));
    const expectedPaths = s03Ids.map(id => manifest.items.find(entry => entry.audioMomentId === id).audioPath);
    assert.deepEqual(playedPaths.slice(-9), expectedPaths);
    const pauses = await page.evaluate(() => window.audioEvents.filter(event => event.type === 'pause').length);
    assert.ok(pauses >= 8, 'each next line stops the previous line');
  } finally { await context.close(); }
});

test('shutter test grants its source card once; map-windows retries both wrong answers and accepts the locked order', async () => {
  const { context, page } = await open();
  try {
    await enterS03(page);
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), ['bedroom-windows', 'room-order-report', 'julia-room-shutters']);
    assert.equal(await page.locator('[data-evidence-event="ch03.s03.event.shutter-test"]').count(), 1);
    await page.locator('[data-choice-id="ch03.s03.order.helen-julia-roylott"]').click();
    assert.equal(await page.locator('[aria-label="Map the windows activity"] [role="status"]').innerText(), '“That is the reverse direction. Start at the main house.”');
    assert.equal(await page.locator('[data-choice-id="ch03.s03.order.julia-roylott-helen"]').count(), 1);
    await page.locator('[data-choice-id="ch03.s03.order.julia-roylott-helen"]').click();
    assert.equal(await page.locator('[aria-label="Map the windows activity"] [role="status"]').innerText(), '“Roylott\'s room is nearest the main house.”');
    await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), ['bedroom-windows', 'room-order-report', 'julia-room-shutters']);
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), [
      'ch03.s03.narration.windows', 'ch03.s03.holmes.map', 'ch03.s03.helen.map',
      'ch03.s03.holmes.close-shutters', 'ch03.s03.narration.shutter-test', 'ch03.s03.holmes.shutter-result',
      'ch03.s03.holmes.corridor-question', 'ch03.s03.helen.corridor', 'ch03.s03.narration.entry'
    ]);
    assert.match(await page.locator('[aria-label="Map the windows activity"] [role="status"]').innerText(), /Correct\. Helen confirmed this order/);
    assert.equal(await page.getByRole('button', { name: 'Restart S03 preview' }).count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Return to S02 preview' }).count(), 1);
  } finally { await context.close(); }
});

test('map-windows skip gives the locked recap before corridor entry; restart and re-entry reset transient evidence', async () => {
  const { context, page } = await open();
  try {
    await enterS03(page);
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    await page.getByRole('button', { name: 'Skip activity' }).click();
    assert.equal(await page.locator('[aria-label="Map the windows activity"] [role="status"]').innerText(), 'Holmes reviews Helen’s room order and his shutter test before they enter.');
    assert.equal(await page.locator('[data-content-id="ch03.s03.narration.entry"]').count(), 1);
    await page.getByRole('button', { name: 'Restart S03 preview' }).click();
    assert.equal(await page.locator('[data-evidence-id]').count(), 2);
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    await page.getByRole('button', { name: 'Skip activity' }).click();
    await page.getByRole('button', { name: 'Return to S02 preview' }).click();
    await page.locator('[data-choice-id="ch03.s02.choice.stay-near"]').click();
    await page.locator('[data-choice-id="ch03.s02.source.helen-belief"]').click();
    await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s03.three-windows');
    assert.equal(await page.locator('[data-evidence-id]').count(), 2);
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    assert.equal(await page.locator('[data-evidence-id="bedroom-windows"]').count(), 1);
  } finally { await context.close(); }
});

test('S03 is keyboard operable and audio failure leaves the exact story text available', async () => {
  const { context, page } = await open({ viewport: { width: 1024, height: 900 } });
  try {
    await page.addInitScript(() => { window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; } play() { return Promise.reject(new Error('blocked')); } pause() {} removeAttribute() {} load() {} }; });
    await page.reload();
    await enterS03(page);
    const facade = page.locator('.investigation-room__target[data-hotspot="facade-window-left"]');
    await facade.focus();
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Glass panes are visible.' }).focus();
    await page.keyboard.press('Space');
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), 'Glass panes sit inside a stone frame.');
    const story = page.locator('[data-content-id="ch03.s03.narration.windows"]');
    const copy = await story.evaluate(node => node.firstChild.textContent);
    await page.getByRole('button', { name: /^Play audio:/ }).first().click();
    assert.match(await page.locator('.audio-playback-status:visible').last().innerText(), /text remains available/i);
    assert.equal(await story.evaluate(node => node.firstChild.textContent), copy);
    await page.getByRole('button', { name: 'Continue to the shutter check' }).focus();
    await page.keyboard.press('Enter');
    await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.getByRole('button', { name: 'Return to S02 preview' }).count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally { await context.close(); }
});

test('S03 evidence remains preview-only and Chapter III stays unavailable in normal routing', async () => {
  const { context, page } = await open();
  try {
    await enterS03(page);
    assert.equal(await page.locator('[data-evidence-id]').count(), 2);
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    assert.equal(await page.locator('[data-evidence-id]').count(), 3);
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    assert.equal(await page.getByRole('button', { name: /Evidence Board|Case File/ }).count(), 0);
  } finally { await context.close(); }
  const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const { caseManifest } = await import('../src/content/case.js');
  const chapter = caseManifest.chapters.find(item => item.id === 'ch03');
  assert.equal(chapter.status, 'linked');
  assert.deepEqual(chapter.sceneIds, []);
  assert.doesNotMatch(main, /mountChapterThreeS0[123]|ch03-view/);
  assert.doesNotMatch(index, /m13\.1-ch03-s01|Chapter III.*href/i);
});
