const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const fixtures = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/m14-2/save-v3-stage1.json'), 'utf8'));

async function sources() {
  const [{ migrateSave }, { chapterThree }] = await Promise.all([
    import('../src/engine/state.js'),
    import('../src/content/ch03.js')
  ]);
  return { migrateSave, chapterThree };
}

test('M14.2 stage 1 fixtures cover empty, existing I/II, completed II, malformed, and preview-only v3 states', () => {
  assert.deepEqual(Object.keys(fixtures), [
    'emptyV3', 'existingChapterIAndII', 'completedChapterII', 'partialMalformedV3',
    'developerPreviewOnly', 'proposedChapterIIIResumeContract'
  ]);
  for (const value of Object.values(fixtures)) {
    assert.equal(value.format, 'baker-street-save');
    assert.equal(value.version, 3);
    assert.equal(value.caseId, 'case.speckled-band');
  }
});

test('existing Chapter I/II v3 fixture loads through the current migrator without losing either history', async () => {
  const { migrateSave } = await sources();
  const loaded = migrateSave(fixtures.existingChapterIAndII);
  assert.equal(loaded.chapterId, 'ch02');
  assert.equal(loaded.teacher, true);
  assert.equal(loaded.chapters.ch01.sceneId, 'ch01.closing');
  assert.deepEqual(loaded.chapters.ch01.clues, fixtures.existingChapterIAndII.chapters.ch01.clues);
  assert.equal(loaded.chapters.ch02.sceneId, 'ch02.s01.hidden-bruises');
  assert.equal(loaded.chapters.ch02.completed, false);
});

test('empty and partial malformed v3 fixtures use the current safe Chapter I fallback', async () => {
  const { migrateSave } = await sources();
  for (const fixture of [fixtures.emptyV3, fixtures.partialMalformedV3]) {
    const loaded = migrateSave(fixture);
    assert.equal(loaded.chapterId, 'ch01');
    assert.equal(loaded.sceneId, 'ch01.entry');
    assert.deepEqual(loaded.clues, []);
  }
});

test('completed Chapter II fixture is recognized as completed by the current v3 reader', async () => {
  const { migrateSave } = await sources();
  const loaded = migrateSave(fixtures.completedChapterII);
  assert.equal(loaded.chapterId, 'ch02');
  assert.equal(loaded.sceneId, 'ch02.s06.journey-begins');
  assert.equal(loaded.completed, true);
  assert.equal(loaded.choices['ch02.s06.next-question'], 'ch02.s06.choice.what-can-we-see');
  assert.deepEqual(loaded.clues, fixtures.completedChapterII.chapters.ch02.clues);
});

test('developer-preview records are not promoted into production chapter histories or evidence', async () => {
  const { migrateSave } = await sources();
  const loaded = migrateSave(fixtures.developerPreviewOnly);
  assert.equal(loaded.chapterId, 'ch02');
  assert.deepEqual(Object.keys(loaded.chapters), ['ch02']);
  assert.equal(loaded.chapters.ch03, undefined);
  assert.deepEqual(loaded.clues, fixtures.developerPreviewOnly.chapters.ch02.clues);
  assert.ok(fixtures.developerPreviewOnly.developerPreview.evidenceIds.every(id => !loaded.clues.includes(id)));
});

test('proposed Chapter III checkpoint fixture uses only current scene, activity, choice, and evidence contracts', async () => {
  const { chapterThree } = await sources();
  const proposal = fixtures.proposedChapterIIIResumeContract;
  const snapshot = proposal.chapters.ch03;
  assert.equal(proposal.activeChapterId, 'ch03');
  assert.equal(snapshot.sceneId, chapterThree.sceneIds[4]);
  assert.equal(snapshot.resume.sceneId, snapshot.sceneId);
  assert.equal(snapshot.resume.phaseIndex, 2);
  assert.ok(chapterThree.story.s05Opening.some(block => block.id === snapshot.resume.lastCompletedStoryBlockId));
  assert.equal(chapterThree.story.s05Opening.slice(11, 15).at(-1).id, snapshot.resume.lastCompletedStoryBlockId);
  assert.deepEqual(Object.keys(snapshot.activityState), [
    'ch03.activity.observe-report', 'ch03.activity.map-windows',
    'ch03.activity.rope-provenance', 'ch03.activity.record-objects'
  ]);
  for (const [activityId, activityState] of Object.entries(snapshot.activityState)) {
    const activity = chapterThree.activities[activityId];
    assert.ok(activity, `unknown activity ${activityId}`);
    assert.ok(['pending', 'accepted', 'skipped'].includes(activityState.status));
    if (activityState.choiceId) assert.ok(activity.choices.some(choice => choice.id === activityState.choiceId));
  }
  const responseId = snapshot.choices['ch03.s02.choice-group.helen-response'];
  assert.ok(chapterThree.dialogueChoiceGroups['ch03.s02.choice-group.helen-response'].choices.some(choice => choice.id === responseId));
  assert.deepEqual(Object.keys(chapterThree.activities), [
    'ch03.activity.observe-report', 'ch03.activity.map-windows', 'ch03.activity.rope-provenance',
    'ch03.activity.record-objects', 'ch03.activity.question-to-carry'
  ]);
  for (const activity of Object.values(chapterThree.activities)) {
    assert.ok(activity.choices.every(choice => choice.id && typeof choice.accepted === 'boolean'));
    assert.ok(activity.skipAllowed, `${activity.id} must define its skip outcome`);
  }
  const chapterThreeEvidenceIds = new Set(Object.keys(chapterThree.evidenceContracts));
  assert.ok(snapshot.clues.every(id => chapterThreeEvidenceIds.has(id)));
  assert.equal(new Set(snapshot.clues).size, snapshot.clues.length);
  assert.deepEqual(chapterThree.evidenceEvents.map(event => event.evidenceId), [...chapterThreeEvidenceIds]);
  const chapterPositions = new Map(chapterThree.sceneIds.map((id, index) => [id, index]));
  const checkpointBlockIndex = chapterThree.story.s05Opening.findIndex(block => block.id === snapshot.resume.lastCompletedStoryBlockId);
  assert.ok(snapshot.clues.every(id => {
    const event = chapterThree.evidenceEvents.find(item => item.evidenceId === id);
    if (!event) return false;
    const eventPosition = chapterPositions.get(chapterThree.evidenceContracts[id].sourceSceneId);
    if (eventPosition < chapterPositions.get(snapshot.sceneId)) return true;
    if (eventPosition > chapterPositions.get(snapshot.sceneId)) return false;
    const eventBlockIndex = chapterThree.story.s05Opening.findIndex(block => block.id === event.sourceBlockId);
    return eventBlockIndex >= 0 && eventBlockIndex <= checkpointBlockIndex;
  }));
  assert.equal(snapshot.completed, false);
});

test('valid Chapter III history is retained in v3 while public Chapter III remains inactive', async () => {
  const { migrateSave, chapterThree } = await sources();
  const loaded = migrateSave(fixtures.proposedChapterIIIResumeContract);
  assert.equal(loaded.chapterId, 'ch02');
  assert.equal(loaded.chapters.ch03.sceneId, chapterThree.sceneIds[4]);
  assert.equal(chapterThree.sceneIds.length, 6);
  assert.ok(fs.readFileSync(path.join(root, 'src/content/case.js'), 'utf8').includes("id: 'ch03', order: 3, title: 'The House of Secrets', status: 'linked'"));
  assert.ok(fs.readFileSync(path.join(root, 'src/content/scene-registry.js'), 'utf8').includes('chapterOne.scenes, ...chapterTwo.scenes'));
});
