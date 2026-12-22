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

async function enterS06(page) {
  const visited = [await page.locator('#s01').getAttribute('data-scene-id')];
  await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
  visited.push(await page.locator('#s01').getAttribute('data-scene-id'));
  await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
  await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
  await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
  visited.push(await page.locator('#s01').getAttribute('data-scene-id'));
  await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
  await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
  await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
  visited.push(await page.locator('#s01').getAttribute('data-scene-id'));
  await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
  await page.getByRole('button', { name: 'Continue to S05 preview' }).click();
  visited.push(await page.locator('#s01').getAttribute('data-scene-id'));
  await page.getByRole('button', { name: 'Continue to the saucer' }).click();
  await page.getByRole('button', { name: 'Continue to the chair' }).click();
  await page.getByRole('button', { name: 'Continue to the lash' }).click();
  await page.locator('[data-choice-id="ch03.s05.objects.neutral"]').click();
  await page.getByRole('button', { name: 'Continue to S06 preview' }).click();
  visited.push(await page.locator('#s01').getAttribute('data-scene-id'));
  return visited;
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/audio/case01/audio-runtime-manifest.json'), 'utf8'));
const s06Ids = [
  'ch03.s06.narration.lawn', 'ch03.s06.holmes.advice', 'ch03.s06.helen.agrees',
  'ch03.s06.holmes.crown-question', 'ch03.s06.helen.crown', 'ch03.s06.holmes.window-visible-question',
  'ch03.s06.helen.window-visible', 'ch03.s06.holmes.plan', 'ch03.s06.helen.move',
  'ch03.s06.holmes.watch-plan', 'ch03.s06.helen.ask-cause', 'ch03.s06.holmes.withhold',
  'ch03.s06.narration.crown'
];
const expectedEvidence = [
  'bedroom-windows', 'room-order-report', 'julia-room-shutters', 'julia-room-bell-rope',
  'julia-room-ventilator', 'roylott-room-milk-saucer', 'roylott-room-looped-lash'
];

test('S06 renders the approved scene text, locked illustration, all seven carried preview records, and its 13 audio moments', async () => {
  const { context, page, errors } = await open({ viewport: { width: 1280, height: 900 } });
  try {
    const visited = await enterS06(page);
    assert.deepEqual(visited, [
      'ch03.s01.arrival-leatherhead', 'ch03.s02.old-manor', 'ch03.s03.three-windows',
      'ch03.s04.unusual-details', 'ch03.s05.roylott-room', 'ch03.s06.before-nightfall'
    ]);
    const { chapterThree } = await import('../src/content/ch03.js');
    assert.equal(await page.locator('h1').innerText(), 'Before Nightfall');
    assert.equal(await page.locator('.scene-art').getAttribute('src'), '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s06.before-nightfall__v01__approved.png');
    assert.deepEqual(await page.locator('.scene-art').evaluate(img => [img.naturalWidth, img.naturalHeight]), [1536, 1024]);
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), chapterThree.story.s06Opening.map(block => block.id));
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => [...node.childNodes].filter(child => child.nodeType === Node.TEXT_NODE).map(child => child.textContent).join('').trim())), chapterThree.story.s06Opening.map(block => block.text));
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), expectedEvidence);
    assert.equal(await page.locator('[data-evidence-event]').count(), 0, 'S06 carries records without granting or rewriting evidence');
    assert.equal(await page.locator('[data-choice-id]').count(), 3);
    for (let index = 0; index < s06Ids.length; index++) {
      const item = manifest.items.find(entry => entry.audioMomentId === s06Ids[index]);
      assert.ok(item, `manifest missing ${s06Ids[index]}`);
      assert.equal(item.text, chapterThree.story.s06Opening[index].text);
      assert.ok(fs.existsSync(path.join(root, item.audioPath.replace(/^\//, ''))), `missing ${item.audioPath}`);
      assert.equal(await page.getByRole('button', { name: `Play audio: ${item.text}` }).count(), 1);
    }
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('the final question accepts and revises all three answers without evidence, then finishes and restarts at S01', async () => {
  const { context, page, errors } = await open();
  try {
    await enterS06(page);
    const { chapterThree } = await import('../src/content/ch03.js');
    const activity = chapterThree.activities['ch03.activity.question-to-carry'];
    for (const option of activity.choices) {
      const choice = page.locator(`[data-choice-id="${option.id}"]`);
      if (option === activity.choices[0]) {
        await choice.focus();
        await page.keyboard.press('Enter');
      } else await choice.click();
      assert.equal(await page.locator('[role="status"]').last().innerText(), `Holmes ${option.reply}`);
      assert.equal(await page.locator(`[data-choice-id="${option.id}"]`).getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('[data-evidence-id]').count(), 7);
    }
    assert.equal(await page.getByRole('button', { name: 'Finish Chapter III preview' }).count(), 1);
    await page.getByRole('button', { name: 'Finish Chapter III preview' }).click();
    assert.match(await page.locator('[aria-label="Question to carry"] [role="status"]').innerText(), /Chapter III preview complete/);
    assert.equal(await page.getByRole('button', { name: 'Restart Chapter III preview' }).count(), 1);
    assert.equal(await page.locator('[data-evidence-id]').count(), 7);
    await page.getByRole('button', { name: 'Restart Chapter III preview' }).click();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s01.arrival-leatherhead');
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('S05 to S06 stops playing audio; S06 audio starts only on request and replacement stops the previous clip', async () => {
  const { context, page, errors } = await open();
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
    await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
    await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
    await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
    await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
    await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
    await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
    await page.getByRole('button', { name: 'Continue to S05 preview' }).click();
    await page.getByRole('button', { name: 'Continue to the saucer' }).click();
    await page.getByRole('button', { name: 'Continue to the chair' }).click();
    await page.getByRole('button', { name: 'Continue to the lash' }).click();
    await page.locator('[data-choice-id="ch03.s05.objects.neutral"]').click();
    const s05Audio = manifest.items.find(item => item.audioMomentId === 'ch03.s05.holmes.leave');
    await page.getByRole('button', { name: `Play audio: ${s05Audio.text}` }).click();
    await page.getByRole('button', { name: 'Continue to S06 preview' }).click();
    const transitions = await page.evaluate(() => window.audioEvents.filter(event => event.type === 'pause').length);
    assert.ok(transitions >= 1, 'S05 audio is stopped on scene transition');
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s06.before-nightfall');
    assert.equal(await page.evaluate(() => window.audioEvents.filter(event => event.type === 'play').length), 1, 'mounting S06 does not autoplay');
    const first = manifest.items.find(item => item.audioMomentId === s06Ids[0]);
    const second = manifest.items.find(item => item.audioMomentId === s06Ids[1]);
    await page.getByRole('button', { name: `Play audio: ${first.text}` }).click();
    await page.getByRole('button', { name: `Play audio: ${second.text}` }).click();
    const played = await page.evaluate(() => window.audioEvents.filter(event => event.type === 'play').map(event => event.src));
    assert.deepEqual(played.slice(-2), [s05Audio.audioPath, first.audioPath, second.audioPath].slice(-2));
    assert.ok(await page.evaluate(minimum => window.audioEvents.filter(event => event.type === 'pause').length >= minimum + 1, transitions));
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('S06 is text-first on touch when audio fails, can skip, carries only memory records, and remains inactive', async () => {
  const { context, page, errors } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await page.addInitScript(() => { window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; } play() { return Promise.reject(new Error('blocked')); } pause() {} removeAttribute() {} load() {} }; });
    await page.reload();
    await enterS06(page);
    const firstText = await page.locator('[data-content-id="ch03.s06.narration.lawn"]').innerText();
    await page.getByRole('button', { name: /^Play audio:/ }).first().tap();
    assert.match(await page.locator('.audio-playback-status:visible').first().innerText(), /text remains available/i);
    assert.equal(await page.locator('[data-content-id="ch03.s06.narration.lawn"]').evaluate(node => [...node.childNodes].filter(child => child.nodeType === Node.TEXT_NODE).map(child => child.textContent).join('').trim()), firstText.split('Play audio')[0]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.getByRole('button', { name: 'Skip activity' }).tap();
    const { chapterThree } = await import('../src/content/ch03.js');
    assert.equal(await page.locator('[aria-label="Question to carry"] [role="status"]').innerText(), chapterThree.activities['ch03.activity.question-to-carry'].skipOutcome);
    assert.equal(await page.locator('[data-evidence-id]').count(), 7);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
  const { caseManifest } = await import('../src/content/case.js');
  const chapter = caseManifest.chapters.find(item => item.id === 'ch03');
  assert.equal(chapter.status, 'linked');
  assert.deepEqual(chapter.sceneIds, []);
  const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.doesNotMatch(main, /mountChapterThreeS0[1-6]|ch03-view/);
  assert.doesNotMatch(index, /m13\.1-ch03-s01|Chapter III.*href/i);
});
