const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
let browser;
before(async () => { browser = await chromium.launch({ headless: true, ...(process.platform === 'win32' ? { channel: 'chrome' } : {}) }); });
after(async () => { if (browser) await browser.close(); });

async function pageWithModule() {
  const context = await browser.newContext();
  await context.route('http://restore.test/**', route => {
    const file = path.resolve(root, `.${new URL(route.request().url()).pathname}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404 });
    return route.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) });
  });
  const page = await context.newPage();
  await page.route('http://restore.test/', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<main id="root"></main>' }));
  await page.goto('http://restore.test/');
  return { context, page };
}

const config = `({
  image: '/room.png', alt: 'Room', observationTiming: 'after-answer',
  hotspots: [
    { id: 'safe', label: 'Safe', observation: 'The safe is closed.', bounds: [.5,.5,.2,.2], prompt: 'What is visible?', choices: [
      { id: 'safe.closed', label: 'It is closed.', correct: true }, { id: 'safe.open', label: 'It is open.', correct: false }
    ], correctFeedback: 'Correct.', retryFeedback: 'Try again.',
      secondaryActivity: { progressId: 'saucer', actionLabel: 'Inspect saucer', observation: 'Milk is visible.', prompt: 'What is visible?', choices: [
        { id: 'saucer.milk', label: 'Milk.', correct: true }, { id: 'saucer.animal', label: 'An animal.', correct: false }
      ], correctFeedback: 'Correct.', retryFeedback: 'Try again.' }
    },
    { id: 'chair', label: 'Chair', observation: 'The chair is plain.', bounds: [.2,.5,.1,.2], prompt: 'What is visible?', choices: [
      { id: 'chair.plain', label: 'Plain.', correct: true }, { id: 'chair.ornate', label: 'Ornate.', correct: false }
    ], correctFeedback: 'Correct.', retryFeedback: 'Try again.' }
  ]
})`;

async function mount(page, state = null) {
  return page.evaluate(async ({ configSource, state }) => {
    const { mountInvestigationRoom } = await import('/src/view/investigation-room.js');
    window.room = mountInvestigationRoom(document.querySelector('#root'), { ...JSON.parse(configSource), initialState: state });
    return window.room.getState();
  }, { configSource: JSON.stringify(eval(config)), state });
}

test('new exploration returns an empty versioned state; stable IDs survive re-open and re-render', async () => {
  const { context, page } = await pageWithModule();
  try {
    assert.deepEqual(await mount(page), { version: 1, exploredIds: [], responses: [] });
    await page.locator('[data-hotspot="safe"]').click();
    await page.getByRole('button', { name: 'It is closed.' }).click();
    const beforeReopen = await page.evaluate(() => window.room.getState());
    assert.deepEqual(beforeReopen.responses, [{ interactionId: 'safe::main', choiceId: 'safe.closed' }]);
    await page.getByRole('button', { name: 'Back to the room' }).click();
    await page.locator('[data-hotspot="safe"]').click();
    assert.equal(await page.locator('[data-choice-id="safe.closed"]').getAttribute('aria-pressed'), 'true');
    const restored = await mount(page, beforeReopen);
    assert.deepEqual(restored, beforeReopen);
    await page.locator('[data-hotspot="safe"]').click();
    assert.equal(await page.locator('[data-choice-id="safe.closed"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.investigation-room__feedback:visible').innerText(), 'Correct.');
  } finally { await context.close(); }
});

test('partial and complete state restores explored objects, answered steps, and secondary gating without firing interaction handlers', async () => {
  const { context, page } = await pageWithModule();
  try {
    const partial = { version: 1, exploredIds: ['safe'], responses: [{ interactionId: 'safe::main', choiceId: 'safe.closed' }] };
    await mount(page, partial);
    assert.match(await page.locator('.investigation-room__status').innerText(), /1 of 3 objects examined\. 1 question answered\./);
    assert.match(await page.locator('[data-hotspot="safe"]').getAttribute('aria-label'), /examined, question answered/);
    await page.locator('[data-hotspot="safe"]').click();
    assert.equal(await page.locator('[data-choice-id="safe.closed"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.getByRole('button', { name: 'Inspect saucer' }).count(), 1);
    await page.getByRole('button', { name: 'Inspect saucer' }).click();
    assert.equal(await page.locator('[data-progress-state="saucer"]').innerText(), 'ExaminedQuestion not answered');
    await page.locator('[data-choice-id="saucer.milk"]').click();
    await page.locator('[data-hotspot="chair"]').click();
    await page.locator('[data-choice-id="chair.plain"]').click();
    const complete = await page.evaluate(() => window.room.getState());
    await mount(page, complete);
    assert.deepEqual(await page.evaluate(() => window.room.getState()), complete);
    assert.match(await page.locator('.investigation-room__status').innerText(), /3 of 3 objects examined\. 3 questions answered\./);
    await page.locator('[data-hotspot="safe"]').click();
    await page.getByRole('button', { name: 'Inspect saucer' }).click();
    assert.equal(await page.locator('[data-choice-id="saucer.milk"]').getAttribute('aria-pressed'), 'true');
  } finally { await context.close(); }
});

test('invalid and incomplete restore input is safely filtered and does not create evidence events', async () => {
  const { context, page } = await pageWithModule();
  try {
    const invalid = {
      version: 1,
      exploredIds: ['safe', 'unknown-hotspot', 'saucer', 7],
      responses: [
        { interactionId: 'safe::main', choiceId: 'safe.open' },
        { interactionId: 'chair::main', choiceId: 'not-a-choice' },
        { interactionId: 'missing::main', choiceId: 'anything' },
        null
      ]
    };
    await mount(page, invalid);
    assert.deepEqual(await page.evaluate(() => window.room.getState()), {
      version: 1,
      exploredIds: ['safe', 'saucer'],
      responses: [{ interactionId: 'safe::main', choiceId: 'safe.open' }]
    });
    await mount(page, { version: 99, exploredIds: ['safe'], responses: [{ interactionId: 'safe::main', choiceId: 'safe.closed' }] });
    assert.deepEqual(await page.evaluate(() => window.room.getState()), { version: 1, exploredIds: [], responses: [] });
    assert.equal(await page.locator('[data-evidence-id], [data-evidence-event]').count(), 0);
  } finally { await context.close(); }
});
