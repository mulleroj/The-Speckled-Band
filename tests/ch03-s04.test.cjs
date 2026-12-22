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

async function enterS04(page, { skipS03 = false } = {}) {
  await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
  await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
  await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
  await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
  await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
  if (skipS03) await page.getByRole('button', { name: 'Skip activity' }).click();
  else await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
  await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/audio/case01/audio-runtime-manifest.json'), 'utf8'));
const s04Ids = [
  'ch03.s04.narration.room', 'ch03.s04.holmes.rope-question', 'ch03.s04.helen.rope-belief',
  'ch03.s04.holmes.ventilator-date-question', 'ch03.s04.helen.ventilator-date',
  'ch03.s04.narration.rope-test', 'ch03.s04.watson.no-bell', 'ch03.s04.holmes.no-wire',
  'ch03.s04.holmes.identifies-opening', 'ch03.s04.narration.question'
];
const priorIds = ['bedroom-windows', 'room-order-report', 'julia-room-shutters'];

test('S04 loads its approved story art/master, exact locked opening, and existing ten audio assets', async () => {
  const { context, page, errors } = await open({ viewport: { width: 1280, height: 900 } });
  try {
    await enterS04(page);
    const { chapterThree } = await import('../src/content/ch03.js');
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s04.unusual-details');
    assert.equal(await page.locator('h1').innerText(), 'Unusual Details');
    assert.equal(await page.locator('.scene-art').getAttribute('src'), '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s04.unusual-details__v01__approved.png');
    assert.equal(await page.locator('.scene-art').evaluate(img => img.naturalWidth), 1536);
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), chapterThree.story.s04Opening.map(block => block.id));
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorIds);
    assert.equal(await page.locator('.investigation-room__image').getAttribute('src'), '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png');
    assert.notEqual(await page.locator('.scene-art').getAttribute('src'), await page.locator('.investigation-room__image').getAttribute('src'));
    for (const id of s04Ids) {
      const item = manifest.items.find(entry => entry.audioMomentId === id);
      assert.ok(item, `manifest missing ${id}`);
      assert.ok(fs.existsSync(path.join(root, item.audioPath.replace(/^\//, ''))), `missing ${item.audioPath}`);
    }
    const storyBlocks = [...chapterThree.story.s04Opening, ...chapterThree.story.s04Inspection];
    assert.deepEqual(s04Ids.map(id => manifest.items.find(item => item.audioMomentId === id).text), storyBlocks.map(block => block.text));
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('S03 to S04 stops active audio and transfers only the three temporary S03 records', async () => {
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
    const item = manifest.items.find(entry => entry.audioMomentId === 'ch03.s02.helen.repairs');
    await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
    await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
    await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorIds);
    const s03Item = manifest.items.find(entry => entry.audioMomentId === 'ch03.s03.narration.entry');
    await page.getByRole('button', { name: `Play audio: ${s03Item.text}` }).click();
    await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s04.unusual-details');
    assert.ok(await page.evaluate(() => window.audioEvents.some(event => event.type === 'pause')), 'active S03 audio stops at transition');
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorIds);
    assert.equal(await page.locator('[data-content-id="ch03.s04.holmes.no-wire"]').count(), 0, 'S04 evidence has not been recorded before the narrated test');
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  } finally { await context.close(); }
});

test('M10.1 room exploration has exact locked copy, keyboard and touch controls, and creates no evidence', async () => {
  const { context, page } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await enterS04(page);
    assert.equal(await page.locator('.investigation-room__list-button').count(), 2);
    const rope = page.locator('.investigation-room__target[data-hotspot="bell-rope"]');
    await rope.tap();
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').count(), 0);
    await page.getByRole('button', { name: 'Its purpose is known.' }).tap();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), "We cannot know the rope's purpose from sight alone.");
    await page.getByRole('button', { name: 'A thick rope hangs beside the bed.' }).tap();
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), 'Beside it hung a thick bell rope, its tassel lying on the pillow.');
    await page.getByRole('button', { name: 'Back to the room' }).tap();
    const opening = page.locator('.investigation-room__target[data-hotspot="small-opening"]');
    await opening.focus();
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Where is the opening?' }).focus();
    await page.keyboard.press('Space');
    assert.match(await page.locator('.investigation-room__feedback').innerText(), /Watson can see where the opening is/);
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorIds);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
  } finally { await context.close(); }
});

test('rope-provenance retries the two incorrect sources and continues only on Helen belief', async () => {
  const { context, page } = await open();
  try {
    await enterS04(page);
    await page.locator('[data-choice-id="ch03.s04.rope.observation"]').click();
    assert.equal(await page.locator('[aria-label="Record the rope source activity"] [role="status"]').innerText(), '“Watson can see the rope, but not where it leads.”');
    assert.equal(await page.getByRole('button', { name: 'Skip activity' }).count(), 1);
    await page.locator('[data-choice-id="ch03.s04.rope.verified"]').click();
    assert.equal(await page.locator('[aria-label="Record the rope source activity"] [role="status"]').innerText(), '“Holmes has not pulled it yet.”');
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorIds);
    await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), [
      'ch03.s04.narration.room', 'ch03.s04.holmes.rope-question', 'ch03.s04.helen.rope-belief',
      'ch03.s04.holmes.ventilator-date-question', 'ch03.s04.helen.ventilator-date',
      ...[...(await import('../src/content/ch03.js')).chapterThree.story.s04Inspection].map(block => block.id)
    ]);
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), [...priorIds, 'julia-room-bell-rope', 'julia-room-ventilator']);
    assert.equal(await page.locator('[data-evidence-event="ch03.s04.event.rope-test"]').count(), 1);
    assert.equal(await page.locator('[data-evidence-event="ch03.s04.event.identify-opening"]').count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Restart S04 preview' }).count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Return to S03 preview' }).count(), 1);
  } finally { await context.close(); }
});

test('skip retains the same source events; restart and re-entry reset only S04 transient state', async () => {
  const { context, page } = await open();
  try {
    await enterS04(page, { skipS03: true });
    await page.getByRole('button', { name: 'Skip activity' }).click();
    assert.equal(await page.locator('[aria-label="Record the rope source activity"] [role="status"]').innerText(), 'Continue through the same readable narration and dialogue; both evidence events occur at their narrated source events.');
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), [...priorIds, 'julia-room-bell-rope', 'julia-room-ventilator']);
    await page.getByRole('button', { name: 'Restart S04 preview' }).click();
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), (await import('../src/content/ch03.js')).chapterThree.story.s04Opening.map(block => block.id));
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorIds);
    await page.getByRole('button', { name: 'Skip activity' }).click();
    await page.getByRole('button', { name: 'Return to S03 preview' }).click();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s03.three-windows');
    assert.equal(await page.locator('[data-evidence-id]').count(), 2);
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  } finally { await context.close(); }
});

test('all ten S04 audio controls use their assigned runtime clips, stop predecessors, and keep text on failure', async () => {
  const { context, page } = await open();
  try {
    await page.addInitScript(() => {
      window.audioEvents = [];
      window.Audio = class {
        constructor(src) { this.src = src; this.dataset = {}; this.paused = true; window.audioEvents.push({ type: 'create', src }); }
        play() { this.paused = false; window.audioEvents.push({ type: 'play', src: this.src }); return Promise.resolve(); }
        pause() { this.paused = true; window.audioEvents.push({ type: 'pause', src: this.src }); }
        removeAttribute(name) { if (name === 'src') this.src = ''; }
        load() {}
      };
    });
    await page.reload();
    await enterS04(page);
    for (const id of s04Ids.slice(0, 5)) {
      const item = manifest.items.find(entry => entry.audioMomentId === id);
      await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
    }
    await page.locator('[data-choice-id="ch03.s04.rope.observation"]').click();
    await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
    for (const id of s04Ids.slice(5)) {
      const item = manifest.items.find(entry => entry.audioMomentId === id);
      await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
    }
    assert.deepEqual(await page.evaluate(() => window.audioEvents.filter(event => event.type === 'play').map(event => event.src)), s04Ids.map(id => manifest.items.find(item => item.audioMomentId === id).audioPath));
    assert.ok(await page.evaluate(() => window.audioEvents.filter(event => event.type === 'pause').length >= 9));
    await page.addInitScript(() => { window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; } play() { return Promise.reject(new Error('blocked')); } pause() {} removeAttribute() {} load() {} }; });
    await page.reload();
    await enterS04(page);
    const story = page.locator('[data-content-id="ch03.s04.narration.room"]');
    const copy = await story.evaluate(node => node.firstChild.textContent);
    const first = manifest.items.find(entry => entry.audioMomentId === s04Ids[0]);
    await page.getByRole('button', { name: `Play audio: ${first.text}` }).click();
    assert.match(await page.locator('.audio-playback-status:visible').first().innerText(), /text remains available/i);
    assert.equal(await story.evaluate(node => node.firstChild.textContent), copy);
  } finally { await context.close(); }
});

test('S04 remains an isolated preview and Chapter III keeps a separate checkpoint', async () => {
  const { context, page } = await open();
  try {
    await enterS04(page);
    await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
    assert.equal(await page.locator('[data-evidence-id]').count(), 5);
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
    assert.equal(await page.getByRole('button', { name: /Evidence Board|Case File/ }).count(), 0);
  } finally { await context.close(); }
  const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const { caseManifest } = await import('../src/content/case.js');
  const chapter = caseManifest.chapters.find(item => item.id === 'ch03');
  assert.equal(chapter.status, 'linked');
  assert.deepEqual(chapter.sceneIds, []);
  assert.doesNotMatch(main, /mountChapterThreeS0[1234]|ch03-view/);
  assert.doesNotMatch(index, /m13\.1-ch03-s01|Chapter III.*href/i);
});
