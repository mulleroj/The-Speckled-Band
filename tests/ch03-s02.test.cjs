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
    const type = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.json') ? 'application/json' : file.endsWith('.png') ? 'image/png' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(file) });
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`http://m13.test${previewPath}`);
  await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
  return { context, page, errors };
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/audio/case01/audio-runtime-manifest.json'), 'utf8'));
const s02Ids = [
  'ch03.s02.narration.meet', 'ch03.s02.helen.welcome', 'ch03.s02.holmes.report-threat',
  'ch03.s02.helen.realizes', 'ch03.s02.holmes.safety',
  'ch03.s02.choice-group.helen-response.listen.watson', 'ch03.s02.choice-group.helen-response.listen.helen-reply',
  'ch03.s02.choice-group.helen-response.stay-near.watson', 'ch03.s02.choice-group.helen-response.stay-near.helen-reply',
  'ch03.s02.narration.exterior', 'ch03.s02.holmes.repairs', 'ch03.s02.helen.repairs'
];

test('S02 loads its approved art and exact opening/exterior copy; all twelve audio IDs map to existing assets', async () => {
  const { context, page, errors } = await open({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    const content = await import('../src/content/ch03.js');
    const blocks = [...content.chapterThree.story.s02Opening, ...content.chapterThree.story.s02Exterior];
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s02.old-manor');
    assert.equal(await page.locator('h1').innerText(), 'The Old Manor');
    assert.equal(await page.locator('.scene-art').getAttribute('src'), '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s02.old-manor__v01__approved.png');
    assert.equal(await page.locator('.scene-art').evaluate(img => img.naturalWidth), 1536);
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), blocks.slice(0, 5).map(block => block.id));
    const audioItems = s02Ids.map(id => manifest.items.find(item => item.audioMomentId === id));
    assert.ok(audioItems.every(Boolean));
    for (const item of audioItems) assert.ok(fs.existsSync(path.join(root, item.audioPath.replace(/^\//, ''))), `missing ${item.audioPath}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('both supportive response paths play only their assigned lines and converge on the same source activity', async () => {
  for (const [choiceId, expectedIds] of [
    ['ch03.s02.choice.listen', s02Ids.slice(5, 7)],
    ['ch03.s02.choice.stay-near', s02Ids.slice(7, 9)]
  ]) {
    const { context, page, errors } = await open();
    try {
      await page.locator(`[data-choice-id="${choiceId}"]`).click();
      assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), [
        ...s02Ids.slice(0, 5), ...expectedIds, ...s02Ids.slice(9)
      ]);
      assert.equal(await page.locator('[data-choice-id^="ch03.s02.choice."]').count(), 0);
      assert.equal(await page.getByRole('button', { name: 'Skip activity' }).count(), 1);
      assert.equal(await page.locator('[data-evidence-id]').count(), 0);
      assert.equal(await page.evaluate(() => localStorage.length), 0);
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
});

test('all twelve S02 audio moments resolve to their assigned runtime paths across both response branches', async () => {
  for (const choiceId of ['ch03.s02.choice.listen', 'ch03.s02.choice.stay-near']) {
    const { context, page } = await open();
    try {
      await page.addInitScript(() => {
        window.audioPaths = [];
        window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; window.audioPaths.push(src); } play() { this.paused = false; return Promise.resolve(); } pause() { this.paused = true; } removeAttribute() {} load() {} };
      });
      await page.reload();
      await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
      await page.locator(`[data-choice-id="${choiceId}"]`).click();
      const branchIds = choiceId.endsWith('.listen') ? s02Ids.slice(5, 7) : s02Ids.slice(7, 9);
      const activeIds = [...s02Ids.slice(0, 5), ...branchIds, ...s02Ids.slice(9)];
      for (const id of activeIds) {
        const item = manifest.items.find(entry => entry.audioMomentId === id);
        await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
        assert.equal((await page.evaluate(() => window.audioPaths)).at(-1), item.audioPath, id);
      }
    } finally { await context.close(); }
  }
});

test('observe-report accepts either source-accurate note, retries proved claims, and supports skip', async () => {
  for (const id of ['ch03.s02.source.scaffold', 'ch03.s02.source.helen-belief']) {
    const { context, page } = await open();
    try {
      await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
      await page.locator(`[data-choice-id="${id}"]`).click();
      await page.getByRole('status').getByText(/S02 preview complete/).waitFor();
      assert.equal(await page.getByRole('button', { name: 'Restart S02 preview' }).count(), 1);
      assert.equal(await page.getByRole('button', { name: 'Return to S01 preview' }).count(), 1);
      assert.equal(await page.locator('[data-evidence-id]').count(), 0);
      assert.equal(await page.evaluate(() => localStorage.length), 0);
    } finally { await context.close(); }
  }
  const { context, page } = await open();
  try {
    await page.locator('[data-choice-id="ch03.s02.choice.stay-near"]').click();
    await page.locator('[data-choice-id="ch03.s02.source.proved"]').click();
    assert.match(await page.getByRole('status').innerText(), /We do not know that/i);
    assert.equal(await page.getByRole('button', { name: 'Skip activity' }).count(), 1);
    await page.getByRole('button', { name: 'Skip activity' }).click();
    assert.match(await page.getByRole('status').innerText(), /story remains available/i);
  } finally { await context.close(); }
});

test('S01 to S02 stops active audio; S02 return and restart reset transient choices without storage writes', async () => {
  const { context, page } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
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
    await page.getByRole('button', { name: /^Play audio:/ }).first().click();
    await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
    assert.ok(await page.evaluate(() => window.audioEvents.some(event => event.type === 'pause')));
    await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
    await page.getByRole('button', { name: 'Skip activity' }).click();
    await page.getByRole('button', { name: 'Restart S02 preview' }).tap();
    assert.equal(await page.locator('[data-choice-id="ch03.s02.choice.listen"]').count(), 1);
    await page.locator('[data-choice-id="ch03.s02.choice.stay-near"]').tap();
    await page.getByRole('button', { name: 'Skip activity' }).tap();
    await page.getByRole('button', { name: 'Return to S01 preview' }).tap();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s01.arrival-leatherhead');
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    assert.equal(await page.locator('[data-evidence-id]').count(), 0);
  } finally { await context.close(); }
});

test('S02 choices and activity work with keyboard focus', async () => {
  const { context, page } = await open();
  try {
    const response = page.locator('[data-choice-id="ch03.s02.choice.listen"]');
    await response.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('[data-content-id="ch03.s02.choice-group.helen-response.listen.helen-reply"]').count(), 1);
    const accepted = page.locator('[data-choice-id="ch03.s02.source.helen-belief"]');
    await accepted.focus();
    await page.keyboard.press('Space');
    assert.match(await page.getByRole('status').innerText(), /S02 preview complete/i);
    await page.getByRole('button', { name: 'Return to S01 preview' }).focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s01.arrival-leatherhead');
  } finally { await context.close(); }
});

test('audio failure leaves S02 text readable and Chapter III remains absent from production routing', async () => {
  const { context, page } = await open();
  try {
    await page.addInitScript(() => { window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; } play() { return Promise.reject(new Error('blocked')); } pause() {} removeAttribute() {} load() {} }; });
    await page.reload();
    await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
    const storyText = await page.locator('[data-content-id="ch03.s02.narration.meet"]').evaluate(node => node.firstChild.textContent);
    await page.getByRole('button', { name: /^Play audio:/ }).first().click();
    assert.match(await page.getByRole('status').innerText(), /text remains available/i);
    assert.match(await page.locator('[data-content-id="ch03.s02.narration.meet"]').evaluate(node => node.firstChild.textContent), /Helen hurried to meet us/);
    assert.equal(storyText, await page.locator('[data-content-id="ch03.s02.narration.meet"]').evaluate(node => node.firstChild.textContent));
  } finally { await context.close(); }

  const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const { caseManifest } = await import('../src/content/case.js');
  const chapter = caseManifest.chapters.find(item => item.id === 'ch03');
  assert.equal(chapter.status, 'linked');
  assert.deepEqual(chapter.sceneIds, []);
  assert.doesNotMatch(main, /mountChapterThreeS0[12]|ch03-view/);
  assert.doesNotMatch(index, /m13\.1-ch03-s01|Chapter III.*href/i);
});
