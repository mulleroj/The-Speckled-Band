const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const fixtures = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/m14-2/save-v3-stage1.json'), 'utf8'));
const completedTwo = fixtures.completedChapterII.chapters.ch02;

async function engine() {
  return import('../src/engine/state.js');
}

function checkpoint(sceneId, phaseIndex, lastCompletedStoryBlockId, options = {}) {
  const chapterThreeScenes = [
    'ch03.s01.arrival-leatherhead', 'ch03.s02.old-manor', 'ch03.s03.three-windows',
    'ch03.s04.unusual-details', 'ch03.s05.roylott-room', 'ch03.s06.before-nightfall'
  ];
  const index = chapterThreeScenes.indexOf(sceneId);
  const activityIds = ['ch03.activity.observe-report', 'ch03.activity.map-windows', 'ch03.activity.rope-provenance', 'ch03.activity.record-objects'];
  const activityState = {};
  for (let i = 0; i < Math.min(index, activityIds.length); i++) activityState[activityIds[i]] = { status:'accepted', choiceId:[
    'ch03.s02.source.scaffold', 'ch03.s03.order.roylott-julia-helen', 'ch03.s04.rope.helen-belief', 'ch03.s05.objects.neutral'
  ][i] };
  if (index === 1) activityState[activityIds[0]] = options.pending ? { status:'pending' } : { status:'accepted', choiceId:'ch03.s02.source.scaffold' };
  if (index === 2) activityState[activityIds[1]] = options.pending ? { status:'pending' } : { status:'accepted', choiceId:'ch03.s03.order.roylott-julia-helen' };
  if (index === 3) activityState[activityIds[2]] = options.pending ? { status:'pending' } : { status:'accepted', choiceId:'ch03.s04.rope.helen-belief' };
  if (index === 4) activityState[activityIds[3]] = options.pending ? { status:'pending' } : { status:'accepted', choiceId:'ch03.s05.objects.neutral' };
  if (index === 5) activityState['ch03.activity.question-to-carry'] = options.pending
    ? { status:'pending' }
    : { status:'accepted', choiceId:'ch03.s06.question.signal' };
  const clues = [
    'bedroom-windows', 'room-order-report', 'julia-room-shutters', 'julia-room-bell-rope',
    'julia-room-ventilator', 'roylott-room-milk-saucer', 'roylott-room-looped-lash'
  ].slice(0, [0, 0, 3, 5, phaseIndex >= 1 ? 6 : 5, 7][index]);
  return {
    sceneId, approach:'', clues, interviews:[], answer:null, feedback:'',
    choices:index > 1 || (index === 1 && phaseIndex >= 1) ? { 'ch03.s02.choice-group.helen-response':'ch03.s02.choice.listen' } : {},
    activityState,
    resume:{ sceneId, phaseIndex, lastCompletedStoryBlockId, explorationState:options.explorationState || { version:1, exploredIds:[], responses:[] } },
    completed:options.completed === true
  };
}

const sceneCases = [
  ['ch03.s01.arrival-leatherhead', 0, 'ch03.s01.driver.path'],
  ['ch03.s02.old-manor', 0, 'ch03.s02.holmes.safety'],
  ['ch03.s02.old-manor', 1, 'ch03.s02.helen.repairs'],
  ['ch03.s03.three-windows', 0, 'ch03.s03.helen.map'],
  ['ch03.s03.three-windows', 1, 'ch03.s03.holmes.shutter-result'],
  ['ch03.s03.three-windows', 2, 'ch03.s03.narration.entry'],
  ['ch03.s04.unusual-details', 0, 'ch03.s04.helen.ventilator-date'],
  ['ch03.s04.unusual-details', 1, 'ch03.s04.narration.question'],
  ['ch03.s05.roylott-room', 0, 'ch03.s05.helen.cat-in-safe'],
  ['ch03.s05.roylott-room', 1, 'ch03.s05.helen.animals'],
  ['ch03.s05.roylott-room', 2, 'ch03.s05.narration.chair-limit'],
  ['ch03.s05.roylott-room', 3, 'ch03.s05.watson.lash-answer'],
  ['ch03.s06.before-nightfall', 0, 'ch03.s06.narration.crown']
];

test('chapter-local validator accepts exact reached checkpoints in all six scenes and their canonical phase anchors', async () => {
  const { validateChapterThreeCheckpoint } = await engine();
  for (const [sceneId, phase, block] of sceneCases) {
    const validated = validateChapterThreeCheckpoint(checkpoint(sceneId, phase, block, { pending:sceneId !== sceneCases[0][0] }));
    assert.equal(validated.sceneId, sceneId, sceneId);
    assert.equal(validated.resume.phaseIndex, phase, sceneId);
    assert.equal(validated.resume.lastCompletedStoryBlockId, block, sceneId);
  }
});

test('partial S03-S05 exploration restores stable responses, prunes phase-locked hotspots, and deduplicates source clues', async () => {
  const { validateChapterThreeCheckpoint } = await engine();
  const input = checkpoint('ch03.s05.roylott-room', 2, 'ch03.s05.narration.chair-limit', {
    pending:true,
    explorationState:{ version:1, exploredIds:['iron-safe','milk-saucer','wooden-chair','looped-lash','wooden-chair'], responses:[
      { interactionId:'iron-safe::main', choiceId:'ch03.s05.hotspot.iron-safe.helen-remembers-papers' },
      { interactionId:'iron-safe::secondary', choiceId:'ch03.s05.hotspot.milk-saucer.sight-and-report' },
      { interactionId:'wooden-chair::main', choiceId:'ch03.s05.hotspot.wooden-chair.result-unknown' },
      { interactionId:'looped-lash::main', choiceId:'ch03.s05.hotspot.looped-lash.visible-loop' },
      { interactionId:'unknown::main', choiceId:'anything' }
    ] }
  });
  input.clues.push('roylott-room-milk-saucer', 'roylott-room-milk-saucer', 'roylott-room-looped-lash');
  const restored = validateChapterThreeCheckpoint(input);
  assert.deepEqual(restored.clues.slice(-1), ['roylott-room-milk-saucer']);
  assert.deepEqual(restored.resume.explorationState.exploredIds, ['iron-safe','milk-saucer','wooden-chair']);
  assert.deepEqual(restored.resume.explorationState.responses.map(item => item.interactionId), ['iron-safe::main','iron-safe::secondary','wooden-chair::main']);
  assert.equal(restored.resume.explorationState.responses.length, 3);
});

test('invalid checkpoint, future clues, forged completion, and unsafe forward progress fail closed', async () => {
  const { validateChapterThreeCheckpoint } = await engine();
  assert.equal(validateChapterThreeCheckpoint({ sceneId:'ch03.s07.fake', resume:{} }), null);
  assert.equal(validateChapterThreeCheckpoint(checkpoint('ch03.s05.roylott-room', 2, 'ch03.s05.watson.lash-answer')), null);
  const future = checkpoint('ch03.s03.three-windows', 0, 'ch03.s03.helen.map');
  future.clues.push('roylott-room-looped-lash');
  assert.ok(!validateChapterThreeCheckpoint(future).clues.includes('roylott-room-looped-lash'));
  const forged = checkpoint('ch03.s06.before-nightfall', 0, 'ch03.s06.narration.crown', { completed:true, pending:true });
  assert.equal(validateChapterThreeCheckpoint(forged), null);
  const validCompletion = checkpoint('ch03.s06.before-nightfall', 0, 'ch03.s06.narration.crown', { completed:true });
  assert.equal(validateChapterThreeCheckpoint(validCompletion).completed, true);
  const noPrerequisite = checkpoint('ch03.s05.roylott-room', 2, 'ch03.s05.narration.chair-limit');
  delete noPrerequisite.activityState['ch03.activity.rope-provenance'];
  assert.equal(validateChapterThreeCheckpoint(noPrerequisite).sceneId, 'ch03.s04.unusual-details');
});

test('v3 migration preserves valid optional Chapter III checkpoint but never opens it as public active chapter', async () => {
  const { migrateSave, saveEnvelope, startChapter } = await engine();
  const loaded = migrateSave(fixtures.proposedChapterIIIResumeContract);
  assert.equal(loaded.chapterId, 'ch02');
  assert.equal(loaded.chapters.ch03.sceneId, 'ch03.s05.roylott-room');
  assert.equal(saveEnvelope(loaded).activeChapterId, 'ch02');
  assert.equal(saveEnvelope(loaded).chapters.ch03.sceneId, loaded.chapters.ch03.sceneId);
  assert.equal(startChapter('ch03', loaded.chapters), null);
  const oldSave = migrateSave(fixtures.existingChapterIAndII);
  assert.deepEqual(Object.keys(oldSave.chapters), ['ch01','ch02']);
});

test('checkpoint persistence is idempotent, requires completed II, and leaves I/II plus active public chapter intact', async () => {
  const { loadChapterThreeCheckpoint, persistChapterThreeCheckpoint, migrateSave, saveEnvelope, SAVE_KEY } = await engine();
  const storage = new Map([[SAVE_KEY, JSON.stringify(fixtures.completedChapterII)]]);
  const adapter = { getItem:key => storage.get(key) ?? null, setItem:(key,value) => storage.set(key,value) };
  const input = checkpoint('ch03.s03.three-windows', 1, 'ch03.s03.holmes.shutter-result', { pending:true });
  assert.equal(persistChapterThreeCheckpoint(adapter, input), true);
  const once = adapter.getItem(SAVE_KEY);
  assert.equal(persistChapterThreeCheckpoint(adapter, input), true);
  const twice = adapter.getItem(SAVE_KEY);
  assert.deepEqual(JSON.parse(twice), JSON.parse(once));
  assert.equal(loadChapterThreeCheckpoint(adapter).sceneId, input.sceneId);
  const envelope = JSON.parse(twice);
  assert.equal(envelope.activeChapterId, 'ch02');
  assert.deepEqual(envelope.chapters.ch02, fixtures.completedChapterII.chapters.ch02);
  assert.equal(migrateSave(envelope).chapterId, 'ch02');
  const lockedStorage = new Map([[SAVE_KEY, JSON.stringify(fixtures.existingChapterIAndII)]]);
  assert.equal(persistChapterThreeCheckpoint({ getItem:key=>lockedStorage.get(key), setItem:(key,value)=>lockedStorage.set(key,value) }, input), false);
  const corruptedStorage = { getItem:() => '{', setItem:() => { throw new Error('not reached'); } };
  assert.equal(loadChapterThreeCheckpoint(corruptedStorage), null);
  assert.equal(persistChapterThreeCheckpoint(corruptedStorage, input), false);
});

test('Chromium reload keeps the isolated checkpoint and never creates evidence or navigation state', async () => {
  const browser = await chromium.launch({ headless:true, ...(process.platform === 'win32' ? { channel:'chrome' } : {}) });
  const context = await browser.newContext();
  await context.route('http://save.test/**', route => {
    const file = path.resolve(root, `.${new URL(route.request().url()).pathname}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status:404 });
    return route.fulfill({ status:200, contentType:'text/javascript', body:fs.readFileSync(file) });
  });
  await context.route('http://save.test/', route => route.fulfill({ status:200, contentType:'text/html', body:'<main>isolated save test</main>' }));
  const page = await context.newPage();
  try {
    await page.goto('http://save.test/');
    const write = checkpoint('ch03.s04.unusual-details', 1, 'ch03.s04.narration.question', { pending:true });
    await page.evaluate(async ({ state, ch02 }) => {
      const engine = await import('/src/engine/state.js');
      localStorage.setItem(engine.SAVE_KEY, JSON.stringify({ format:'baker-street-save', version:3, caseId:'case.speckled-band', activeChapterId:'ch02', teacherMode:false, chapters:{ ch02 } }));
      window.saved = engine.persistChapterThreeCheckpoint(localStorage, state);
      window.beforeReload = JSON.parse(localStorage.getItem(engine.SAVE_KEY));
    }, { state:write, ch02:completedTwo });
    assert.equal(await page.evaluate(() => window.saved), true);
    await page.reload();
    const result = await page.evaluate(async () => {
      const engine = await import('/src/engine/state.js');
      const envelope = JSON.parse(localStorage.getItem(engine.SAVE_KEY));
      return { loaded:engine.loadChapterThreeCheckpoint(localStorage), migrated:engine.migrateSave(envelope), envelope };
    });
    assert.equal(result.loaded?.sceneId, write.sceneId);
    assert.equal(result.migrated.chapterId, 'ch02');
    assert.equal(result.envelope.activeChapterId, 'ch02');
    assert.ok(!Object.keys(result.envelope.chapters.ch03).includes('evidenceEvents'));
  } finally { await context.close(); await browser.close(); }
});
