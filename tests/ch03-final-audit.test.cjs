const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { createRequestHandler } = require('../tools/serve.mjs');

const root = path.resolve(__dirname, '..');
const previewPath = '/previews/m13.1-ch03-s01/index.html';
let browser;
let server;
let baseUrl;
before(async () => {
  browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'chrome' } : {}) });
  server = createServer(createRequestHandler(root));
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}`;
      resolve();
    });
  });
});
after(async () => {
  if (browser) await browser.close();
  if (server?.listening) await new Promise(resolve => server.close(resolve));
});

async function open(options = {}) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${baseUrl}${previewPath}`);
  return { context, page, errors };
}

async function assertNoOverflow(page, width, scene) {
  const metrics = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, root: document.querySelector('#s01').getBoundingClientRect().width }));
  assert.equal(metrics.viewport, width, `${scene} viewport`);
  assert.ok(metrics.document <= width, `${scene} overflows horizontally at ${width}px: ${JSON.stringify(metrics)}`);
  assert.ok(metrics.root <= width, `${scene} root exceeds viewport at ${width}px`);
}

test('continuous six-scene route works at mobile, tablet, and desktop widths with no persisted game state', async () => {
  for (const width of [390, 768, 1280]) {
    const { context, page, errors } = await open({ viewport: { width, height: 900 }, hasTouch: width === 390, isMobile: width === 390 });
    try {
      const ids = ['ch03.s01.arrival-leatherhead'];
      await assertNoOverflow(page, width, 'S01');
      await page.getByRole('button', { name: 'Continue to S02 preview' }).click();
      ids.push(await page.locator('#s01').getAttribute('data-scene-id'));
      await assertNoOverflow(page, width, 'S02');
      await page.locator('[data-choice-id="ch03.s02.choice.stay-near"]').click();
      await page.locator('[data-choice-id="ch03.s02.source.proved"]').click();
      assert.equal(await page.locator('[aria-label="Observe and report activity"] [role="status"]').innerText(), '“We do not know that. Helen believes it, but we have not proved it.”');
      await page.locator('[data-choice-id="ch03.s02.source.helen-belief"]').click();
      await page.getByRole('button', { name: 'Continue to S03 preview' }).click();
      ids.push(await page.locator('#s01').getAttribute('data-scene-id'));
      await assertNoOverflow(page, width, 'S03');
      await page.getByRole('button', { name: 'Continue to the shutter check' }).click();
      await page.locator('[data-choice-id="ch03.s03.order.helen-julia-roylott"]').click();
      await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
      await page.getByRole('button', { name: 'Continue to S04 preview' }).click();
      ids.push(await page.locator('#s01').getAttribute('data-scene-id'));
      await assertNoOverflow(page, width, 'S04');
      await page.locator('[data-choice-id="ch03.s04.rope.observation"]').click();
      await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
      await page.getByRole('button', { name: 'Continue to S05 preview' }).click();
      ids.push(await page.locator('#s01').getAttribute('data-scene-id'));
      await assertNoOverflow(page, width, 'S05');
      await page.getByRole('button', { name: 'Continue to the saucer' }).click();
      await page.getByRole('button', { name: 'Continue to the chair' }).click();
      await page.getByRole('button', { name: 'Continue to the lash' }).click();
      await page.locator('[data-choice-id="ch03.s05.objects.animal"]').click();
      await page.locator('[data-choice-id="ch03.s05.objects.solution"]').click();
      await page.locator('[data-choice-id="ch03.s05.objects.neutral"]').click();
      await page.getByRole('button', { name: 'Continue to S06 preview' }).click();
      ids.push(await page.locator('#s01').getAttribute('data-scene-id'));
      await assertNoOverflow(page, width, 'S06');
      assert.deepEqual(ids, [
        'ch03.s01.arrival-leatherhead', 'ch03.s02.old-manor', 'ch03.s03.three-windows',
        'ch03.s04.unusual-details', 'ch03.s05.roylott-room', 'ch03.s06.before-nightfall'
      ]);
      assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes => nodes.map(node => node.dataset.evidenceId)), [
        'bedroom-windows', 'room-order-report', 'julia-room-shutters', 'julia-room-bell-rope',
        'julia-room-ventilator', 'roylott-room-milk-saucer', 'roylott-room-looped-lash'
      ]);
      await page.getByRole('button', { name: /^Play audio:/ }).first().focus();
      await page.keyboard.press('Enter');
      const focusMetrics = await page.evaluate(() => ({ tag: document.activeElement.tagName, label: document.activeElement.getAttribute('aria-label'), outline: getComputedStyle(document.activeElement).outlineStyle }));
      assert.equal(focusMetrics.tag, 'BUTTON');
      assert.match(focusMetrics.label, /^Play audio:/);
      assert.notEqual(focusMetrics.outline, 'none', 'keyboard-focused audio control has a visible focus outline');
      const s06AudioControl = await page.locator('.audio-playback-control').first().evaluate(node => {
        const rect = node.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
      assert.ok(s06AudioControl.width >= 24 && s06AudioControl.height >= 24, `audio control target too small: ${JSON.stringify(s06AudioControl)}`);
      await page.locator('[data-choice-id="ch03.s06.question.signal"]').focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('[data-choice-id="ch03.s06.question.signal"]').getAttribute('aria-pressed'), 'true');
      await page.getByRole('button', { name: 'Finish Chapter III preview' }).click();
      assert.match(await page.locator('[aria-label="Question to carry"] [role="status"]').innerText(), /Chapter III preview complete/);
      assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
});
