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

async function enterS05(page, { skipS03 = false, skipS04 = false } = {}) {
  await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
  await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
  await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
  await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
  await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
  if (skipS03) await page.getByRole('button', { name: 'Skip activity' }).click();
  else await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
  await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
  if (skipS04) await page.getByRole('button', { name: 'Skip activity' }).click();
  else await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
  await page.getByRole('button', { name: 'Continue to S05 preview' }).click();
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/audio/case01/audio-runtime-manifest.json'), 'utf8'));
const s05Ids = [
  'ch03.s05.narration.enter', 'ch03.s05.narration.safe', 'ch03.s05.holmes.safe-question',
  'ch03.s05.helen.safe-report', 'ch03.s05.holmes.safe-followup', 'ch03.s05.helen.safe-memory',
  'ch03.s05.holmes.cat-in-safe', 'ch03.s05.helen.cat-in-safe', 'ch03.s05.holmes.milk-notice',
  'ch03.s05.narration.milk', 'ch03.s05.helen.animals', 'ch03.s05.holmes.chair-intro',
  'ch03.s05.narration.chair', 'ch03.s05.holmes.chair-result', 'ch03.s05.narration.chair-limit',
  'ch03.s05.holmes.notice-lash', 'ch03.s05.narration.lash', 'ch03.s05.holmes.ask-lash',
  'ch03.s05.watson.lash-answer', 'ch03.s05.holmes.leave'
];
const priorEvidence = ['bedroom-windows', 'room-order-report', 'julia-room-shutters', 'julia-room-bell-rope', 'julia-room-ventilator'];
const s05Evidence = ['roylott-room-milk-saucer', 'roylott-room-looped-lash'];

test('S05 starts with approved art, exact safe exchange, approved master, and safe-only phase', async () => {
  const { context, page, errors } = await open({ viewport: { width: 1280, height: 900 } });
  try {
    await enterS05(page);
    const { chapterThree } = await import('../src/content/ch03.js');
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s05.roylott-room');
    assert.equal(await page.locator('h1').innerText(), "Roylott's Room");
    assert.equal(await page.locator('.scene-art').getAttribute('src'), '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s05.roylott-room__v01__approved.png');
    assert.equal(await page.locator('.scene-art').evaluate(img => img.naturalWidth), 1536);
    assert.deepEqual(await page.locator('.investigation-room__image').evaluate(img => [img.naturalWidth, img.naturalHeight, img.alt]), [1536, 1024, 'A wide view of a plain, furnished bedroom.']);
    assert.equal(await page.locator('.investigation-room__image').getAttribute('src'), '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png');
    assert.notEqual(await page.locator('.scene-art').getAttribute('src'), await page.locator('.investigation-room__image').getAttribute('src'));
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), chapterThree.story.s05Opening.slice(0, 8).map(block => block.id));
    assert.equal(await page.locator('.investigation-room__target').count(), 1);
    assert.equal(await page.locator('.investigation-room__target').getAttribute('data-hotspot'), 'iron-safe');
    assert.equal(await page.locator('.investigation-room__secondary-action').count(), 0);
    const body = (await page.locator('body').innerText()).toLowerCase();
    assert.equal(body.includes('plain wooden chair'), false);
    assert.equal(body.includes('looped lash'), false);
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorEvidence);
    assert.ok(s05Ids.every(id => manifest.items.some(item => item.audioMomentId === id)));
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('S03-S05 exploration answers expose stable unique response IDs across reopen and phase remount', async () => {
  const { context, page, errors } = await open();
  try {
    const expected = {
      s03: ['ch03.s03.hotspot.left-window.glass-visible', 'ch03.s03.hotspot.left-window.shutters-cover-it', 'ch03.s03.hotspot.middle-window.shutters-visible', 'ch03.s03.hotspot.middle-window.glass-visible', 'ch03.s03.hotspot.middle-window.slats-visible', 'ch03.s03.hotspot.middle-window.clear-glass', 'ch03.s03.hotspot.right-window.glass-visible', 'ch03.s03.hotspot.right-window.shutters-cover-it'],
      s04: ['ch03.s04.hotspot.bell-rope.visible', 'ch03.s04.hotspot.bell-rope.purpose-known', 'ch03.s04.hotspot.small-opening.purpose-unknown', 'ch03.s04.hotspot.small-opening.position'],
      s05: ['ch03.s05.hotspot.iron-safe.helen-remembers-papers', 'ch03.s05.hotspot.iron-safe.watson-sees-papers', 'ch03.s05.hotspot.milk-saucer.sight-and-report', 'ch03.s05.hotspot.milk-saucer.sees-animal-drink', 'ch03.s05.hotspot.wooden-chair.result-unknown', 'ch03.s05.hotspot.wooden-chair.result-disclosed', 'ch03.s05.hotspot.looped-lash.visible-loop', 'ch03.s05.hotspot.looped-lash.purpose-known']
    };
    await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
    await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
    await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
    await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    const s03Ids = [];
    for (const id of ['facade-window-left', 'facade-window-middle', 'facade-window-right']) {
      await page.locator(`.investigation-room__target[data-hotspot="${id}"]`).click();
      s03Ids.push(...await page.locator('.investigation-room__exercise > .investigation-room__question .investigation-room__answer').evaluateAll(nodes => nodes.map(node => node.dataset.choiceId)));
      if (id === 'facade-window-middle') {
        await page.getByRole('button', { name: 'Look more closely at the shutters' }).click();
        s03Ids.push(...await page.locator('.investigation-room__secondary .investigation-room__answer').evaluateAll(nodes => nodes.map(node => node.dataset.choiceId)));
      }
    }
    assert.equal(s03Ids.length, new Set(s03Ids).size, 'S03 response IDs are unique across all interactions');
    assert.deepEqual([...new Set(s03Ids)].sort(), expected.s03.sort());
    await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
    await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
    const s04Ids = [];
    for (const id of ['bell-rope', 'small-opening']) {
      await page.locator(`.investigation-room__target[data-hotspot="${id}"]`).click();
      s04Ids.push(...await page.locator('.investigation-room__exercise > .investigation-room__question .investigation-room__answer').evaluateAll(nodes => nodes.map(node => node.dataset.choiceId)));
    }
    assert.equal(s04Ids.length, new Set(s04Ids).size, 'S04 response IDs are unique across all interactions');
    assert.deepEqual([...new Set(s04Ids)].sort(), expected.s04.sort());
    await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
    await page.getByRole('button', { name: 'Continue to S05 preview' }).click();
    const safe = page.locator('.investigation-room__target[data-hotspot="iron-safe"]');
    await safe.click();
    const safeIds = await page.locator('.investigation-room__answer').evaluateAll(nodes => nodes.map(node => node.dataset.choiceId));
    assert.equal(safeIds.length, new Set(safeIds).size, 'S05 response IDs are unique within the active interaction');
    assert.deepEqual([...new Set(safeIds)].sort(), expected.s05.slice(0, 2).sort());
    await page.getByRole('button', { name: 'Continue to the saucer' }).click();
    await page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
    await page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
    const milkIds = await page.locator('.investigation-room__secondary .investigation-room__answer').evaluateAll(nodes => nodes.map(node => node.dataset.choiceId));
    assert.deepEqual(milkIds.sort(), expected.s05.slice(2, 4).sort());
    await page.getByRole('button', { name: 'Continue to the chair' }).click();
    await page.locator('.investigation-room__target[data-hotspot="wooden-chair"]').click();
    const chairIds = await page.locator('.investigation-room__answer').evaluateAll(nodes => nodes.map(node => node.dataset.choiceId));
    await page.getByRole('button', { name: 'Continue to the lash' }).click();
    await page.locator('.investigation-room__target[data-hotspot="looped-lash"]').click();
    const lashIds = await page.locator('.investigation-room__answer').evaluateAll(nodes => nodes.map(node => node.dataset.choiceId));
    const s05Ids = [...safeIds, ...milkIds, ...chairIds, ...lashIds];
    assert.equal(s05Ids.length, new Set(s05Ids).size, 'all S05 response IDs are unique across staged interactions');
    assert.deepEqual([...s05Ids].sort(), expected.s05.sort());
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('story progress mounts only the current M10.3 detail phase in safe, saucer, chair, lash order', async () => {
  const { context, page, errors } = await open();
  try {
    await enterS05(page);
    const safe = page.locator('.investigation-room__target[data-hotspot="iron-safe"]');
    await safe.click();
    await page.getByRole('button', { name: 'Watson sees papers inside the safe now.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Helen remembers seeing papers years ago. The safe stays closed.');
    await page.getByRole('button', { name: 'Helen remembers papers inside from years ago.' }).click();
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), 'Holmes tapped the large iron safe.');
    assert.equal(await page.locator('.investigation-room__secondary-action').count(), 0);
    await page.getByRole('button', { name: 'Continue to the saucer' }).click();
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), [
      'ch03.s05.narration.enter', 'ch03.s05.narration.safe', 'ch03.s05.holmes.safe-question',
      'ch03.s05.helen.safe-report', 'ch03.s05.holmes.safe-followup', 'ch03.s05.helen.safe-memory',
      'ch03.s05.holmes.cat-in-safe', 'ch03.s05.helen.cat-in-safe',
      'ch03.s05.holmes.milk-notice', 'ch03.s05.narration.milk', 'ch03.s05.helen.animals'
    ]);
    assert.equal(await page.locator('[data-evidence-event="ch03.s05.event.milk"]').count(), 1);
    assert.equal(await page.locator('[data-evidence-id="roylott-room-milk-saucer"]').count(), 1);
    await page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
    assert.equal(await page.getByRole('button', { name: 'Inspect the saucer on top' }).count(), 1);
    await page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
    await page.getByRole('button', { name: 'Watson sees an animal drink the milk.' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__feedback').innerText(), 'Helen reports the animals. Watson does not see one drink from the saucer.');
    await page.getByRole('button', { name: 'Watson sees milk; Helen reports the animals.' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').innerText(), 'A small saucer of milk stands on the iron safe.');
    assert.equal(await page.locator('.investigation-room__target[data-hotspot="wooden-chair"]').count(), 0);
    await page.getByRole('button', { name: 'Continue to the chair' }).click();
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId).slice(-4)), [
      'ch03.s05.holmes.chair-intro', 'ch03.s05.narration.chair', 'ch03.s05.holmes.chair-result', 'ch03.s05.narration.chair-limit'
    ]);
    assert.equal(await page.locator('.investigation-room__target[data-hotspot="wooden-chair"]').count(), 1);
    assert.equal(await page.locator('.investigation-room__target[data-hotspot="looped-lash"]').count(), 0);
    assert.equal((await page.locator('body').innerText()).includes('Looped lash by the bed'), false);
    await page.locator('.investigation-room__target[data-hotspot="wooden-chair"]').focus();
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: 'Holmes told Watson exactly what he found.' }).click();
    assert.match(await page.locator('.investigation-room__feedback').innerText(), /Holmes examined the chair, but Watson was not told the result/);
    await page.getByRole('button', { name: 'Holmes examined the seat; Watson does not know the result.' }).click();
    assert.match(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), /he did not tell Watson what he had found/i);
    await page.getByRole('button', { name: 'Continue to the lash' }).click();
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId).slice(-4)), [
      'ch03.s05.holmes.notice-lash', 'ch03.s05.narration.lash', 'ch03.s05.holmes.ask-lash', 'ch03.s05.watson.lash-answer'
    ]);
    assert.equal(await page.locator('[data-evidence-event="ch03.s05.event.lash"]').count(), 1);
    assert.equal(await page.locator('.investigation-room__target[data-hotspot="looped-lash"]').count(), 1);
    assert.equal(await page.locator('.investigation-room__target').count(), 3);
    await page.locator('.investigation-room__list-button').nth(2).click();
    await page.getByRole('button', { name: 'Watson knows what the loop is for.' }).click();
    assert.match(await page.locator('.investigation-room__feedback').innerText(), /Watson can describe the loop, but he does not know its purpose/);
    await page.getByRole('button', { name: 'A lash has a curled end tied into a loop.' }).click();
    assert.match(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), /Watson did not know why it was tied/);
    await page.getByRole('button', { name: 'Back to the room' }).click();
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('record-objects retries both unsupported claims, accepts the neutral note, and then presents Holmes’s exit', async () => {
  const { context, page } = await open();
  try {
    await enterS05(page);
    await page.getByRole('button', { name: 'Continue to the saucer' }).click();
    await page.getByRole('button', { name: 'Continue to the chair' }).click();
    await page.getByRole('button', { name: 'Continue to the lash' }).click();
    assert.equal(await page.locator('[aria-label="Record the objects activity"] p').first().innerText(), '“Which note stays with what Watson has seen?”');
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), [...priorEvidence, ...s05Evidence]);
    await page.locator('[data-choice-id="ch03.s05.objects.animal"]').click();
    assert.equal(await page.locator('[aria-label="Record the objects activity"] [role="status"]').innerText(), '“We did not see an animal do either thing.”');
    await page.locator('[data-choice-id="ch03.s05.objects.solution"]').click();
    assert.equal(await page.locator('[aria-label="Record the objects activity"] [role="status"]').innerText(), '“Watson cannot conclude that from what he has seen.”');
    assert.equal(await page.getByRole('button', { name: 'Skip activity' }).count(), 1);
    await page.locator('[data-choice-id="ch03.s05.objects.neutral"]').click();
    assert.equal(await page.locator('[data-content-id="ch03.s05.holmes.leave"]').count(), 1);
    assert.equal(await page.locator('[aria-label="Record the objects activity"] [role="status"]').innerText(), '“Correct. These are visible details; their purpose is still unknown.”');
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), [...priorEvidence, ...s05Evidence]);
    assert.equal(await page.locator('[data-evidence-event="ch03.s05.event.milk"]').count(), 1);
    assert.equal(await page.locator('[data-evidence-event="ch03.s05.event.lash"]').count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Restart S05 preview' }).count(), 1);
    assert.equal(await page.getByRole('button', { name: 'Return to S04 preview' }).count(), 1);
  } finally { await context.close(); }
});

test('skip keeps source records and exact skip outcome, while restart and S04 re-entry reset only the current scene', async () => {
  const { context, page } = await open();
  try {
    await enterS05(page, { skipS03: true, skipS04: true });
    await page.getByRole('button', { name: 'Continue to the saucer' }).click();
    await page.getByRole('button', { name: 'Continue to the chair' }).click();
    await page.getByRole('button', { name: 'Continue to the lash' }).click();
    await page.getByRole('button', { name: 'Skip activity' }).click();
    assert.equal(await page.locator('[aria-label="Record the objects activity"] [role="status"]').innerText(), 'Watson’s narration still records each object at its source event; the safe stays closed, Holmes’s chair result stays unknown, and no object purpose is disclosed.');
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), [...priorEvidence, ...s05Evidence]);
    await page.getByRole('button', { name: 'Restart S05 preview' }).click();
    assert.deepEqual(await page.locator('[data-content-id]').evaluateAll(nodes => nodes.map(node => node.dataset.contentId)), (await import('../src/content/ch03.js')).chapterThree.story.s05Opening.slice(0, 8).map(block => block.id));
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), priorEvidence);
    await page.getByRole('button', { name: 'Continue to the saucer' }).click();
    await page.getByRole('button', { name: 'Continue to the chair' }).click();
    await page.getByRole('button', { name: 'Continue to the lash' }).click();
    await page.getByRole('button', { name: 'Skip activity' }).click();
    await page.getByRole('button', { name: 'Return to S04 preview' }).click();
    assert.equal(await page.locator('#s01').getAttribute('data-scene-id'), 'ch03.s04.unusual-details');
    assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), ['bedroom-windows', 'room-order-report', 'julia-room-shutters']);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
  } finally { await context.close(); }
});

test('S04 to S05 stops active audio, and all twenty S05 story moments play their own runtime clips', async () => {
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
    await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
    await page.locator('[data-choice-id="ch03.s02.choice.listen"]').click();
    const s02Audio = manifest.items.find(item => item.audioMomentId === 'ch03.s02.helen.repairs');
    await page.getByRole('button', { name: `Play audio: ${s02Audio.text}` }).click();
    await page.locator('[data-choice-id="ch03.s02.source.scaffold"]').click();
    await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
    await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
    await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
    await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
    await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
    const s04Audio = manifest.items.find(item => item.audioMomentId === 'ch03.s04.narration.question');
    await page.getByRole('button', { name: `Play audio: ${s04Audio.text}` }).click();
    await page.getByRole('button', { name: 'Continue to S05 preview' }).click();
    assert.ok(await page.evaluate(() => window.audioEvents.filter(event => event.type === 'pause').length >= 2), 'S04 audio is stopped before S05 mounts');
    const { chapterThree } = await import('../src/content/ch03.js');
    const allBlocks = [...chapterThree.story.s05Opening, ...chapterThree.story.s05Exit];
    for (let index = 0; index < s05Ids.length; index++) {
      const item = manifest.items.find(entry => entry.audioMomentId === s05Ids[index]);
      assert.ok(item, `manifest missing ${s05Ids[index]}`);
      assert.equal(item.text, allBlocks[index].text);
      assert.ok(fs.existsSync(path.join(root, item.audioPath.replace(/^\//, ''))), `missing ${item.audioPath}`);
    }
    const phaseSlices = [[0, 8], [8, 11], [11, 15], [15, 19]];
    for (let phase = 0; phase < phaseSlices.length; phase++) {
      const [from, to] = phaseSlices[phase];
      for (let index = from; index < to; index++) {
        const item = manifest.items.find(entry => entry.audioMomentId === s05Ids[index]);
        await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
      }
      if (phase < 3) await page.getByRole('button', { name: ['Continue to the saucer', 'Continue to the chair', 'Continue to the lash'][phase] }).click();
      else {
        await page.locator('[data-choice-id="ch03.s05.objects.neutral"]').click();
        const item = manifest.items.find(entry => entry.audioMomentId === s05Ids[19]);
        await page.getByRole('button', { name: `Play audio: ${item.text}` }).click();
      }
    }
    const playedPaths = await page.evaluate(() => window.audioEvents.filter(event => event.type === 'play').map(event => event.src));
    assert.deepEqual(playedPaths.slice(-20), s05Ids.map(id => manifest.items.find(item => item.audioMomentId === id).audioPath));
    assert.ok(await page.evaluate(() => window.audioEvents.filter(event => event.type === 'pause').length >= 20));
  } finally { await context.close(); }
});

test('S05 does not require audio, supports touch, writes no save, and Chapter III stays inactive', async () => {
  const { context, page, errors } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await page.addInitScript(() => { window.Audio = class { constructor(src) { this.src = src; this.dataset = {}; this.paused = true; } play() { return Promise.reject(new Error('blocked')); } pause() {} removeAttribute() {} load() {} }; });
    await page.reload();
    await enterS05(page);
    const safe = page.locator('.investigation-room__target[data-hotspot="iron-safe"]');
    await safe.tap();
    await page.getByRole('button', { name: 'Watson sees papers inside the safe now.' }).tap();
    assert.equal(await page.locator('[data-content-id="ch03.s05.narration.enter"]').count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.getByRole('button', { name: /^Play audio:/ }).first().tap();
    assert.match(await page.locator('.audio-playback-status:visible').first().innerText(), /text remains available/i);
    assert.equal(await page.locator('[data-content-id="ch03.s05.narration.enter"]').count(), 1);
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
  const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const { caseManifest } = await import('../src/content/case.js');
  const chapter = caseManifest.chapters.find(item => item.id === 'ch03');
  assert.equal(chapter.status, 'linked');
  assert.deepEqual(chapter.sceneIds, []);
  assert.doesNotMatch(main, /mountChapterThreeS0[1-6]|ch03-view/);
  assert.doesNotMatch(index, /m13\.1-ch03-s01|Chapter III.*href/i);
});
