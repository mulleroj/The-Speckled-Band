const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const serverModule = import('../tools/serve.mjs');

const root = path.resolve(__dirname, '..');
const previewPath = path.join(root, 'previews', 'm10.2-three-windows', 'index.html');
const imagePath = path.join(root, 'assets', 'visual', 'masters', 'locations', 'stoke-moran', 'loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png');
const expectedHash = 'FA51600567CB0424F031773399BD5DC38A6221ED885D4A8EABD3746EB16483F8';
let browser;

before(async () => {
  const executablePath = process.env.BROWSER_EXECUTABLE;
  const options = executablePath ? { executablePath } : process.platform === 'win32' ? { channel: 'chrome' } : {};
  browser = await chromium.launch({ headless: true, ...options });
});

after(async () => {
  if (browser) await browser.close();
});

async function openPreview(options = {}) {
  const context = await browser.newContext(options);
  await context.route('http://m10-2.test/**', route => {
    let pathname = decodeURIComponent(new URL(route.request().url()).pathname);
    if (pathname === '/') pathname = '/previews/m10.2-three-windows/index.html';
    else if (pathname.endsWith('/')) pathname += 'index.html';
    const file = path.resolve(root, `.${pathname}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' });
    const contentType = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.css') ? 'text/css; charset=utf-8' : file.endsWith('.png') ? 'image/png' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType, body: fs.readFileSync(file) });
  });
  const page = await context.newPage();
  await page.goto('http://m10-2.test/previews/m10.2-three-windows/index.html');
  await page.locator('.investigation-room__image').waitFor({ state: 'visible' });
  return { context, page };
}

test('preview loads the approved no-character architecture master and exactly three position-labeled windows', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    const image = page.locator('.investigation-room__image');
    const rendered = await image.evaluate(node => ({
      src: new URL(node.src).pathname,
      width: node.naturalWidth,
      height: node.naturalHeight
    }));
    assert.equal(rendered.src, '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png');
    assert.deepEqual({ width: rendered.width, height: rendered.height }, { width: 1536, height: 1024 });
    const bytes = fs.readFileSync(imagePath);
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex').toUpperCase(), expectedHash);
    assert.equal(await page.locator('.investigation-room__target').count(), 3);
    assert.equal(await page.locator('.investigation-room__target').evaluateAll(targets => targets.every(target => {
      const hit = target.getBoundingClientRect();
      const marker = target.querySelector('.investigation-room__marker').getBoundingClientRect();
      return hit.width >= 44 && hit.height >= 44 && Math.abs(marker.left + marker.width / 2 - (hit.left + hit.width / 2)) < 1.5
        && Math.abs(marker.top + marker.height / 2 - hit.top) < 1.5;
    })), true, 'compact markers sit on each target top edge while hit regions remain full size');
    assert.deepEqual(await page.locator('.investigation-room__list-button .investigation-room__item-label').allTextContents(), [
      'Examine Left window', 'Examine Middle window', 'Examine Right window'
    ]);
    assert.equal(await page.locator('.investigation-room__marker').allTextContents().then(labels => labels.every(label => label === '•')), true);
    assert.equal(await page.getByText('AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED').count(), 1);
    assert.match(await page.locator('.development-notes').innerText(), /no-character architecture master/i);
    assert.doesNotMatch(await page.locator('.prototype-header').innerText(), /Window [123]/);
  } finally { await context.close(); }
});

test('three measured target rectangles align with the uncropped master on desktop, tablet, and mobile', async () => {
  const expected = [
    { x: .3652, y: .5503, width: .0964, height: .2158 },
    { x: .5111, y: .5542, width: .1107, height: .2412 },
    { x: .6768, y: .5527, width: .1087, height: .2266 }
  ];
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    const { context, page } = await openPreview({ viewport });
    try {
      const measured = await page.locator('.investigation-room__frame').evaluate(frame => {
        const image = frame.querySelector('img').getBoundingClientRect();
        return [...frame.querySelectorAll('.investigation-room__target')].map(target => {
          const hit = target.getBoundingClientRect();
          return {
            x: (hit.left + hit.width / 2 - image.left) / image.width,
            y: (hit.top + hit.height / 2 - image.top) / image.height,
            width: Number.parseFloat(target.style.width) / 100,
            height: Number.parseFloat(target.style.height) / 100,
            hitWidth: hit.width,
            hitHeight: hit.height
          };
        });
      });
      assert.equal(measured.length, 3);
      measured.forEach((target, index) => {
        assert.ok(Math.abs(target.x - expected[index].x) < .002, `window ${index + 1} x center at ${viewport.width}px`);
        assert.ok(Math.abs(target.y - expected[index].y) < .002, `window ${index + 1} y center at ${viewport.width}px`);
        assert.ok(Math.abs(target.width - expected[index].width) < .00001);
        assert.ok(Math.abs(target.height - expected[index].height) < .00001);
        assert.ok(target.hitWidth >= 44 && target.hitHeight >= 44);
      });
      assert.ok(Math.abs(measured.reduce((max, target) => Math.max(max, target.x), 0) - .6768) < .002);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no horizontal overflow');
    } finally { await context.close(); }
  }
});

test('window details keep the facade visible and switching windows preserves all three choices', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    await page.locator('.investigation-room__target[data-hotspot="facade-window-left"]').click();
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__detail-title').innerText(), 'Left window');
    await page.locator('.investigation-room__target[data-hotspot="facade-window-right"]').click();
    assert.equal(await page.locator('.investigation-room__detail-title').innerText(), 'Right window');
    assert.equal(await page.locator('.investigation-room__target').count(), 3);
    assert.equal(await page.locator('.investigation-room__list').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
  } finally { await context.close(); }
});

test('middle shutters open through an accessible contextual action and stay separate from its main question', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1280, height: 900 } });
  try {
    const middleTarget = page.locator('.investigation-room__target[data-hotspot="facade-window-middle"]');
    await middleTarget.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'investigation-detail-title');
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
    const action = page.locator('.investigation-room__secondary-action');
    assert.equal(await action.getAttribute('aria-expanded'), 'false');
    await action.focus();
    assert.equal(await page.evaluate(() => document.activeElement === document.querySelector('.investigation-room__secondary-action')), true);
    await page.keyboard.press('Enter');
    assert.equal(await action.getAttribute('aria-expanded'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('investigation-room__secondary-title')), true);
    assert.equal(await page.locator('.investigation-room__secondary').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__detail-title').innerText(), 'Middle window');
    assert.equal(await page.locator('.investigation-room__secondary-title').innerText(), 'Shutter details');
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
    await page.getByRole('button', { name: 'They have horizontal wooden slats.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').last().innerText(), 'Yes. The horizontal slats are visible in the image.');
    assert.equal(await page.locator('.investigation-room__status').innerText(), '1 of 3 windows examined. 1 question answered.');
    await action.click();
    assert.equal(await action.getAttribute('aria-expanded'), 'false');
    assert.equal(await page.locator('.investigation-room__secondary').isVisible(), false);
    await page.getByRole('button', { name: 'Back to the windows' }).click();
    assert.equal(await page.evaluate(() => document.activeElement.dataset.hotspot), 'facade-window-middle');
    assert.match(await middleTarget.getAttribute('aria-label'), /question answered/);
  } finally { await context.close(); }
});

test('accessible list and discovery toggle work with the keyboard, and focus returns to the selected list item', async () => {
  const { context, page } = await openPreview({ viewport: { width: 390, height: 844 } });
  try {
    const toggle = page.getByRole('button', { name: 'Show points of interest' });
    const markers = page.locator('.investigation-room__marker');
    assert.equal(await markers.first().isVisible(), false);
    await toggle.focus();
    await page.keyboard.press('Space');
    assert.equal(await page.getByRole('button', { name: 'Hide points of interest' }).getAttribute('aria-pressed'), 'true');
    assert.equal(await markers.first().isVisible(), true);
    const listChoice = page.locator('.investigation-room__list-button').filter({ hasText: 'Examine Right window' });
    await listChoice.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('.investigation-room__detail-title').innerText(), 'Right window');
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
    await page.getByRole('button', { name: 'Back to the windows' }).click();
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('investigation-room__list-button')), true);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'mobile has no horizontal overflow');
  } finally { await context.close(); }
});

test('M10.2 defers main and shutter observations until an answer, including retry, and restores feedback on reopen', async () => {
  const { context, page } = await openPreview({ viewport: { width: 390, height: 844 } });
  try {
    const left = page.locator('.investigation-room__target[data-hotspot="facade-window-left"]');
    const leftHitBounds = await left.evaluate(node => ({ width: node.getBoundingClientRect().width, height: node.getBoundingClientRect().height, widthStyle: node.style.width, heightStyle: node.style.height }));
    await left.click();
    assert.equal(await page.getByRole('button', { name: 'Back to the windows' }).count(), 1);
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').isVisible(), false);
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').textContent(), '');
    assert.equal(await page.locator('.investigation-room__detail').innerText().then(text => text.includes('Glass panes sit inside a stone frame.')), false);
    assert.doesNotMatch(await page.locator('.investigation-room__image').getAttribute('alt'), /glass panes|shutters/i);
    assert.deepEqual(leftHitBounds.widthStyle, '9.64%');
    assert.deepEqual(leftHitBounds.heightStyle, '21.58%');
    assert.ok(leftHitBounds.width >= 44 && leftHitBounds.height >= 44);
    assert.equal(await left.getAttribute('aria-label'), 'Examine Left window, examined, question not answered');
    await page.getByRole('button', { name: 'Closed wooden shutters cover it.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Look at the opening again. Glass panes are visible here.');
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').isVisible(), true);
    await page.getByRole('button', { name: 'Glass panes are visible.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').innerText(), 'Yes. Glass panes are visible in this window.');
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').innerText(), 'Glass panes sit inside a stone frame.');
    await page.getByRole('button', { name: 'Back to the windows' }).click();
    assert.equal(await left.getAttribute('aria-label'), 'Examine Left window, examined, question answered');
    await page.locator('.investigation-room__target[data-hotspot="facade-window-middle"]').click();
    assert.equal(await page.locator('.investigation-room__detail').innerText().then(text => text.includes('Closed wooden shutters cover the window inside its stone frame.')), false);
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 3 windows examined. 1 question answered.');
    await page.getByRole('button', { name: 'Glass panes are visible.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').first().innerText(), 'Look at the opening again. Wooden shutters cover it.');
    assert.equal(await page.locator('.investigation-room__question .investigation-room__observation').first().isVisible(), true);
    await page.getByRole('button', { name: 'Closed wooden shutters cover the opening.' }).click();
    assert.equal(await page.locator('.investigation-room__feedback').first().innerText(), 'Yes. The closed shutters are visible. Their operation has not been tested here.');
    await page.getByRole('button', { name: 'Look more closely at the shutters' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').isVisible(), false);
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').textContent(), '');
    await page.getByRole('button', { name: 'Clear glass fills the panels.' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__feedback').innerText(), 'Look at the panels again. They are made of horizontal wooden slats.');
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').isVisible(), true);
    await page.getByRole('button', { name: 'Back to the windows' }).click();
    await page.locator('.investigation-room__target[data-hotspot="facade-window-middle"]').click();
    await page.getByRole('button', { name: 'Look more closely at the shutters' }).click();
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__feedback').innerText(), 'Look at the panels again. They are made of horizontal wooden slats.');
    assert.equal(await page.locator('.investigation-room__secondary .investigation-room__observation').innerText(), 'The visible wooden panels have several horizontal slats.');
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 3 windows examined. 3 questions answered.');
  } finally { await context.close(); }
});

test('preview contains no room assignments, shutter-test outcome, evidence grant, or persistent save writes', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1280, height: 900 } });
  try {
    await page.addInitScript(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function(key, value) {
        window.__storageWrites = [...(window.__storageWrites || []), key];
        return original.call(this, key, value);
      };
    });
    const visible = (await page.locator('body').innerText()).toLowerCase();
    for (const forbidden of ['dr roylott', 'julia', 'helen', 'bedroom-windows', 'room-order-report', 'julia-room-shutters', 'event.room-order', 'event.shutter-test', 'evidence board', 'case file', 'fixed firmly in the stone', 'knife', 'hinges']) {
      assert.equal(visible.includes(forbidden), false, `unexpected room assignment, evidence contract, or test outcome: ${forbidden}`);
    }
    await page.locator('.investigation-room__target[data-hotspot="facade-window-middle"]').click();
    await page.getByRole('button', { name: 'Look more closely at the shutters' }).click();
    await page.getByRole('button', { name: 'They have horizontal wooden slats.' }).click();
    assert.deepEqual(await page.evaluate(() => window.__storageWrites || []), []);
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    await page.reload();
    assert.equal(await page.locator('.investigation-room__status').innerText(), 'No windows examined yet. 0 questions answered.');
  } finally { await context.close(); }
});

test('the existing static server serves the isolated preview route and the exact approved master', async () => {
  const { createRequestHandler } = await serverModule;
  const handler = createRequestHandler(root);
  async function request(url) {
    const result = { headers: {}, body: Buffer.alloc(0) };
    const response = {
      writeHead(status, headers = {}) { result.status = status; result.headers = headers; return this; },
      end(body = Buffer.alloc(0)) { result.body = Buffer.from(body); }
    };
    await handler({ url }, response);
    return result;
  }
  const page = await request('/previews/m10.2-three-windows/index.html');
  const image = await request('/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png');
  assert.equal(page.status, 200);
  assert.match(page.body.toString(), /M10\.2\.1 – AUTHOR APPROVED – UX PROTOTYPE LOCKED/);
  assert.equal(image.status, 200);
  assert.equal(image.headers['content-type'], 'image/png');
  assert.equal(crypto.createHash('sha256').update(image.body).digest('hex').toUpperCase(), expectedHash);
});

test('review screenshots can be captured for facade, observation sequence, shutters, and mobile', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    if (process.env.CAPTURE_M10_2_SCREENSHOTS !== '1') return;
    const output = path.join(root, 'artifacts', 'm10.2-three-windows');
    if (!fs.existsSync(output)) fs.mkdirSync(output, { recursive: false });
    await page.screenshot({ path: path.join(output, 'facade-default.png'), fullPage: true });
    await page.getByRole('button', { name: 'Show points of interest' }).click();
    await page.screenshot({ path: path.join(output, 'facade-points-of-interest.png'), fullPage: true });
    await page.locator('.investigation-room__target[data-hotspot="facade-window-left"]').click();
    await page.evaluate(() => document.activeElement?.blur());
    await page.mouse.move(0, 0);
    await page.screenshot({ path: path.join(output, 'left-window-before-answer.png'), fullPage: true });
    await page.getByRole('button', { name: 'Glass panes are visible.' }).click();
    await page.evaluate(() => document.activeElement?.blur());
    await page.mouse.move(0, 0);
    await page.screenshot({ path: path.join(output, 'left-window-after-answer.png'), fullPage: true });
    await page.locator('.investigation-room__target[data-hotspot="facade-window-middle"]').click();
    await page.evaluate(() => document.activeElement?.blur());
    await page.mouse.move(0, 0);
    await page.getByRole('button', { name: 'Look more closely at the shutters' }).click();
    await page.evaluate(() => document.activeElement?.blur());
    await page.mouse.move(0, 0);
    await page.screenshot({ path: path.join(output, 'middle-window-shutters-detail.png'), fullPage: true });
  } finally { await context.close(); }

  if (process.env.CAPTURE_M10_2_SCREENSHOTS === '1') {
    const mobile = await openPreview({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    try {
      await mobile.page.locator('.investigation-room__target[data-hotspot="facade-window-middle"]').tap();
      await mobile.page.evaluate(() => document.activeElement?.blur());
      await mobile.page.mouse.move(0, 0);
      await mobile.page.screenshot({ path: path.join(root, 'artifacts', 'm10.2-three-windows', 'mobile-middle-window-detail.png'), fullPage: true });
    } finally { await mobile.context.close(); }
  }
});
