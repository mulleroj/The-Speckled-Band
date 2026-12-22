const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const script = fs.readFileSync('docs/chapters/ch03/SCRIPT_DRAFT.md', 'utf8');
const evidencePlan = fs.readFileSync('docs/chapters/ch03/EVIDENCE_PLAN.md', 'utf8');
const visualPlan = fs.readFileSync('docs/chapters/ch03/VISUAL_PLAN.md', 'utf8');

async function modules() {
  const [chapter, manifest, registry, evidence, one, two] = await Promise.all([
    import('../src/content/ch03.js'),
    import('../src/content/case.js'),
    import('../src/content/scene-registry.js'),
    import('../src/content/evidence.js'),
    import('../src/content/ch01.js'),
    import('../src/content/ch02.js')
  ]);
  return { ...chapter, fs, ...manifest, ...registry, ...evidence, ...one, ...two };
}

const expectedSceneIds = [
  'ch03.s01.arrival-leatherhead', 'ch03.s02.old-manor', 'ch03.s03.three-windows',
  'ch03.s04.unusual-details', 'ch03.s05.roylott-room', 'ch03.s06.before-nightfall'
];
const expectedActivityIds = [
  'ch03.activity.observe-report', 'ch03.activity.map-windows', 'ch03.activity.rope-provenance',
  'ch03.activity.record-objects', 'ch03.activity.question-to-carry'
];
const expectedEvidence = {
  'bedroom-windows': 'ch03.s03.event.windows',
  'room-order-report': 'ch03.s03.event.room-order',
  'julia-room-shutters': 'ch03.s03.event.shutter-test',
  'julia-room-bell-rope': 'ch03.s04.event.rope-test',
  'julia-room-ventilator': 'ch03.s04.event.identify-opening',
  'roylott-room-milk-saucer': 'ch03.s05.event.milk',
  'roylott-room-looped-lash': 'ch03.s05.event.lash'
};

function rowTextsById(source) {
  const rows = new Map();
  for (const line of source.split(/\r?\n/)) {
    const cells = line.trim().split('|').slice(1, -1).map(cell => cell.trim());
    if (!cells[0]?.startsWith('ch03.') || cells.length < 3) continue;
    rows.set(cells[0], cells.slice(1));
  }
  return rows;
}

function allContractCopy(chapter) {
  const result = [];
  for (const blocks of Object.values(chapter.story)) for (const item of blocks) result.push([item.id, item.text]);
  for (const [id, text] of Object.entries(chapter.teacherVocabulary)) result.push([id, text]);
  for (const [id, item] of Object.entries(chapter.optionalInteractions)) result.push([id, item.label]);
  for (const [id, group] of Object.entries(chapter.dialogueChoiceGroups)) {
    assert.ok(script.includes(id), `missing locked choice group ${id}`);
    for (const choice of group.choices) result.push([choice.id, choice.text], [choice.id, choice.reply]);
  }
  for (const [id, activity] of Object.entries(chapter.activities)) {
    result.push([activity.promptId, activity.prompt]);
    for (const choice of activity.choices) result.push([choice.id, choice.text], [choice.id, choice.feedback || choice.reply]);
  }
  return result;
}

test('Chapter III exports exactly six ordered scene contracts without registering them in the app', async () => {
  const { chapterThree, chapterThreeSceneIds, caseManifest, sceneRegistry } = await modules();
  assert.deepEqual(chapterThreeSceneIds, expectedSceneIds);
  assert.deepEqual(chapterThree.sceneIds, expectedSceneIds);
  assert.deepEqual(Object.keys(chapterThree.scenes), expectedSceneIds);
  assert.equal(new Set(expectedSceneIds).size, 6);
  assert.deepEqual(expectedSceneIds.map(id => chapterThree.scenes[id].next), [...expectedSceneIds.slice(1), null]);
  assert.equal(chapterThree.entrySceneId, expectedSceneIds[0]);
  assert.equal(chapterThree.scenes[expectedSceneIds.at(-1)].completeChapter, true);
  assert.equal(caseManifest.chapters.find(item => item.id === 'ch03').status, 'linked');
  assert.deepEqual(caseManifest.chapters.find(item => item.id === 'ch03').sceneIds, []);
  assert.ok(expectedSceneIds.every(id => !sceneRegistry[id] && !caseManifest.sceneIds.includes(id)));
});

test('Chapter III defines only the five locked narrative activities and their response/skip rules', async () => {
  const { chapterThree } = await modules();
  assert.deepEqual(Object.keys(chapterThree.activities), expectedActivityIds);
  assert.deepEqual(Object.values(chapterThree.activities).map(item => item.id), expectedActivityIds);
  assert.deepEqual(Object.values(chapterThree.activities).map(item => item.sceneId), expectedSceneIds.slice(1));
  assert.equal(chapterThree.activities['ch03.activity.observe-report'].choices.filter(item => item.accepted).length, 2);
  assert.equal(chapterThree.activities['ch03.activity.map-windows'].choices.filter(item => item.accepted).length, 1);
  assert.equal(chapterThree.activities['ch03.activity.rope-provenance'].choices.filter(item => item.accepted).length, 1);
  assert.equal(chapterThree.activities['ch03.activity.record-objects'].choices.filter(item => item.accepted).length, 1);
  assert.ok(chapterThree.activities['ch03.activity.question-to-carry'].choices.every(item => item.accepted));
  assert.ok(Object.values(chapterThree.activities).every(item => item.skipAllowed));
  assert.equal(chapterThree.dialogueChoiceGroups['ch03.s02.choice-group.helen-response'].choices.length, 2);
  assert.equal(chapterThree.optionalInteractions['ch03.s01.action.look-across-fields'].kind, 'optional-look');
  assert.equal(chapterThree.optionalInteractions['ch03.s01.action.look-across-fields'].grantsEvidence, false);
});

test('all player-facing Chapter III copy and stable choice IDs match the locked script exactly', async () => {
  const { chapterThree } = await modules();
  for (const [id, text] of allContractCopy(chapterThree)) {
    assert.ok(script.includes(id), `ID ${id} is absent from SCRIPT_DRAFT.md`);
    assert.ok(script.includes(text), `locked text differs for ${id}: ${text}`);
  }
  const tableRows = rowTextsById(script);
  for (const [id, activity] of Object.entries(chapterThree.activities)) {
    assert.ok(script.includes(id), `missing locked activity ${id}`);
    assert.ok(script.includes(activity.promptId), `missing prompt ID ${activity.promptId}`);
    for (const choice of activity.choices) {
      const lockedCells = tableRows.get(choice.id);
      assert.ok(lockedCells, `missing locked choice row ${choice.id}`);
      assert.ok(lockedCells.includes(choice.text), `choice copy differs for ${choice.id}`);
      const feedbackCopy = choice.feedback || choice.reply;
      const lockedFeedback = choice.resultLabel ? `${feedbackCopy} ${choice.resultLabel}` : feedbackCopy;
      assert.ok(lockedCells.includes(lockedFeedback), `feedback/reply differs for ${choice.id}`);
    }
  }
});

test('the seven evidence records and grant events match the approved evidence plan', async () => {
  const { chapterThree, evidenceRegistry } = await modules();
  assert.deepEqual(Object.keys(chapterThree.evidenceContracts), Object.keys(expectedEvidence));
  assert.deepEqual(chapterThree.evidenceGrants, expectedEvidence);
  assert.equal(chapterThree.evidenceEvents.length, 7);
  const rows = evidencePlan.split(/\r?\n/).filter(line => /^\| [a-z][a-z-]+ \|/.test(line));
  assert.equal(rows.length, 7);
  for (const row of rows) {
    const [, id, , copy, eventCell] = row.split('|').map(value => value.trim());
    const evidence = chapterThree.evidenceContracts[id];
    const event = chapterThree.evidenceEvents.find(item => item.evidenceId === id);
    assert.ok(evidence, `missing evidence contract ${id}`);
    assert.equal(evidence.description, copy.replace(/^“|”$/g, ''));
    assert.equal(evidence.revealWhen, expectedEvidence[id]);
    assert.equal(event.id, expectedEvidence[id]);
    assert.ok(eventCell.includes(expectedEvidence[id]));
    assert.equal(event.trigger, 'after-story-event');
    assert.ok(event.sourceBlockId.startsWith('ch03.'));
    assert.ok(!Object.hasOwn(event, 'hotspotId'));
    assert.ok(!Object.hasOwn(event, 'choiceId'));
    assert.equal(evidenceRegistry[id]?.description, evidence.description, 'production registry preserves neutral copy');
    assert.equal(evidenceRegistry[id]?.revealWhen, event.id, 'production registry binds the locked source event');
  }
  assert.deepEqual(chapterThree.evidenceContracts['room-order-report'].sourceClassifications, ['helen-testimony']);
  assert.deepEqual(chapterThree.evidenceContracts['julia-room-shutters'].sourceClassifications, ['holmes-test']);
  assert.deepEqual(chapterThree.evidenceContracts['julia-room-bell-rope'].sourceClassifications, ['watson-observation', 'holmes-test']);
  assert.deepEqual(chapterThree.evidenceContracts['julia-room-ventilator'].sourceClassifications, ['watson-observation', 'holmes-identification']);
});

test('the six narrative illustrations and three investigation masters match their locks and exist', async () => {
  const { chapterThree, fs } = await modules();
  const expectedArt = [
    'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png',
    'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s02.old-manor__v01__approved.png',
    'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s03.three-windows__v01__approved.png',
    'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s04.unusual-details__v01__approved.png',
    'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s05.roylott-room__v01__approved.png',
    'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s06.before-nightfall__v01__approved.png'
  ];
  assert.deepEqual(chapterThree.sceneArt.map(item => item.source), expectedArt);
  assert.deepEqual(chapterThree.sceneArt.map(item => item.sceneId), expectedSceneIds);
  for (const item of chapterThree.sceneArt) {
    assert.equal(item.role, 'narrative-scene');
    assert.ok(fs.existsSync(item.source), `missing approved narrative image ${item.source}`);
    assert.ok(fs.readFileSync(item.lock, 'utf8').includes(item.source), `asset path is not recorded in ${item.lock}`);
  }
  const expectedLocations = {
    [expectedSceneIds[2]]: ['M10.2 Three Windows', 'assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png', 'docs/M10_2_THREE_WINDOWS_UX_PROTOTYPE_LOCK.md'],
    [expectedSceneIds[3]]: ["M10.1 Julia's Bedroom", 'assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png', 'docs/M10_1_JULIAS_BEDROOM_UX_PROTOTYPE_LOCK.md'],
    [expectedSceneIds[4]]: ["M10.3 Roylott's Room", 'assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png', 'docs/M10_3_ROYLOTTS_ROOM_UX_PROTOTYPE_LOCK.md']
  };
  assert.deepEqual(Object.keys(chapterThree.investigationLocations), Object.keys(expectedLocations));
  for (const [sceneId, [prototype, source, lock]] of Object.entries(expectedLocations)) {
    const item = chapterThree.investigationLocations[sceneId];
    assert.deepEqual([item.prototype, item.source, item.lock], [prototype, source, lock]);
    assert.equal(item.type, 'investigation-environment-master');
    assert.ok(fs.existsSync(source), `missing investigation master ${source}`);
    assert.ok(fs.readFileSync(lock, 'utf8').includes(source), `master path is not recorded in ${lock}`);
  }
  assert.ok(chapterThree.sceneArt.every(item => !Object.values(chapterThree.investigationLocations).some(location => location.source === item.source)));
  assert.match(visualPlan, /no approved Leatherhead\/Surrey master/i);
});

test('Chapter III uses the linked route and keeps its separate state contracts', async () => {
  const { chapterThree, caseManifest, sceneRegistry, evidenceRegistry, chapterOne, chapterTwo } = await modules();
  const registrySource = fs.readFileSync('src/content/scene-registry.js', 'utf8');
  const engineSource = fs.readFileSync('src/engine/state.js', 'utf8');
  const mainSource = fs.readFileSync('src/main.js', 'utf8');
  assert.doesNotMatch(registrySource, /ch03/);
  assert.match(engineSource, /persistChapterThreeCheckpoint/);
  assert.match(engineSource, /validateChapterThreeCheckpoint/);
  assert.doesNotMatch(engineSource, /evidenceRegistry\s*\[[^\]]*ch03/);
  const dispatcherSource = fs.readFileSync('src/engine/ch03-evidence.js', 'utf8');
  const previewSource = fs.readFileSync('src/view/ch03-view.js', 'utf8');
  assert.match(dispatcherSource, /acquireEvidence/);
  assert.doesNotMatch(previewSource, /ch03-evidence|dispatchChapterThreeEvidence/);
  assert.match(mainSource, /devProduction/);
  assert.match(mainSource, /\['localhost','127\.0\.0\.1','\[::1\]'\]/);
  assert.match(mainSource, /stored\.chapters\?\.ch02\?\.completed === true/);
  assert.deepEqual(Object.keys(chapterOne.scenes), ['ch01.entry', 'ch01.awakening', 'ch01.observations', 'ch01.deduction', 'ch01.testimony', 'ch01.closing']);
  assert.deepEqual(chapterTwo.sceneIds, ['ch02.s01.hidden-bruises', 'ch02.s02.difficult-puzzle', 'ch02.s03.unwelcome-visitor', 'ch02.s04.bent-poker', 'ch02.s05.price-of-marriage', 'ch02.s06.journey-begins']);
  assert.equal(caseManifest.chapters.find(item => item.id === 'ch03').status, 'linked');
  assert.ok(Object.keys(sceneRegistry).every(id => !id.startsWith('ch03.')));
  assert.deepEqual(Object.keys(evidenceRegistry).filter(id => evidenceRegistry[id].chapterId === 'ch03'), Object.keys(expectedEvidence));
  assert.deepEqual(Object.keys(chapterThree.evidenceContracts), Object.keys(expectedEvidence));
  assert.doesNotMatch(fs.readFileSync('src/content/ch03.js', 'utf8'), /acquireEvidence|persistGame|localStorage/);
  assert.equal(fs.readFileSync('src/engine/state.js', 'utf8').includes("version:3"), true);
});

test('the public state API cannot start Chapter III or change isolated progress', async () => {
  const { freshState, startChapter } = await import('../src/engine/state.js');
  const isolatedState = freshState();
  const beforeAttempt = structuredClone(isolatedState);

  const started = startChapter('ch03', isolatedState.chapters);

  assert.equal(started, null, 'linked Chapter III must not return an active game state');
  assert.deepEqual(isolatedState, beforeAttempt, 'a rejected start must leave the isolated state untouched');
  assert.equal(isolatedState.chapterId, 'ch01');
  assert.equal(isolatedState.sceneId, 'ch01.entry', 'the active scene must not move to Chapter III S01');
  assert.deepEqual(isolatedState.clues, [], 'the rejected attempt must not produce evidence');
});
