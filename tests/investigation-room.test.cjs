const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const serverModule = import('../tools/serve.mjs');

const root = path.resolve(__dirname, '..');
const previewPath = path.join(root, 'previews', 'm10.1-julia-bedroom', 'index.html');
const imagePath = path.join(root, 'assets', 'visual', 'masters', 'locations', 'stoke-moran', 'loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png');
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
  await context.route('http://m10-1.test/**', route => {
    let pathname = decodeURIComponent(new URL(route.request().url()).pathname);
    if (pathname === '/') pathname = '/previews/m10.1-julia-bedroom/index.html';
    else if (pathname.endsWith('/')) pathname += 'index.html';
    const file = path.resolve(root, `.${pathname}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' });
    const contentType = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.css') ? 'text/css; charset=utf-8' : file.endsWith('.png') ? 'image/png' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType, body: fs.readFileSync(file) });
  });
  const page = await context.newPage();
  await page.goto('http://m10-1.test/previews/m10.1-julia-bedroom/index.html');
  await page.locator('.investigation-room__image').waitFor({ state: 'visible' });
  return { context, page };
}

test('isolated preview renders the approved 3:2 room master and exactly two neutral targets', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    const image = page.locator('.investigation-room__image');
    const details = await image.evaluate(node => ({ src: new URL(node.src).pathname, width: node.naturalWidth, height: node.naturalHeight }));
    assert.equal(details.src, '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png');
    assert.deepEqual({ width: details.width, height: details.height }, { width: 1536, height: 1024 });
    assert.equal(await page.locator('.investigation-room__target').count(), 2);
    assert.equal(await page.getByRole('button', { name: /^Examine Bell rope beside the bed/ }).count(), 2, 'image target and alternative list control');
    assert.equal(await page.getByRole('button', { name: /^Examine Small opening high in the wall/ }).count(), 2, 'image target and alternative list control');
    const bytes = fs.readFileSync(imagePath);
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex').toUpperCase(), '3C9021FC77A9FE284CEC31CA591C516EB4F24CB7FEDD4D765D2655CF008E6997');
    assert.match(await page.locator('.development-notes').innerText(), /author-approved for this isolated prototype/i);
    assert.equal(await page.locator('.investigation-room__copy-note').count(), 0);
    assert.match(await page.locator('.development-notes').innerText(), /M10\.1\.2 – AUTHOR APPROVED – UX PROTOTYPE LOCKED/);
    assert.doesNotMatch(await page.locator('.prototype-header').innerText(), /M10\.1\./, 'author review status is outside the player-facing header');
  } finally { await context.close(); }
});

test('existing static server serves the dedicated preview route and approved master', async () => {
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
  const page = await request('/previews/m10.1-julia-bedroom/index.html');
  const image = await request('/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png');
  assert.equal(page.status, 200);
  assert.equal(page.headers['content-type'], 'text/html; charset=utf-8');
  assert.match(page.body.toString(), /M10\.1\.2 – AUTHOR APPROVED – UX PROTOTYPE LOCKED/);
  assert.equal(image.status, 200);
  assert.equal(image.headers['content-type'], 'image/png');
  assert.equal(crypto.createHash('sha256').update(image.body).digest('hex').toUpperCase(), '3C9021FC77A9FE284CEC31CA591C516EB4F24CB7FEDD4D765D2655CF008E6997');
});

test('hotspot centers stay aligned to the uncropped image at desktop and mobile sizes', async () => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    const { context, page } = await openPreview({ viewport });
    try {
      const geometry = await page.locator('.investigation-room__frame').evaluate(frame => {
        const image = frame.querySelector('img').getBoundingClientRect();
        return [...frame.querySelectorAll('.investigation-room__target')].map(target => {
          const bounds = target.getBoundingClientRect();
          return { x: (bounds.left + bounds.width / 2 - image.left) / image.width, y: (bounds.top + bounds.height / 2 - image.top) / image.height, width: target.style.width, height: target.style.height, renderedWidth: bounds.width, renderedHeight: bounds.height };
        });
      });
      assert.ok(Math.abs(geometry[0].x - .875) < .002);
      assert.ok(Math.abs(geometry[0].y - .44) < .002);
      assert.equal(geometry[0].width, '8%');
      assert.equal(geometry[0].height, '22%');
      assert.ok(Math.abs(geometry[1].x - .914) < .002);
      assert.ok(Math.abs(geometry[1].y - .079) < .002);
      assert.ok(geometry.every(item => item.renderedWidth >= 44 && item.renderedHeight >= 44), 'targets retain touch-sized hit regions');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no horizontal overflow');
    } finally { await context.close(); }
  }
});

test('discovery markers are off by default and the accessible toggle shows and hides them', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1280, height: 900 } });
  try {
    const toggle = page.locator('.investigation-room__discovery');
    const markers = page.locator('.investigation-room__marker');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    assert.equal(await markers.first().isVisible(), false);
    assert.equal(await page.locator('.investigation-room__target').count(), 2, 'targets remain available while markers are hidden');
    assert.equal(await page.getByRole('button', { name: /^Examine Bell rope beside the bed/ }).count(), 2, 'image target and text list remain available');
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.getByRole('button', { name: 'Hide points of interest' }).count(), 1);
    assert.equal(await markers.first().isVisible(), true);
    await page.getByRole('button', { name: 'Hide points of interest' }).click();
    assert.equal(await page.getByRole('button', { name: 'Show points of interest' }).getAttribute('aria-pressed'), 'false');
    assert.equal(await markers.first().isVisible(), false);
    const visibleTarget = page.locator('.investigation-room__target[data-hotspot="bell-rope"]');
    await page.keyboard.press('Tab');
    assert.equal(await visibleTarget.evaluate(node => document.activeElement === node), true);
    assert.equal(await visibleTarget.evaluate(node => getComputedStyle(node).borderColor), 'rgb(245, 216, 155)', 'keyboard focus still highlights the target');
    assert.equal(await markers.first().isVisible(), false, 'hidden discovery mode does not show numbered markers on focus');
  } finally { await context.close(); }
});

test('touch can activate the rope target while discovery markers are hidden', async () => {
  const { context, page } = await openPreview({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    const target = page.locator('.investigation-room__target[data-hotspot="bell-rope"]');
    const size = await target.evaluate(node => {
      const rect = node.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    assert.ok(size.width >= 44 && size.height >= 44, 'touch target meets 44px minimum');
    assert.equal(await page.locator('.investigation-room__marker').first().isVisible(), false);
    await target.tap();
    assert.equal(await page.locator('.investigation-room__detail-title').innerText(), 'Bell rope beside the bed');
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
  } finally { await context.close(); }
});

test('detail stays beside the room and switching targets keeps normalized hotspots aligned', async () => {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    const { context, page } = await openPreview({ viewport });
    try {
      await page.locator('.investigation-room__target[data-hotspot="bell-rope"]').click();
      assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
      assert.equal(await page.locator('.investigation-room__list').isVisible(), true);
      const beforeSwitch = await page.locator('.investigation-room__frame').evaluate(frame => {
        const image = frame.querySelector('img').getBoundingClientRect();
        const target = frame.querySelector('[data-hotspot="small-opening"]');
        const hit = target.getBoundingClientRect();
        const rect = frame.getBoundingClientRect();
        return {
          imageRatio: image.width / image.height,
          x: (hit.left + hit.width / 2 - image.left) / image.width,
          y: (hit.top + hit.height / 2 - image.top) / image.height,
          gridColumns: getComputedStyle(frame.parentElement).gridTemplateColumns.split(' ').length,
          frameWidth: rect.width
        };
      });
      assert.ok(Math.abs(beforeSwitch.imageRatio - 1.5) < .01, 'the uncropped image keeps its 3:2 ratio');
      assert.ok(Math.abs(beforeSwitch.x - .914) < .002);
      assert.ok(Math.abs(beforeSwitch.y - .079) < .002);
      assert.ok(beforeSwitch.gridColumns === 1 || beforeSwitch.gridColumns === 2);
      if (viewport.width > 640) assert.equal(beforeSwitch.gridColumns, 2, 'desktop and tablet use a two-column investigation layout');
      else assert.equal(beforeSwitch.gridColumns, 1, 'mobile stacks image and detail vertically');
      await page.locator('.investigation-room__target[data-hotspot="small-opening"]').click();
      assert.equal(await page.locator('.investigation-room__detail-title').innerText(), 'Small opening high in the wall');
      assert.equal(await page.locator('.investigation-room__target[data-hotspot="small-opening"]').getAttribute('aria-label'), 'Examine Small opening high in the wall, examined, question not answered');
      assert.equal(await page.locator('.investigation-room__target[data-hotspot="small-opening"]').getAttribute('class').then(value => value.includes('is-selected')), true);
      assert.equal(await page.locator('.investigation-room__list').isVisible(), true, 'the alternative list stays available while detail is open');
      if (viewport.width <= 640) {
        const titleBox = await page.locator('.investigation-room__detail-title').boundingBox();
        assert.ok(titleBox && titleBox.y >= 0 && titleBox.y < viewport.height, 'mobile moves the selected detail into view');
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no horizontal overflow while detail is open');
    } finally { await context.close(); }
  }
});

test('keyboard opens a target, presents locked observation wording, and restores focus on return', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1280, height: 900 } });
  try {
    const rope = page.locator('.investigation-room__target[data-hotspot="bell-rope"]');
    await rope.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'investigation-detail-title');
    assert.equal(await page.locator('.investigation-room__detail-title').innerText(), 'Bell rope beside the bed');
    assert.equal(await page.locator('.investigation-room__observation').innerText(), 'Beside it hung a thick bell rope, its tassel lying on the pillow.');
    assert.equal(await page.locator('.investigation-room__frame').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__image').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__list').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__status').innerText(), '1 of 2 objects examined. 0 questions answered.');
    const aspectRatio = await page.locator('.investigation-room__frame').evaluate(node => {
      const rect = node.getBoundingClientRect();
      return rect.width / rect.height;
    });
    assert.ok(Math.abs(aspectRatio - 1.5) < .01, 'room remains 3:2 beside the detail panel');
    await page.getByRole('button', { name: 'Back to the room' }).click();
    assert.equal(await page.evaluate(() => document.activeElement.dataset.hotspot), 'bell-rope');
    assert.equal(await page.locator('.investigation-room__frame').isVisible(), true);
    assert.equal(await page.locator('.investigation-room__status').innerText(), '1 of 2 objects examined. 0 questions answered.');
  } finally { await context.close(); }
});

test('the text list provides equivalent actions and both activities give approved feedback for correct and incorrect answers', async () => {
  const { context, page } = await openPreview({ viewport: { width: 390, height: 844 } });
  try {
    const opening = page.getByRole('button', { name: 'Examine Small opening high in the wall', exact: false }).last();
    await opening.focus();
    await page.keyboard.press('Space');
    assert.equal(await page.locator('.investigation-room__observation').innerText(), 'A small opening sat high in the wall above the rope.');
    assert.equal(await page.locator('.investigation-room__prompt').innerText(), 'Which question still needs investigating?');
    await page.getByRole('button', { name: 'Where is the opening?' }).click();
    assert.equal(await page.getByRole('status').last().innerText(), 'Watson can see where the opening is. Its purpose needs further investigation.');
    assert.equal(await page.locator('.investigation-room__status').innerText(), '1 of 2 objects examined. 1 question answered.');
    await page.getByRole('button', { name: 'What is the opening used for?' }).click();
    assert.equal(await page.getByRole('status').last().innerText(), 'Its position is visible, but its purpose is still unknown.');
    await page.getByRole('button', { name: 'Back to the room' }).click();
    await page.locator('.investigation-room__target[data-hotspot="bell-rope"]').click();
    assert.equal(await page.locator('.investigation-room__status').innerText(), '2 of 2 objects examined. 1 question answered.');
    await page.getByRole('button', { name: 'Its purpose is known.' }).click();
    assert.equal(await page.getByRole('status').last().innerText(), "We cannot know the rope's purpose from sight alone.");
    await page.getByRole('button', { name: 'A thick rope hangs beside the bed.' }).click();
    assert.equal(await page.getByRole('status').last().innerText(), 'That is an observation Watson can record.');
    await page.getByRole('button', { name: /^Examine Small opening high in the wall/ }).last().click();
    assert.equal(await page.getByRole('button', { name: 'What is the opening used for?' }).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.getByRole('status').last().innerText(), 'Its position is visible, but its purpose is still unknown.');
    await page.getByRole('button', { name: 'Back to the room' }).click();
    assert.match(await opening.getAttribute('aria-label'), /examined, question answered/i);
    assert.equal(await page.locator('.investigation-room__target.is-explored').count(), 2);
  } finally { await context.close(); }
});

test('preview has no evidence, Case File, save writes, or solution spoilers; exploration resets on reload', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1280, height: 900 } });
  try {
    const writes = [];
    await page.addInitScript(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function(key, value) { window.__storageWrites = [...(window.__storageWrites || []), key]; return original.call(this, key, value); };
    });
    const visible = (await page.locator('body').innerText()).toLowerCase();
    for (const forbidden of ['julia-room-bell-rope', 'julia-room-ventilator', 'event.rope-test', 'event.identify-opening', 'evidence board', 'case file', 'fixed to a hook', 'snake', 'murder']) assert.equal(visible.includes(forbidden), false, `unexpected spoiler/engine content: ${forbidden}`);
    await page.getByRole('button', { name: /^Examine Bell rope beside the bed/ }).last().click();
    await page.getByRole('button', { name: 'A thick rope hangs beside the bed.' }).click();
    assert.deepEqual(await page.evaluate(() => window.__storageWrites || []), writes);
    assert.equal(await page.evaluate(() => localStorage.length), 0);
    await page.reload();
    assert.match(await page.locator('.investigation-room__status').innerText(), /No objects examined yet/);
  } finally { await context.close(); }
});

test('reduced-motion preference is respected and author-review screenshots can be captured', async () => {
  const { context, page } = await openPreview({ viewport: { width: 1440, height: 1000 } });
  try {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
    if (process.env.CAPTURE_M10_SCREENSHOTS === '1') {
      const output = path.join(root, 'artifacts', 'm10.1-julia-bedroom', 'ux-review-2026-10-15-m10.1.2');
      fs.mkdirSync(output, { recursive: true });
      await page.screenshot({ path: path.join(output, 'desktop-default.png'), fullPage: true });
      await page.getByRole('button', { name: 'Show points of interest' }).click();
      await page.screenshot({ path: path.join(output, 'desktop-points-of-interest.png'), fullPage: true });
      await page.getByRole('button', { name: 'Hide points of interest' }).click();
      await page.locator('.investigation-room__target[data-hotspot="bell-rope"]').click();
      await page.evaluate(() => document.activeElement?.blur());
      await page.mouse.move(0, 0);
      await page.screenshot({ path: path.join(output, 'desktop-bell-rope-detail-with-room.png'), fullPage: true });
      await page.locator('.investigation-room__target').evaluateAll(targets => targets.forEach((target, index) => {
        target.style.border = `2px dashed ${index ? '#72c8ff' : '#ff6b63'}`;
        target.style.background = index ? '#2272a122' : '#a12b2722';
      }));
      await page.screenshot({ path: path.join(output, 'desktop-active-hotspot-boundaries.png'), fullPage: true });
      await page.locator('.investigation-room__target').evaluateAll(targets => targets.forEach(target => {
        target.style.removeProperty('border');
        target.style.removeProperty('background');
      }));
      await page.locator('.investigation-room__target[data-hotspot="small-opening"]').click();
      await page.evaluate(() => document.activeElement?.blur());
      await page.mouse.move(0, 0);
      await page.screenshot({ path: path.join(output, 'desktop-small-opening-detail-with-room.png'), fullPage: true });
      await context.close();
      const mobile = await openPreview({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      try {
        await mobile.page.locator('.investigation-room__target[data-hotspot="bell-rope"]').tap();
        await mobile.page.screenshot({ path: path.join(output, 'mobile-bell-rope-detail-with-room.png'), fullPage: true });
      }
      finally { await mobile.context.close(); }
    }
  } finally { await context.close(); }
});
