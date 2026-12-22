const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const approved = {
  'bedroom-windows':['The Lawn-Facing Windows','Observation'],
  'room-order-report':["Helen's Room Order",'Testimony'],
  'julia-room-shutters':['The Shutter Test',"Holmes's Test"],
  'julia-room-bell-rope':['The Bell Rope','Observation & Test'],
  'julia-room-ventilator':['The Small Ventilator','Observation & Identification'],
  'roylott-room-milk-saucer':['The Saucer of Milk','Observation'],
  'roylott-room-looped-lash':['The Looped Lash','Observation']
};

test('approved names and player labels map to the unchanged seven evidence contracts', async () => {
  const [{ evidenceRegistry }, { chapterThree }] = await Promise.all([
    import('../src/content/evidence.js'), import('../src/content/ch03.js')
  ]);
  const ids = Object.keys(approved);
  assert.deepEqual(Object.keys(evidenceRegistry).filter(id => evidenceRegistry[id].chapterId === 'ch03'), ids);
  assert.deepEqual(Object.keys(chapterThree.evidenceContracts), ids);
  for (const id of ids) {
    const record = evidenceRegistry[id];
    const contract = chapterThree.evidenceContracts[id];
    assert.deepEqual([record.title,record.playerLabel], approved[id]);
    assert.equal(record.chapterId, 'ch03');
    assert.equal(record.sourceSceneId, contract.sourceSceneId);
    assert.equal(record.description, contract.description);
    assert.equal(record.revealWhen, contract.revealWhen);
    assert.deepEqual(record.sourceClassifications, contract.sourceClassifications);
    assert.equal(record.restrictions, contract.restrictions);
    const event = chapterThree.evidenceEvents.find(item => item.evidenceId === id);
    assert.equal(event?.id, record.revealWhen);
    assert.equal(event?.trigger,'after-story-event');
  }
});

test('production event dispatcher grants only the matching after-story-event once', async () => {
  const { dispatchChapterThreeEvidence } = await import('../src/engine/ch03-evidence.js');
  const empty = { chapterId:'ch03', sceneId:'ch03.s03.three-windows', clues:[] };
  assert.strictEqual(dispatchChapterThreeEvidence(empty,'ch03.s03.hotspot.window'), empty);
  assert.strictEqual(dispatchChapterThreeEvidence(empty,'ch03.s04.event.rope-test'), empty);
  const first = dispatchChapterThreeEvidence(empty,'ch03.s03.event.windows');
  assert.deepEqual(first.clues,['bedroom-windows']);
  assert.strictEqual(dispatchChapterThreeEvidence(first,'ch03.s03.event.windows'), first);
  assert.strictEqual(dispatchChapterThreeEvidence({ ...empty, sceneId:'ch03.s04.unusual-details' },'ch03.s03.event.windows').clues.length,0);
});

test('Chromium Evidence Board shows approved Chapter III labels and preserves prior chapter history', async () => {
  const browser = await chromium.launch({ headless:true, ...(process.platform === 'win32' ? { channel:'chrome' } : {}) });
  const context = await browser.newContext();
  await context.route('http://evidence.test/**', route => {
    const pathname = new URL(route.request().url()).pathname;
    if (pathname === '/') return route.fulfill({ status:200, contentType:'text/html', body:'<main id="board"></main>' });
    const file = path.resolve(root, `.${pathname}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status:404 });
    return route.fulfill({ status:200, contentType:'text/javascript', body:fs.readFileSync(file) });
  });
  try {
    const page = await context.newPage();
    await page.goto('http://evidence.test/');
    const state = {
      chapterId:'ch03', sceneId:'ch03.s05.roylott-room', clues:Object.keys(approved), choices:{}, activityState:{},
      chapters:{
        ch01:{sceneId:'ch01.closing',clues:['ticket','mud','fear','family','sister','whistle','lastwords']},
        ch02:{sceneId:'ch02.s06.journey-begins',clues:['helen-wrist-marks','roylott-threat','bent-poker','marriage-income']}
      }
    };
    await page.evaluate(async state => {
      const board = await import('/src/view/evidence-board.js');
      board.renderEvidenceBoard(document.querySelector('#board'), state);
    }, state);
    const result = await page.locator('.board-evidence').evaluateAll(cards => cards.map(card => ({
      id:card.dataset.evidenceId, label:card.querySelector('.evidence-type')?.textContent, origin:card.querySelector('.board-origin')?.textContent
    })));
    assert.equal(result.length, 18);
    for (const [id, [,label]] of Object.entries(approved)) {
      const card = result.find(item => item.id === id);
      assert.equal(card?.label,label,id);
      assert.match(card?.origin || '',/Chapter III/);
    }
    assert.ok(result.some(item => item.id === 'ticket' && /Chapter I/.test(item.origin)));
    assert.ok(result.some(item => item.id === 'marriage-income' && /Chapter II/.test(item.origin)));
  } finally { await context.close(); await browser.close(); }
});
