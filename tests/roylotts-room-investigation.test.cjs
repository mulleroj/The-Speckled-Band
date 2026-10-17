const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const imagePath = path.join(root, 'assets', 'visual', 'masters', 'locations', 'stoke-moran', 'loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png');
const expectedHash = '761F78A60F4E9640E936D3EB104B3B2345FB4638E9344CF040158908CD402910';
const allIds = ['iron-safe', 'wooden-chair', 'looped-lash'];
let browser;

before(async () => {
  const executablePath = process.env.BROWSER_EXECUTABLE;
  const options = executablePath ? { executablePath } : process.platform === 'win32' ? { channel: 'chrome' } : {};
  browser = await chromium.launch({ headless: true, ...options });
});

after(async () => { if (browser) await browser.close(); });

async function openPreview(options = {}) {
  const context = await browser.newContext(options);
  await context.route('http://m10-3.test/**', route => {
    let pathname = decodeURIComponent(new URL(route.request().url()).pathname);
    if (pathname === '/') pathname = '/previews/m10.3-roylotts-room/index.html';
    else if (pathname.endsWith('/')) pathname += 'index.html';
    const file = path.resolve(root, `.${pathname}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' });
    const contentType = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.css') ? 'text/css; charset=utf-8' : file.endsWith('.png') ? 'image/png' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType, body: fs.readFileSync(file) });
  });
  const page = await context.newPage();
  await page.goto('http://m10-3.test/previews/m10.3-roylotts-room/index.html');
  await page.locator('.investigation-room__image').waitFor({ state: 'visible' });
  return { context, page };
}

async function assertNoUnavailableContent(page, availableIds) {
  const text = (await page.locator('body').innerText()).toLowerCase();
  const aria = (await page.locator('body').evaluate(node => [...node.querySelectorAll('[aria-label], [alt], [title]')].map(el => `${el.getAttribute('aria-label') || ''} ${el.getAttribute('alt') || ''} ${el.getAttribute('title') || ''}`).join(' '))).toLowerCase();
  const labels = {
    'wooden-chair': ['plain wooden chair', 'what does watson know about holmes’s examination?', 'holmes examined the seat; watson does not know the result.'],
    'looped-lash': ['looped lash', 'dog-lash', 'whip-cord', 'which note stays with what watson can see?', 'watson knows what the loop is for.']
  };
  for (const id of allIds.filter(id => !availableIds.includes(id))) {
    for (const phrase of labels[id] || []) {
      assert.equal(text.includes(phrase), false, `unavailable ${id} copy found in visible DOM: ${phrase}`);
      assert.equal(aria.includes(phrase), false, `unavailable ${id} copy found in accessible names: ${phrase}`);
    }
    assert.equal(await page.locator(`.investigation-room__target[data-hotspot="${id}"]`).count(), 0, `${id} target is not mounted`);
    if (id === 'iron-safe') assert.equal(await page.locator('.investigation-room__secondary-action').count(), 0);
  }
  assert.equal(await page.locator('.investigation-room__target').count(), availableIds.length);
}

async function openObject(page, id, label) {
  await page.locator(`.investigation-room__target[data-hotspot="${id}"]`).click();
  assert.equal(await page.locator('.investigation-room__detail-title').innerText(), label);
  assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
  assert.equal(await page.locator('.investigation-room__list').isVisible(), true);
}

test('preview serves the exact approved M09 master and starts with only the safe interaction', async () => {
  const lock = fs.readFileSync(path.join(root, 'docs', 'M09_5A_ROYLOTTS_ROOM_INTERIOR_MASTER_LOCK.md'), 'utf8');
  const visualLock = fs.readFileSync(path.join(root, 'docs', 'M09_5B_CH03_S05_ROYLOTT_ROOM_VISUAL_LOCK.md'), 'utf8');
  const evidencePlan = fs.readFileSync(path.join(root, 'docs', 'chapters', 'ch03', 'EVIDENCE_PLAN.md'), 'utf8');
  const scene = fs.readFileSync(path.join(root, 'docs', 'chapters', 'ch03', 'SCRIPT_DRAFT.md'), 'utf8');
  const image = fs.readFileSync(imagePath);
  assert.match(lock, /761F78A60F4E9640E936D3EB104B3B2345FB4638E9344CF040158908CD402910/i);
  assert.match(visualLock, /empty master remains the spatial reference/i);
  assert.match(evidencePlan, /roylott-room-milk-saucer[\s\S]*?ch03\.s05\.event\.milk/);
  assert.match(evidencePlan, /roylott-room-looped-lash[\s\S]*?ch03\.s05\.event\.lash/);
  assert.match(scene, /Holmes tapped the large iron safe[\s\S]*?Holmes lifted a small saucer of milk[\s\S]*?Holmes crouched before a plain wooden chair[\s\S]*?A small dog-lash hung from the corner of the bed/);
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(crypto.createHash('sha256').update(image).digest('hex').toUpperCase(), expectedHash);

  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    const rendered = await page.locator('.investigation-room__image').evaluate(node => ({ width: node.naturalWidth, height: node.naturalHeight, alt: node.alt }));
    assert.deepEqual({ width: rendered.width, height: rendered.height }, { width: 1536, height: 1024 });
    assert.equal(rendered.alt, 'A wide view of a plain, furnished bedroom.');
    assert.equal(await page.locator('.investigation-room__target').count(), 1);
    assert.equal(await page.locator('.investigation-room__list-button').count(), 1);
    assert.match(await page.locator('body').innerText(), /M10\.3\.1 – AUTHOR APPROVED – UX PROTOTYPE LOCKED/);
    assert.match(await page.locator('body').innerText(), /AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED/);
    assert.equal(await page.locator('.investigation-room__marker').first().isVisible(), false);
    await page.getByRole('button', { name: 'Show points of interest' }).click();
    assert.equal(await page.getByRole('button', { name: 'Hide points of interest' }).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.investigation-room__marker').first().isVisible(), true);
    await assertNoUnavailableContent(page, ['iron-safe']);
  } finally { await context.close(); }
});

test('only the configured interactions are mounted at each development preview stage', async () => {
  const stages = [
    ['iron-safe'],
    ['iron-safe'],
    ['iron-safe', 'wooden-chair'],
    ['iron-safe', 'wooden-chair', 'looped-lash']
  ];
  const { context, page } = await openPreview({ viewport: { width: 1280, height: 900 } });
  try {
    for (let index = 0; index < stages.length; index++) {
      await page.getByRole('button', { name: `Set preview stage ${index + 1}` }).click();
      assert.equal(await page.locator('#development-stage-status').innerText(), `Preview stage ${index + 1} of 4.`);
      assert.equal(await page.locator(`[data-stage="${index}"]`).getAttribute('aria-pressed'), 'true');
      await assertNoUnavailableContent(page, stages[index]);
      assert.match(await page.locator('.investigation-room__status').innerText(), index === 0
        ? /No details examined yet\. 0 questions answered\./
        : new RegExp(`No details examined yet\\. 0 questions answered\\.`));
      await page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
      assert.equal(await page.locator('.investigation-room__secondary-action').count(), index === 0 ? 0 : 1, 'saucer is a separate contextual action from stage 2');
      assert.equal(await page.locator('.investigation-room__status').innerText(), index === 0
        ? '1 of 1 details examined. 0 questions answered.'
        : `1 of ${index === 1 ? 2 : index + 1} details examined. 0 questions answered.`);
      if (index > 0) {
        assert.match(await page.locator('.investigation-room__secondary-action').getAttribute('aria-label'), /not examined, question not answered/);
        assert.match(await page.locator('[data-progress-state="milk-saucer"]').innerText(), /Not examined\s+Question not answered/);
        assert.doesNotMatch(await page.locator('.investigation-room__status').innerText(), /Small saucer/);
      }
      assert.equal(await page.evaluate(() => localStorage.length), 0);
    }
    assert.match(await page.locator('.development-controls').innerText(), /not part of the story/i);
    assert.doesNotMatch(await page.locator('.development-controls').innerText(), /safe|milk|chair|lash/i);
  } finally { await context.close(); }
});

test('measured hotspots align to visible objects and remain separate, touch-sized rectangles', async () => {
  const expected = [
    { id: 'iron-safe', bounds: [.526, .439, .118, .218] },
    { id: 'wooden-chair', bounds: [.207, .518, .094, .211] },
    { id: 'looped-lash', bounds: [.612, .565, .078, .274] }
  ];
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    const { context, page } = await openPreview({ viewport });
    try {
      await page.getByRole('button', { name: 'Set preview stage 4' }).click();
      const geometry = await page.locator('.investigation-room__frame').evaluate(frame => {
        const image = frame.querySelector('img').getBoundingClientRect();
        return [...frame.querySelectorAll('.investigation-room__target')].map(target => {
          const hit = target.getBoundingClientRect();
          return {
            id: target.dataset.hotspot,
            x: (hit.left + hit.width / 2 - image.left) / image.width,
            y: (hit.top + hit.height / 2 - image.top) / image.height,
            width: Number.parseFloat(target.style.width) / 100,
            height: Number.parseFloat(target.style.height) / 100,
            hitWidth: hit.width,
            hitHeight: hit.height
          };
        });
      });
      for (let index = 0; index < expected.length; index++) {
        assert.equal(geometry[index].id, expected[index].id);
        for (let component = 0; component < 4; component++) assert.ok(Math.abs([geometry[index].x, geometry[index].y, geometry[index].width, geometry[index].height][component] - expected[index].bounds[component]) < .002, `${expected[index].id} bounds at viewport ${viewport.width}`);
        assert.ok(geometry[index].hitWidth >= 44 && geometry[index].hitHeight >= 44);
      }
      await page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
      assert.equal(await page.locator('.investigation-room__secondary-action').count(), 1, 'small saucer uses a contextual action instead of an overlapping hotspot');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no horizontal overflow');
    } finally { await context.close(); }
  }
});

test('safe and saucer distinguish testimony from sight and preserve answer-first observations', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    const before = await page.locator('.investigation-room__image').evaluate(node => node.currentSrc);
    await openObject(page, 'iron-safe', 'Closed iron safe');
    assert.equal(await page.locator('.investigation-room__detail > .investigation-room__label').count(), 0);
    assert.equal(await page.locator('.investigation-room__detail > .investigation-room__observation').count(), 0);
    assert.equal(await page.locator('.investigation-room__question .investigation-room__label').count(), 0);
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').count(), 0);
    await page.getByRole('button', { name: 'Watson sees papers inside the safe now.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Helen remembers seeing papers years ago. The safe stays closed.');
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), 'Holmes tapped the large iron safe.');
    await page.getByRole('button', { name: 'Helen remembers papers inside from years ago.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Yes. This is Helen’s memory. The safe stays closed, and Watson does not see inside.');
    await page.getByRole('button', { name: 'Back to the room' }).click();
    await page.locator('[data-stage="1"]').click();
    await openObject(page, 'iron-safe', 'Closed iron safe');
    await page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
    assert.equal(await page.locator('.investigation-room__secondary').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__label, .investigation-room__secondary .investigation-room__observation').count(), 0);
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 2 details examined. 0 questions answered.');
    assert.match(await page.locator('.investigation-room__secondary-action').getAttribute('aria-label'), /examined, question not answered/);
    assert.match(await page.locator('[data-progress-state="milk-saucer"]').innerText(), /Examined\s+Question not answered/);
    await page.getByRole('button', { name: 'Watson sees an animal drink the milk.' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__feedback').innerText(), 'Helen reports the animals. Watson does not see one drink from the saucer.');
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').innerText(), 'A small saucer of milk stands on the iron safe.');
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__label').innerText(), 'OBSERVATION');
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 2 details examined. 1 question answered.');
    assert.match(await page.locator('.investigation-room__secondary-action').getAttribute('aria-label'), /examined, question answered/);
    assert.match(await page.locator('[data-progress-state="milk-saucer"]').innerText(), /Examined\s+Question answered/);
    await page.getByRole('button', { name: 'Hide the saucer detail' }).click();
    await page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 2 details examined. 1 question answered.');
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').count(), 1);
    await page.getByRole('button', { name: 'Watson sees milk; Helen reports the animals.' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__feedback').innerText(), 'Yes. Watson sees the saucer. Helen reports that Roylott has a cheetah and a baboon.');
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 2 details examined. 1 question answered.');
    await page.getByRole('button', { name: 'Back to the room' }).click();
    await page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
    await page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').innerText(), 'A small saucer of milk stands on the iron safe.');
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__feedback').innerText(), 'Yes. Watson sees the saucer. Helen reports that Roylott has a cheetah and a baboon.');
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 2 details examined. 1 question answered.');
    assert.equal(await page.locator('.investigation-room__image').evaluate(node => node.currentSrc), before);
  } finally { await context.close(); }
});

test('chair and lash copy avoids Holmes’s undisclosed result and unknown object purpose', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1280, height: 900 } });
  try {
    await page.locator('[data-stage="2"]').click();
    await openObject(page, 'wooden-chair', 'Plain wooden chair');
    assert.equal(await page.locator('.investigation-room__detail > .investigation-room__label, .investigation-room__detail > .investigation-room__observation').count(), 0);
    await page.getByRole('button', { name: 'Holmes told Watson exactly what he found.' }).click();
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), 'Holmes crouched before a plain wooden chair and examined its seat with great care. He said the point was settled, but he did not tell Watson what he had found.');
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Holmes examined the chair, but Watson was not told the result.');
    await page.getByRole('button', { name: 'Holmes examined the seat; Watson does not know the result.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Yes. Watson saw the careful examination, but Holmes kept the result to himself.');
    await page.getByRole('button', { name: 'Back to the room' }).click();
    await page.locator('[data-stage="3"]').click();
    await openObject(page, 'looped-lash', 'Looped lash by the bed');
    assert.equal(await page.locator('.investigation-room__detail > .investigation-room__label, .investigation-room__detail > .investigation-room__observation').count(), 0);
    await page.getByRole('button', { name: 'Watson knows what the loop is for.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Watson can describe the loop, but he does not know its purpose.');
    assert.match(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), /end was curled and tied into a loop/);
    assert.doesNotMatch(await page.locator('.investigation-room__detail').innerText(), /animal|snake|mechanism|cause of death|murder/i);
    await page.getByRole('button', { name: 'A lash has a curled end tied into a loop.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Yes. The loop is visible. Its purpose is still unknown to Watson.');
  } finally { await context.close(); }
});

test('accessible actions support mouse, keyboard and touch, and the room is responsive', async () => {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    const { context, page } = await openPreview({ viewport });
    try {
      await page.locator('[data-stage="3"]').click();
      const target = page.locator('.investigation-room__target[data-hotspot="wooden-chair"]');
      await page.evaluate(() => document.activeElement?.blur());
      for (let attempt = 0; attempt < 12 && !(await target.evaluate(node => node === document.activeElement)); attempt++) await page.keyboard.press('Tab');
      assert.equal(await target.evaluate(node => node.matches(':focus-visible')), true);
      assert.equal(await target.evaluate(node => getComputedStyle(node).outlineStyle), 'solid');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'investigation-detail-title');
      assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
      const columns = await page.locator('.investigation-room__frame').evaluate(frame => getComputedStyle(frame.parentElement).gridTemplateColumns.split(' ').length);
      assert.equal(columns, viewport.width > 640 ? 2 : 1);
      await page.getByRole('button', { name: 'Back to the room' }).click();
      assert.equal(await page.evaluate(() => document.activeElement.dataset.hotspot), 'wooden-chair');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
    } finally { await context.close(); }
  }
  const mobile = await openPreview({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    await mobile.page.locator('[data-stage="3"]').tap();
    await mobile.page.locator('.investigation-room__target[data-hotspot="looped-lash"]').tap();
    assert.equal(await mobile.page.locator('.investigation-room__detail-title').innerText(), 'Looped lash by the bed');
  } finally { await mobile.context.close(); }
});

test('preview makes no evidence grant or storage write and can capture author review screenshots', async () => {
  const imageBytes = fs.readFileSync(imagePath);
  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    await page.evaluate(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function(key, value) { window.__storageWrites = [...(window.__storageWrites || []), key]; return original.call(this, key, value); };
    });
    const visible = (await page.locator('body').innerText()).toLowerCase();
    for (const forbidden of ['roylott-room-milk-saucer', 'roylott-room-looped-lash', 'ch03.s05.event.milk', 'ch03.s05.event.lash', 'evidence board', 'case file', 'save v3', 'julia’s death', 'cause of death']) assert.equal(visible.includes(forbidden), false, `unexpected engine or solution content: ${forbidden}`);
    for (const id of allIds) {
      const stageIndex = id === 'iron-safe' ? 0 : id === 'wooden-chair' ? 2 : 3;
      await page.locator(`[data-stage="${stageIndex}"]`).click();
      const target = page.locator(`.investigation-room__target[data-hotspot="${id}"]`);
      await target.click();
      if (id === 'iron-safe') {
        await page.getByRole('button', { name: 'Helen remembers papers inside from years ago.' }).click();
      } else await page.locator('.investigation-room__answer').first().click();
      await page.getByRole('button', { name: 'Back to the room' }).click();
    }
    await page.locator('[data-stage="1"]').click();
    await page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
    await page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
    await page.getByRole('button', { name: 'Watson sees milk; Helen reports the animals.' }).click();
    assert.deepEqual(await page.evaluate(() => window.__storageWrites || []), []);
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    assert.deepEqual(crypto.createHash('sha256').update(fs.readFileSync(imagePath)).digest(), crypto.createHash('sha256').update(imageBytes).digest(), 'approved master bytes remain unchanged');
  } finally { await context.close(); }

  if (process.env.CAPTURE_M10_3_1_SCREENSHOTS === '1') {
    const output = path.join(root, 'artifacts', 'm10.3-roylotts-room', 'ux-review-m10.3.1');
    fs.mkdirSync(output, { recursive: true });
    const shot = await openPreview({ viewport: { width: 1440, height: 1000 } });
    try {
      await shot.page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
      await shot.page.evaluate(() => document.activeElement?.blur());
      await shot.page.mouse.move(0, 0);
      await shot.page.screenshot({ path: path.join(output, '01-safe-before-answer.png'), fullPage: true });
      await shot.page.locator('[data-stage="1"]').click();
      await shot.page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
      await shot.page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
      await shot.page.evaluate(() => document.activeElement?.blur());
      await shot.page.mouse.move(0, 0);
      await shot.page.screenshot({ path: path.join(output, '02-saucer-examined-before-answer.png'), fullPage: true });
      await shot.page.getByRole('button', { name: 'Watson sees milk; Helen reports the animals.' }).click();
      await shot.page.evaluate(() => document.activeElement?.blur());
      await shot.page.mouse.move(0, 0);
      await shot.page.screenshot({ path: path.join(output, '03-saucer-after-answer.png'), fullPage: true });
      await shot.page.locator('[data-stage="3"]').click();
      await shot.page.locator('.investigation-room__target[data-hotspot="iron-safe"]').click();
      await shot.page.getByRole('button', { name: 'Inspect the saucer on top' }).click();
      await shot.page.locator('.investigation-room__target[data-hotspot="wooden-chair"]').click();
      await shot.page.locator('.investigation-room__target[data-hotspot="looped-lash"]').click();
      await shot.page.evaluate(() => document.activeElement?.blur());
      await shot.page.mouse.move(0, 0);
      await shot.page.screenshot({ path: path.join(output, '04-phase-4-progress-count.png'), fullPage: true });
    } finally { await shot.context.close(); }
  }
});
