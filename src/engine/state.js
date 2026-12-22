import { normalizeFieldDraft } from '../content/ch03-field-notes.js';
import { caseManifest } from '../content/case.js';
import { evidenceRegistry, deduction } from '../content/evidence.js';
import { chapterOne } from '../content/ch01.js';
import { chapterTwo } from '../content/ch02.js';
import { chapterThree } from '../content/ch03.js';
import { sceneRegistry } from '../content/scene-registry.js';

export const M01_STORAGE_KEY = 'sherlock-speckled-band-ch01-v1';
export const SAVE_KEY = 'baker-street-save:v2:case.speckled-band';
const interviewIds = ['family', 'sister', 'whistle'];
const unique = values => [...new Set(values)];
const sceneIdsByChapter = { ch01: chapterOne.sceneIds, ch02: chapterTwo.sceneIds };
const legacyScene = caseManifest.chapters[0].sceneIds;
export const EVIDENCE_CONNECTION_ACTIVITY_ID = 'ch01.activity.connect-evidence';
export const EVIDENCE_CONNECTION_ID = 'ch01.connection.ticket-mud';
const connectionRelationships = new Set(['supports', 'raises-question', 'does-not-prove']);
const connectionClassifications = new Set(['working-hypothesis', 'question-to-verify']);
const connectionEvidenceIds = ['ticket', 'mud'];
const chapterOneSceneIds = caseManifest.chapters.find(chapter => chapter.id === 'ch01').sceneIds;
const CH03_RESPONSE_GROUP = 'ch03.s02.choice-group.helen-response';
const CH03_ACTIVITY_IDS = [
  'ch03.activity.observe-report', 'ch03.activity.map-windows', 'ch03.activity.rope-provenance',
  'ch03.activity.record-objects', 'ch03.activity.question-to-carry'
];
const CH03_EXPLORATION = Object.freeze({
  'ch03.s03.three-windows': {
    'facade-window-left::main': ['ch03.s03.hotspot.left-window.glass-visible', 'ch03.s03.hotspot.left-window.shutters-cover-it'],
    'facade-window-middle::main': ['ch03.s03.hotspot.middle-window.shutters-visible', 'ch03.s03.hotspot.middle-window.glass-visible'],
    'facade-window-middle::secondary': ['ch03.s03.hotspot.middle-window.slats-visible', 'ch03.s03.hotspot.middle-window.clear-glass'],
    'facade-window-right::main': ['ch03.s03.hotspot.right-window.glass-visible', 'ch03.s03.hotspot.right-window.shutters-cover-it']
  },
  'ch03.s04.unusual-details': {
    'bell-rope::main': ['ch03.s04.hotspot.bell-rope.visible', 'ch03.s04.hotspot.bell-rope.purpose-known'],
    'small-opening::main': ['ch03.s04.hotspot.small-opening.purpose-unknown', 'ch03.s04.hotspot.small-opening.position']
  },
  'ch03.s05.roylott-room': {
    'iron-safe::main': ['ch03.s05.hotspot.iron-safe.helen-remembers-papers', 'ch03.s05.hotspot.iron-safe.watson-sees-papers'],
    'iron-safe::secondary': ['ch03.s05.hotspot.milk-saucer.sight-and-report', 'ch03.s05.hotspot.milk-saucer.sees-animal-drink'],
    'wooden-chair::main': ['ch03.s05.hotspot.wooden-chair.result-unknown', 'ch03.s05.hotspot.wooden-chair.result-disclosed'],
    'looped-lash::main': ['ch03.s05.hotspot.looped-lash.visible-loop', 'ch03.s05.hotspot.looped-lash.purpose-known']
  }
});
const CH03_HOTSPOT_PROGRESS = Object.freeze({
  'ch03.s03.three-windows': { ids: ['facade-window-left', 'facade-window-middle', 'facade-window-right'], phases: [0, 1, 2] },
  'ch03.s04.unusual-details': { ids: ['bell-rope', 'small-opening'], phases: [0, 1] },
  'ch03.s05.roylott-room': { ids: ['iron-safe', 'milk-saucer', 'wooden-chair', 'looped-lash'], phases: [
    ['iron-safe'], ['iron-safe', 'milk-saucer'], ['iron-safe', 'milk-saucer', 'wooden-chair'],
    ['iron-safe', 'milk-saucer', 'wooden-chair', 'looped-lash']
  ] }
});
const CH03_STORY_BLOCKS = Object.freeze({
  'ch03.s01.arrival-leatherhead': [...chapterThree.story.s01Opening, ...chapterThree.story.s01Arrival].map(block => block.id),
  'ch03.s02.old-manor': [...chapterThree.story.s02Opening, ...chapterThree.story.s02Exterior].map(block => block.id),
  'ch03.s03.three-windows': [...chapterThree.story.s03Opening, ...chapterThree.story.s03Corridor].map(block => block.id),
  'ch03.s04.unusual-details': [...chapterThree.story.s04Opening, ...chapterThree.story.s04Inspection].map(block => block.id),
  'ch03.s05.roylott-room': [...chapterThree.story.s05Opening, ...chapterThree.story.s05Exit].map(block => block.id),
  'ch03.s06.before-nightfall': [...chapterThree.story.s06Opening].map(block => block.id)
});
const CH03_PHASE_CHECKPOINTS = Object.freeze({
  'ch03.s01.arrival-leatherhead': ['ch03.s01.driver.path'],
  'ch03.s02.old-manor': ['ch03.s02.holmes.safety', 'ch03.s02.helen.repairs'],
  'ch03.s03.three-windows': ['ch03.s03.helen.map', 'ch03.s03.holmes.shutter-result', 'ch03.s03.narration.entry'],
  'ch03.s04.unusual-details': ['ch03.s04.helen.ventilator-date', 'ch03.s04.narration.question'],
  'ch03.s05.roylott-room': ['ch03.s05.helen.cat-in-safe', 'ch03.s05.helen.animals', 'ch03.s05.narration.chair-limit', 'ch03.s05.watson.lash-answer'],
  'ch03.s06.before-nightfall': ['ch03.s06.narration.crown']
});

function normalizeActivityState(activityState, chapterId, sceneId, clues) {
  if (chapterId !== 'ch01' || !activityState || typeof activityState !== 'object' || Array.isArray(activityState)) return undefined;
  const activity = activityState[EVIDENCE_CONNECTION_ACTIVITY_ID];
  if (!activity || typeof activity !== 'object' || Array.isArray(activity) || !Array.isArray(activity.links)) return undefined;
  const matchingLinks = activity.links.filter(link => link?.id === EVIDENCE_CONNECTION_ID);
  if (matchingLinks.length !== 1) return undefined;
  const [link] = matchingLinks;
  const reached = chapterOneSceneIds.indexOf(sceneId);
  if (reached < chapterOneSceneIds.indexOf('ch01.deduction') || !Array.isArray(clues)
    || !connectionEvidenceIds.every(id => clues.includes(id))
    || !Array.isArray(link.evidenceIds) || link.evidenceIds.length !== 2
    || !connectionEvidenceIds.every((id, index) => link.evidenceIds[index] === id)
    || !(link.status === 'question-to-verify' || (connectionRelationships.has(link.relationship) && connectionClassifications.has(link.classification)))) return undefined;
  return {
    [EVIDENCE_CONNECTION_ACTIVITY_ID]: {
      links: [{ id:EVIDENCE_CONNECTION_ID, evidenceIds:[...connectionEvidenceIds], status:'question-to-verify' }]
    }
  };
}

const snapshot = state => ({
  sceneId:state.sceneId, approach:state.approach, clues:[...state.clues], interviews:[...state.interviews],
  answer:state.answer, feedback:state.feedback, choices:{...state.choices}, completed:state.completed === true,
  ...(normalizeActivityState(state.activityState, state.chapterId, state.sceneId, state.clues)
    ? { activityState:normalizeActivityState(state.activityState, state.chapterId, state.sceneId, state.clues) } : {})
});
export const freshState = () => ({ chapterId:'ch01', sceneId:'ch01.entry', teacher:false, approach:'', clues:[], facts:[], interviews:[], answer:null, feedback:'', choices:{}, activityState:{}, completed:false, chapters:{} });
const chapterFor = id => caseManifest.chapters.find(item => item.id === id);
const seedsAreSafe = chapter => chapter.seedEvidenceIds.every(id => evidenceRegistry[id] && chapterFor(evidenceRegistry[id].chapterId)?.order < chapter.order);

export function startChapter(chapterId, histories = {}) {
  const chapter = chapterFor(chapterId);
  if (!chapter || chapter.status !== 'ready' || !chapter.entrySceneId || !chapter.sceneIds?.length || !chapter.sceneIds.includes(chapter.entrySceneId) || chapter.sceneIds.some(id => !sceneRegistry[id]) || !seedsAreSafe(chapter)) return null;
  const saved = histories?.[chapterId];
  if (saved) return validateState({ ...freshState(), ...saved, chapters:histories, chapterId, teacher:histories.teacher });
  return { ...freshState(), chapters:histories, chapterId, sceneId:chapter.entrySceneId, clues:[...chapter.seedEvidenceIds], facts:[...chapter.entryFacts] };
}

export function canAcquireEvidence(state, clueId, revealTrigger) {
  const clue = evidenceRegistry[clueId];
  return Boolean(clue && state.chapterId === clue.chapterId && state.sceneId === clue.sourceSceneId && revealTrigger === clue.revealWhen);
}
export function acquireEvidence(state, clueId, revealTrigger) {
  if (!canAcquireEvidence(state, clueId, revealTrigger)) return state;
  return state.clues.includes(clueId) ? state : { ...state, clues:[...state.clues, clueId] };
}

export function setEvidenceConnection(state) {
  const activityState = normalizeActivityState({
    [EVIDENCE_CONNECTION_ACTIVITY_ID]: { links:[{ id:EVIDENCE_CONNECTION_ID, evidenceIds:connectionEvidenceIds, status:'question-to-verify' }] }
  }, state.chapterId, state.sceneId, state.clues);
  return activityState ? { ...state, activityState } : state;
}

export function removeEvidenceConnection(state) {
  if (!state.activityState?.[EVIDENCE_CONNECTION_ACTIVITY_ID]) return state;
  const activityState = { ...state.activityState };
  delete activityState[EVIDENCE_CONNECTION_ACTIVITY_ID];
  return { ...state, activityState };
}

export function canEnterScene(state, sceneId) {
  const chapter = chapterFor(state.chapterId);
  if (!chapter || chapter.status !== 'ready' || !chapter.sceneIds.includes(sceneId) || !sceneRegistry[state.sceneId] || !sceneRegistry[sceneId]) return false;
  const from = chapter.sceneIds.indexOf(state.sceneId);
  if (chapter.sceneIds.indexOf(sceneId) !== from + 1) return false;
  const scene = sceneRegistry[sceneId];
  return (scene.requiresEvidenceIds || []).every(id => state.clues.includes(id))
    && (!scene.requiresCorrectAnswer || (state.chapterId === 'ch02' ? state.choices?.['answer.4'] === 'ch02.s05.answer.motive-not-proof' : state.answer === 'correct'))
    && (scene.requiresInterviewIds || []).every(id => state.interviews.includes(id));
}
export function transitionToScene(state, sceneId) {
  return canEnterScene(state, sceneId) ? { ...state, sceneId, answer:state.chapterId === 'ch02' ? null : state.answer, feedback:'', completed:state.completed } : state;
}

function validateChapterTwo(state, chapter, input) {
  const scenes = chapter.sceneIds;
  const reached = scenes.indexOf(state.sceneId);
  state.clues = unique((Array.isArray(input.clues) ? input.clues : []).filter(id => {
    const clue = evidenceRegistry[id];
    return clue && (chapter.seedEvidenceIds.includes(id) || (clue.chapterId === chapter.id && scenes.indexOf(clue.sourceSceneId) >= 0 && scenes.indexOf(clue.sourceSceneId) <= reached));
  }));
  state.interviews = [];
  state.approach = typeof input.approach === 'string' ? input.approach : '';
  const choiceValues = {
    'ch02.s01.response':['ch02.s01.choice.ask-pain','ch02.s01.choice.give-time'],
    'ch02.s02.hypothesis':['ch02.s02.choice.cause-known','ch02.s02.choice.connect-questions','ch02.s02.choice.words-solve'],
    'ch02.s03.response':['ch02.s03.choice.stay-observing','ch02.s03.choice.name-threat'],
    'ch02.s06.next-question':['ch02.s06.choice.what-can-we-see','ch02.s06.choice.what-remains-unknown','ch02.s06.choice.what-to-check-first'],
    'answer.0':['ch02.s01.answer.visible-marks','ch02.s01.answer.helen-report','ch02.s01.answer.murder-proof'],
    'answer.3':['ch02.s04.answer.strength-only','ch02.s04.answer.guilt','ch02.s04.answer.poker-method'],
    'answer.4':['ch02.s05.answer.motive-not-proof','ch02.s05.answer.will-proves-murder','ch02.s05.answer.no-motive']
  };
  state.choices = input.choices && typeof input.choices === 'object' && !Array.isArray(input.choices)
    ? Object.fromEntries(Object.entries(input.choices).filter(([key,value]) => choiceValues[key]?.includes(value))) : {};
  if (reached === 2 && !state.choices['ch02.s03.response']) {
    state.clues = state.clues.filter(id => id !== 'bent-poker');
  }
  const correctByScene = { 0:'ch02.s01.answer.visible-marks', 1:'ch02.s02.choice.connect-questions', 3:'ch02.s04.answer.strength-only', 4:'ch02.s05.answer.motive-not-proof' };
  const selected = state.choices[`answer.${reached}`] || (reached === 1 ? state.choices['ch02.s02.hypothesis'] : null);
  state.answer = selected ? (selected === correctByScene[reached] ? 'correct' : 'incorrect-0') : null;
  if (reached >= 5 && state.choices?.['answer.4'] !== 'ch02.s05.answer.motive-not-proof') state.sceneId = 'ch02.s05.price-of-marriage';
  const safeReached = scenes.indexOf(state.sceneId);
  state.clues = state.clues.filter(id => chapter.seedEvidenceIds.includes(id) || scenes.indexOf(evidenceRegistry[id].sourceSceneId) <= safeReached);
  const safeSelected = state.choices[`answer.${safeReached}`] || (safeReached === 1 ? state.choices['ch02.s02.hypothesis'] : null);
  state.answer = safeSelected ? (safeSelected === correctByScene[safeReached] ? 'correct' : 'incorrect-0') : null;
  state.completed = state.sceneId === 'ch02.s06.journey-begins' && input.completed === true && Boolean(state.choices['ch02.s06.next-question']);
  state.feedback = typeof input.feedback === 'string' ? input.feedback : '';
  state.activityState = {};
  return state;
}

function normalizeChapterThreeExploration(input, sceneId, phaseIndex) {
  const definitions = CH03_EXPLORATION[sceneId];
  const progress = CH03_HOTSPOT_PROGRESS[sceneId];
  if (!definitions || !progress || !input || typeof input !== 'object' || Array.isArray(input) || input.version !== 1) {
    return { version:1, exploredIds:[], responses:[] };
  }
  let availableProgress = progress.ids;
  if (sceneId === 'ch03.s05.roylott-room') availableProgress = progress.phases[phaseIndex] || [];
  const safeInteractions = new Set(Object.keys(definitions));
  if (sceneId === 'ch03.s05.roylott-room') {
    if (!availableProgress.includes('milk-saucer')) safeInteractions.delete('iron-safe::secondary');
    if (!availableProgress.includes('wooden-chair')) safeInteractions.delete('wooden-chair::main');
    if (!availableProgress.includes('looped-lash')) safeInteractions.delete('looped-lash::main');
  }
  const allowedProgress = new Set(availableProgress);
  const exploredIds = [...new Set((Array.isArray(input.exploredIds) ? input.exploredIds : [])
    .filter(id => typeof id === 'string' && allowedProgress.has(id)))].sort();
  const responses = new Map();
  for (const response of Array.isArray(input.responses) ? input.responses : []) {
    if (!response || typeof response !== 'object' || typeof response.interactionId !== 'string' || typeof response.choiceId !== 'string') continue;
    if (!safeInteractions.has(response.interactionId) || !definitions[response.interactionId].includes(response.choiceId)) continue;
    responses.set(response.interactionId, response.choiceId);
  }
  // Keep the original exploration data for existing saves. Field work is a
  // separate, optional draft restricted to its own scene and story phase.
  const field = normalizeFieldDraft(input.field, sceneId, phaseIndex);
  return {
    version:1,
    ...(field ? { field } : {}),
    exploredIds,
    responses:[...responses].sort(([a], [b]) => a.localeCompare(b)).map(([interactionId, choiceId]) => ({ interactionId, choiceId }))
  };
}

function normalizeChapterThreeActivityState(input, sceneIndex, phaseIndex) {
  const output = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return output;
  for (const activityId of CH03_ACTIVITY_IDS) {
    const activity = chapterThree.activities[activityId];
    const raw = input[activityId];
    const activitySceneIndex = chapterThree.sceneIds.indexOf(activity.sceneId);
    if (activitySceneIndex > sceneIndex || !raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
    const phaseRequired = { 1:1, 2:1, 3:0, 4:2, 5:0 }[activitySceneIndex];
    if (activitySceneIndex === sceneIndex && phaseIndex < phaseRequired) continue;
    if (!['pending', 'accepted', 'skipped'].includes(raw.status)) continue;
    const choice = typeof raw.choiceId === 'string' ? activity.choices.find(item => item.id === raw.choiceId) : null;
    if (raw.status === 'accepted' && (!choice?.accepted || (activitySceneIndex < 5 && !choice.continues)
      || (activitySceneIndex === sceneIndex && activitySceneIndex === 4 && phaseIndex < 3))) continue;
    if (raw.status === 'skipped' && !activity.skipAllowed) continue;
    if (raw.status === 'pending' && raw.choiceId !== undefined && !choice) continue;
    output[activityId] = {
      status:raw.status,
      ...(raw.status !== 'skipped' && choice ? { choiceId:choice.id } : {})
    };
  }
  return output;
}

function chapterThreeDependenciesMet(sceneIndex, choices, activityState) {
  if (sceneIndex >= 2 && (!choices[CH03_RESPONSE_GROUP] || !['accepted', 'skipped'].includes(activityState['ch03.activity.observe-report']?.status))) return false;
  if (sceneIndex >= 3 && !['accepted', 'skipped'].includes(activityState['ch03.activity.map-windows']?.status)) return false;
  if (sceneIndex >= 4 && !['accepted', 'skipped'].includes(activityState['ch03.activity.rope-provenance']?.status)) return false;
  if (sceneIndex >= 5 && !['accepted', 'skipped'].includes(activityState['ch03.activity.record-objects']?.status)) return false;
  return true;
}

function normalizeChapterThreeCheckpoint(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const requestedSceneIndex = chapterThree.sceneIds.indexOf(input.sceneId);
  if (requestedSceneIndex < 0 || !input.resume || typeof input.resume !== 'object' || Array.isArray(input.resume)
    || input.resume.sceneId !== input.sceneId || !Number.isInteger(input.resume.phaseIndex)) return null;
  const requestedPhase = input.resume.phaseIndex;
  const requestedBoundary = CH03_PHASE_CHECKPOINTS[input.sceneId]?.[requestedPhase];
  if (!requestedBoundary || input.resume.lastCompletedStoryBlockId !== requestedBoundary) return null;

  const choices = {};
  const responseChoices = chapterThree.dialogueChoiceGroups[CH03_RESPONSE_GROUP].choices;
  const selectedResponse = input.choices?.[CH03_RESPONSE_GROUP];
  if (responseChoices.some(choice => choice.id === selectedResponse)) choices[CH03_RESPONSE_GROUP] = selectedResponse;

  const activityState = normalizeChapterThreeActivityState(input.activityState, requestedSceneIndex, requestedPhase);
  let sceneIndex = requestedSceneIndex;
  while (sceneIndex > 1 && !chapterThreeDependenciesMet(sceneIndex, choices, activityState)) sceneIndex--;
  const sceneId = chapterThree.sceneIds[sceneIndex];
  const phaseIndex = sceneId === input.sceneId ? requestedPhase : (sceneId === 'ch03.s02.old-manor' ? 1 : sceneId === 'ch03.s03.three-windows' ? 1 : 0);
  const lastCompletedStoryBlockId = CH03_PHASE_CHECKPOINTS[sceneId][phaseIndex];
  const normalizedActivities = normalizeChapterThreeActivityState(input.activityState, sceneIndex, phaseIndex);
  const rawClues = Array.isArray(input.clues) ? input.clues : [];
  const clueIds = new Set(Object.keys(chapterThree.evidenceContracts));
  const scenePosition = chapterThree.sceneIds.indexOf(sceneId);
  const blockPosition = CH03_STORY_BLOCKS[sceneId].indexOf(lastCompletedStoryBlockId);
  const clues = [...new Set(rawClues.filter(id => {
    if (!clueIds.has(id)) return false;
    const contract = chapterThree.evidenceContracts[id];
    const sourcePosition = chapterThree.sceneIds.indexOf(contract.sourceSceneId);
    if (sourcePosition < scenePosition) return true;
    if (sourcePosition > scenePosition) return false;
    const event = chapterThree.evidenceEvents.find(item => item.evidenceId === id);
    return event && CH03_STORY_BLOCKS[sceneId].indexOf(event.sourceBlockId) <= blockPosition;
  }))];

  const activityCurrent = CH03_ACTIVITY_IDS.find(id => chapterThree.activities[id].sceneId === sceneId);
  const currentState = activityCurrent ? normalizedActivities[activityCurrent] : null;
  const requestedCompleted = input.completed === true;
  const completed = sceneIndex === 5 && requestedCompleted
    && ['accepted', 'skipped'].includes(currentState?.status);
  if (requestedCompleted && !completed) return null;
  const resume = {
    sceneId,
    phaseIndex,
    lastCompletedStoryBlockId,
    explorationState:normalizeChapterThreeExploration(input.resume.explorationState, sceneId, phaseIndex)
  };
  return {
    sceneId,
    approach:'',
    clues,
    interviews:[],
    answer:null,
    feedback:'',
    choices,
    activityState:normalizedActivities,
    resume,
    completed
  };
}

export function createChapterThreeCheckpoint() {
  return normalizeChapterThreeCheckpoint({
    sceneId:chapterThree.entrySceneId,
    choices:{}, clues:[], activityState:{}, completed:false,
    resume:{ sceneId:chapterThree.entrySceneId, phaseIndex:0, lastCompletedStoryBlockId:'ch03.s01.driver.path' }
  });
}

export function validateChapterThreeCheckpoint(input) {
  return normalizeChapterThreeCheckpoint(input);
}

function completedChapterTwo(history) {
  if (!history || typeof history !== 'object') return false;
  return validateState({ ...history, chapterId:'ch02' }).completed === true;
}

export function loadChapterThreeCheckpoint(storage) {
  try {
    const raw = JSON.parse(storage.getItem(SAVE_KEY) || 'null');
    if (raw?.format !== 'baker-street-save' || raw.version !== 3 || raw.caseId !== caseManifest.caseId
      || !raw.chapters || !completedChapterTwo(raw.chapters.ch02)) return null;
    return normalizeChapterThreeCheckpoint(raw.chapters.ch03);
  } catch { return null; }
}

// Chapter III has its own checkpoint. The journey bookmark tracks which chapter
// to resume without changing the I–II activeChapterId in existing saves.
export function persistChapterThreeCheckpoint(storage, checkpoint, teacherMode) {
  const safe = normalizeChapterThreeCheckpoint(checkpoint);
  if (!safe) return false;
  try {
    const raw = JSON.parse(storage.getItem(SAVE_KEY) || 'null');
    if (raw?.format !== 'baker-street-save' || raw.version !== 3 || raw.caseId !== caseManifest.caseId
      || !raw.chapters || !completedChapterTwo(raw.chapters.ch02)) return false;
    const chapters = { ...raw.chapters, ch03:safe };
    const preferences = typeof teacherMode === 'boolean' ? { teacherMode } : {};
    storage.setItem(SAVE_KEY, JSON.stringify({ ...raw, ...preferences, chapters }));
    return true;
  } catch { return false; }
}

export function validateState(input) {
  if (!input) return freshState();
  const chapter = chapterFor(input.chapterId);
  if (!chapter || chapter.status !== 'ready' || !seedsAreSafe(chapter)) return freshState();
  if (!chapter.sceneIds?.includes(input.sceneId) || !sceneRegistry[input.sceneId]) return startChapter(chapter.id, input.chapters) || freshState();
  const state = { ...freshState(), ...input, chapters:input.chapters && typeof input.chapters === 'object' ? input.chapters : {} };
  state.teacher = input.teacher === true;
  if (chapter.id === 'ch02') return validateChapterTwo(state, chapter, input);
  state.facts = [...chapter.entryFacts];
  state.approach = ['questions', 'ready'].includes(input.approach) ? input.approach : '';
  const chapterScenes = chapter.sceneIds;
  const reached = chapterScenes.indexOf(state.sceneId);
  const safeSeeds = new Set(chapter.seedEvidenceIds);
  state.clues = unique((Array.isArray(input.clues) ? input.clues : []).filter(id => {
    const clue = evidenceRegistry[id];
    return Boolean(clue && (safeSeeds.has(id) || (clue.chapterId === chapter.id && chapterScenes.indexOf(clue.sourceSceneId) >= 0 && chapterScenes.indexOf(clue.sourceSceneId) <= reached)));
  }));
  state.interviews = unique((Array.isArray(input.interviews) ? input.interviews : []).filter(id => interviewIds.includes(id) && state.clues.includes(id)));
  if (chapter.id === 'ch01') {
    if (reached >= 3 && (!state.clues.includes('ticket') || !state.clues.includes('mud'))) state.sceneId = 'ch01.observations';
    if (chapterScenes.indexOf(state.sceneId) >= 4 && input.answer !== 'correct') state.sceneId = 'ch01.deduction';
    if (chapterScenes.indexOf(state.sceneId) >= 5 && state.interviews.length < 3) state.sceneId = 'ch01.testimony';
  }
  const safeReached = chapterScenes.indexOf(state.sceneId);
  state.clues = state.clues.filter(id => safeSeeds.has(id) || chapterScenes.indexOf(evidenceRegistry[id].sourceSceneId) <= safeReached);
  state.interviews = safeReached >= 4 ? state.interviews : [];
  state.answer = safeReached >= 3 && input.answer === 'correct' ? 'correct' : (safeReached >= 3 && typeof input.answer === 'string' && input.answer.startsWith('incorrect-') ? input.answer : null);
  state.feedback = typeof input.feedback === 'string' ? input.feedback : '';
  state.choices = {};
  state.activityState = normalizeActivityState(input.activityState, chapter.id, state.sceneId, state.clues) || {};
  state.completed = state.sceneId === 'ch01.closing';
  return state;
}

function fromChapterProgress(chapterId, progress, teacher, chapters) {
  const safeProgress = validateState({ ...progress, chapterId, teacher, chapters });
  safeProgress.chapters = chapters;
  return safeProgress;
}
export function migrateSave(raw, legacy = false) {
  if (legacy) {
    if (!raw || !Number.isInteger(raw.scene) || raw.scene < 0 || raw.scene > 5) return freshState();
    return validateState({ ...raw, chapterId:'ch01', sceneId:legacyScene[raw.scene] });
  }
  if (!raw || raw.format !== 'baker-street-save' || raw.caseId !== caseManifest.caseId) return freshState();
  if (raw.version === 2) return validateState({ ...raw.progress, chapterId:raw.chapterId, teacher:raw.teacherMode, chapters:{} });
  if (raw.version !== 3 || !raw.chapters || typeof raw.chapters !== 'object') return freshState();
  const histories = {};
  for (const [chapterId, progress] of Object.entries(raw.chapters)) {
    if (['ch01','ch02'].includes(chapterId) && progress && typeof progress === 'object') histories[chapterId] = snapshot(validateState({ ...progress, chapterId, teacher:raw.teacherMode }));
  }
  // Replaying II locks access to III, but must not erase a valid checkpoint.
  const checkpoint = normalizeChapterThreeCheckpoint(raw.chapters.ch03);
  if (checkpoint) histories.ch03 = checkpoint;
  const activeChapterId = ['ch01','ch02'].includes(raw.activeChapterId) && histories[raw.activeChapterId]
    ? raw.activeChapterId
    : (raw.activeChapterId === 'ch03' && histories.ch02?.completed ? 'ch02' : null);
  if (activeChapterId) return fromChapterProgress(activeChapterId, raw.chapters[activeChapterId], raw.teacherMode, histories);
  return startChapter('ch01', histories) || freshState();
}
export function saveEnvelope(state) {
  const histories = { ...(state.chapters || {}) };
  histories[state.chapterId] = snapshot(state);
  const savedChapterThree = normalizeChapterThreeCheckpoint(histories.ch03);
  delete histories.ch03;
  if (savedChapterThree) histories.ch03 = savedChapterThree;
  return { format:'baker-street-save', version:3, caseId:caseManifest.caseId, activeChapterId:state.chapterId, teacherMode:state.teacher === true, chapters:histories };
}
export function loadGame(storage) {
  try {
    const current = storage.getItem(SAVE_KEY);
    if (current) return migrateSave(JSON.parse(current));
    const old = storage.getItem(M01_STORAGE_KEY);
    if (!old) return freshState();
    const migrated = migrateSave(JSON.parse(old), true);
    storage.setItem(SAVE_KEY, JSON.stringify(saveEnvelope(migrated)));
    return migrated;
  } catch { return freshState(); }
}
export function persistGame(storage, state) {
  try { storage.setItem(SAVE_KEY, JSON.stringify(saveEnvelope(state))); return true; } catch { return false; }
}

export function validateContent() {
  const ready = caseManifest.chapters.filter(chapter => chapter.status === 'ready');
  if (ready.some(chapter => !chapter.sceneIds?.includes(chapter.entrySceneId) || chapter.sceneIds.some(id => !sceneRegistry[id]))) return false;
  if (caseManifest.chapters.filter(chapter => chapter.status === 'planned').some(chapter => chapter.entrySceneId || chapter.sceneIds.length || chapter.seedEvidenceIds.length || chapter.entryFacts.length)) return false;
  if (caseManifest.sceneIds.some(id => !sceneRegistry[id])) return false;
  const sourcePositionsValid = Object.values(evidenceRegistry).every(clue => {
    const chapter = caseManifest.chapters.find(item => item.id === clue.chapterId);
    const sourceScenes = clue.chapterId === 'ch03' ? chapterThree.sceneIds : chapter?.sceneIds;
    return sourceScenes?.includes(clue.sourceSceneId) && clue.revealWhen && clue.title && clue.description;
  });
  const deductionReferencesValid = deduction.supportingEvidenceIds.every(id => evidenceRegistry[id] && caseManifest.sceneIds.indexOf(evidenceRegistry[id].sourceSceneId) < caseManifest.sceneIds.indexOf('ch01.deduction'));
  return sourcePositionsValid && deductionReferencesValid && Object.keys(chapterTwo.scenes).length === 6
    && caseManifest.chapters.filter(item => item.status === 'ready').every(item => item.sceneIds.length > 0);
}
