import { chapterThree } from '../content/ch03.js';
import { attachAudioControl, stopSceneAudio } from '../audio/audio-player.js';
import { mountInvestigationRoom } from './investigation-room.js';

const sceneId = 'ch03.s01.arrival-leatherhead';
const artPath = '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png';
const s02SceneId = 'ch03.s02.old-manor';
const s02ArtPath = '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s02.old-manor__v01__approved.png';
const s03SceneId = 'ch03.s03.three-windows';
const s03ArtPath = '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s03.three-windows__v01__approved.png';
const s03FacadeMaster = '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png';
const s04SceneId = 'ch03.s04.unusual-details';
const s04ArtPath = '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s04.unusual-details__v01__approved.png';
const s04BedroomMaster = '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png';
const s05SceneId = 'ch03.s05.roylott-room';
const s05ArtPath = '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s05.roylott-room__v01__approved.png';
const s05BedroomMaster = '/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png';
const s06SceneId = 'ch03.s06.before-nightfall';
const s06ArtPath = '/assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s06.before-nightfall__v01__approved.png';

function renderBlock(block) {
  const node = document.createElement('p');
  node.className = block.type === 'line' ? 'story-line' : 'story-narration';
  node.dataset.contentId = block.id;
  if (block.speaker) {
    const speaker = document.createElement('strong');
    speaker.className = 'speaker';
    speaker.textContent = block.speaker;
    node.append(speaker, document.createTextNode(' '));
  }
  node.append(document.createTextNode(block.text));
  attachAudioControl(node, block.text);
  return node;
}

export function mountChapterThreeS01(root) {
  if (!(root instanceof HTMLElement)) throw new TypeError('S01 preview needs a root element.');
  stopSceneAudio();
  root.replaceChildren();
  root.dataset.sceneId = sceneId;

  const scene = chapterThree.scenes[sceneId];
  const heading = document.createElement('h1');
  heading.textContent = scene.title;
  root.append(heading);

  const art = document.createElement('img');
  art.className = 'scene-art';
  art.src = artPath;
  art.alt = 'Holmes and Watson ride in a trap along a spring country lane. The driver points towards a distant house among trees.';
  root.append(art);

  const story = document.createElement('section');
  story.className = 'story-copy';
  story.setAttribute('aria-label', 'Story');
  const blocks = [...chapterThree.story.s01Opening, ...chapterThree.story.s01Arrival];
  for (const block of blocks) story.append(renderBlock(block));
  root.append(story);

  const houseBlock = story.querySelector('[data-content-id="ch03.s01.narration.house"]');
  const look = document.createElement('button');
  look.type = 'button';
  look.className = 'look-action';
  look.textContent = chapterThree.optionalInteractions['ch03.s01.action.look-across-fields'].label;
  look.setAttribute('aria-controls', houseBlock.id = 's01-house-description');
  look.setAttribute('aria-pressed', 'false');
  look.addEventListener('click', () => {
    const active = look.getAttribute('aria-pressed') !== 'true';
    look.setAttribute('aria-pressed', String(active));
    houseBlock.classList.toggle('is-highlighted', active);
    if (active) houseBlock.focus({ preventScroll: false });
  });
  houseBlock.tabIndex = -1;
  root.append(look);

  const finish = document.createElement('button');
  finish.type = 'button';
  finish.className = 'finish-preview';
  finish.textContent = 'Continue to S02 preview';
  const status = document.createElement('p');
  status.hidden = true;
  status.setAttribute('role', 'status');
  finish.addEventListener('click', () => {
    mountChapterThreeS02(root);
  });
  root.append(finish, status);

  return { sceneId, stop: stopSceneAudio };
}

function renderChoiceLine(root, id, speaker, text) {
  const node = document.createElement('p');
  node.className = 'story-line';
  node.dataset.contentId = id;
  const label = document.createElement('strong');
  label.className = 'speaker';
  label.textContent = speaker;
  node.append(label, document.createTextNode(` “${text}”`));
  attachAudioControl(node, `“${text}”`);
  root.append(node);
  return node;
}

export function mountChapterThreeS02(root) {
  if (!(root instanceof HTMLElement)) throw new TypeError('S02 preview needs a root element.');
  stopSceneAudio();
  root.replaceChildren();
  root.dataset.sceneId = s02SceneId;

  const scene = chapterThree.scenes[s02SceneId];
  const heading = document.createElement('h1');
  heading.textContent = scene.title;
  root.append(heading);

  const art = document.createElement('img');
  art.className = 'scene-art';
  art.src = s02ArtPath;
  art.alt = 'Helen meets Holmes and Watson beside the occupied wing of Stoke Moran. Scaffolding stands against the end wall.';
  root.append(art);

  const story = document.createElement('section');
  story.className = 'story-copy';
  story.setAttribute('aria-label', 'Story');
  const opening = chapterThree.story.s02Opening;
  for (const block of opening) story.append(renderBlock(block));
  root.append(story);

  const choiceGroup = chapterThree.dialogueChoiceGroups[scene.dialogueChoiceGroupId];
  const choiceArea = document.createElement('section');
  choiceArea.setAttribute('aria-label', 'Choose Watson’s response');
  const choicePrompt = document.createElement('p');
  choicePrompt.textContent = 'Choose Watson’s response.';
  choiceArea.append(choicePrompt);
  const responseStory = document.createElement('div');
  const exteriorStory = document.createElement('div');
  const activityArea = document.createElement('section');
  activityArea.setAttribute('aria-label', 'Observe and report activity');
  const activity = chapterThree.activities[scene.activityId];
  const feedback = document.createElement('p');
  feedback.setAttribute('role', 'status');
  feedback.hidden = true;
  let choiceMade = false;
  let complete = false;

  const completeScene = message => {
    complete = true;
    stopSceneAudio();
    activityArea.replaceChildren();
    feedback.textContent = message;
    feedback.hidden = false;
    root.append(feedback);
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.textContent = 'Restart S02 preview';
    restart.addEventListener('click', () => mountChapterThreeS02(root));
    const next = document.createElement('button');
    next.type = 'button';
    next.textContent = 'Continue to S03 preview';
    next.addEventListener('click', () => mountChapterThreeS03(root));
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = 'Return to S01 preview';
    back.addEventListener('click', () => mountChapterThreeS01(root));
    root.append(next, restart, back);
  };

  for (const option of choiceGroup.choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.choiceId = option.id;
    button.textContent = option.text;
    button.addEventListener('click', () => {
      if (choiceMade) return;
      choiceMade = true;
      choiceArea.replaceChildren();
      const [watson, helen] = option.id.endsWith('.listen')
        ? ['ch03.s02.choice-group.helen-response.listen.watson', 'ch03.s02.choice-group.helen-response.listen.helen-reply']
        : ['ch03.s02.choice-group.helen-response.stay-near.watson', 'ch03.s02.choice-group.helen-response.stay-near.helen-reply'];
      renderChoiceLine(responseStory, watson, 'WATSON', option.text.replace(/^“|”$/g, ''));
      renderChoiceLine(responseStory, helen, 'HELEN', option.reply.replace(/^“|”$/g, ''));
      choiceArea.append(responseStory);
      const exterior = chapterThree.story.s02Exterior;
      for (const block of exterior) exteriorStory.append(renderBlock(block));
      root.append(exteriorStory);
      renderActivity();
      const prompt = activityArea.querySelector('p');
      prompt.tabIndex = -1;
      prompt.focus();
    });
    choiceArea.append(button);
  }
  root.append(choiceArea);

  function renderActivity() {
    const prompt = document.createElement('p');
    prompt.textContent = activity.prompt;
    activityArea.append(prompt);
    for (const option of activity.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.choiceId = option.id;
      button.textContent = option.text;
      button.addEventListener('click', () => {
        if (complete) return;
        feedback.textContent = option.feedback;
        feedback.hidden = false;
        if (option.continues) completeScene('S02 preview complete. Chapter III remains unavailable in the game.');
        else button.focus();
      });
      activityArea.append(button);
    }
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.dataset.action = 'skip-activity';
    skip.textContent = 'Skip activity';
    skip.addEventListener('click', () => completeScene('S02 preview complete. The story remains available. Chapter III remains unavailable in the game.'));
    activityArea.append(skip, feedback);
    root.append(activityArea);
  }

  return { sceneId: s02SceneId, stop: stopSceneAudio };
}

export function mountChapterThreeS03(root) {
  if (!(root instanceof HTMLElement)) throw new TypeError('S03 preview needs a root element.');
  stopSceneAudio();
  root.replaceChildren();
  root.dataset.sceneId = s03SceneId;

  const scene = chapterThree.scenes[s03SceneId];
  const heading = document.createElement('h1');
  heading.textContent = scene.title;
  heading.tabIndex = -1;
  root.append(heading);

  const art = document.createElement('img');
  art.className = 'scene-art';
  art.src = s03ArtPath;
  art.alt = 'Holmes, Watson, and Helen stand on the lawn before the occupied wing, with three windows facing them.';
  root.append(art);

  const story = document.createElement('section');
  story.className = 'story-copy';
  story.setAttribute('aria-label', 'Story');
  root.append(story);

  const recordPanel = document.createElement('section');
  recordPanel.className = 'preview-records';
  recordPanel.setAttribute('aria-label', 'Notes recorded in this preview');
  const recordsHeading = document.createElement('h2');
  recordsHeading.textContent = 'Notes recorded in this preview';
  const recordsStatus = document.createElement('p');
  recordsStatus.setAttribute('role', 'status');
  recordsStatus.textContent = 'No notes recorded yet.';
  const records = document.createElement('ul');
  recordPanel.append(recordsHeading, recordsStatus, records);
  root.append(recordPanel);

  const acquiredEvidence = new Set();
  const eventsBySource = new Map(chapterThree.evidenceEvents
    .filter(event => event.id.startsWith('ch03.s03.'))
    .map(event => [event.sourceBlockId, event]));
  const sourceLabels = {
    'watson-observation': "Watson's observation",
    'helen-testimony': "Helen's testimony",
    'holmes-test': "Holmes's test"
  };
  function renderStoryBlock(block) {
    story.append(renderBlock(block));
    const event = eventsBySource.get(block.id);
    if (!event || acquiredEvidence.has(event.evidenceId)) return;
    const contract = chapterThree.evidenceContracts[event.evidenceId];
    if (!contract || contract.revealWhen !== event.id) return;
    acquiredEvidence.add(event.evidenceId);
    const item = document.createElement('li');
    item.dataset.evidenceId = contract.id;
    item.dataset.evidenceEvent = event.id;
    item.textContent = `${sourceLabels[contract.sourceClassifications[0]]}: ${contract.description}`;
    records.append(item);
    recordsStatus.textContent = `${acquiredEvidence.size} ${acquiredEvidence.size === 1 ? 'note' : 'notes'} recorded in this preview.`;
  }

  const opening = chapterThree.story.s03Opening;
  renderStoryBlock(opening[0]);
  renderStoryBlock(opening[1]);
  renderStoryBlock(opening[2]);

  const explorationIntro = document.createElement('section');
  explorationIntro.className = 'story-copy';
  const explorationTitle = document.createElement('h2');
  explorationTitle.textContent = 'Observe the windows';
  const explorationDescription = document.createElement('p');
  explorationDescription.textContent = 'Choose a window. Look for details that Watson can see.';
  explorationIntro.append(explorationTitle, explorationDescription);
  root.append(explorationIntro);

  const exploration = document.createElement('div');
  root.append(exploration);
  mountInvestigationRoom(exploration, {
    image: s03FacadeMaster,
    alt: 'A lawn-facing stone facade with three ground-floor windows. Scaffolding stands at the far right.',
    title: 'Facade windows',
    listTitle: 'Choose a window',
    collectionLabel: 'Windows to examine',
    progressLabel: 'windows',
    backLabel: 'Back to the windows',
    observationTiming: 'after-answer',
    markerStyle: 'compact-top-edge',
    hotspots: [
      {
        id: 'facade-window-left', label: 'Left window', markerLabel: '•', bounds: [0.3652, 0.5503, 0.0964, 0.2158],
        observation: 'Glass panes sit inside a stone frame.', prompt: 'Which detail can Watson observe?',
        choices: [{ id: 'ch03.s03.hotspot.left-window.glass-visible', label: 'Glass panes are visible.', correct: true }, { id: 'ch03.s03.hotspot.left-window.shutters-cover-it', label: 'Closed wooden shutters cover it.', correct: false }],
        correctFeedback: 'Yes. Glass panes are visible in this window.', retryFeedback: 'Look at the opening again. Glass panes are visible here.'
      },
      {
        id: 'facade-window-middle', label: 'Middle window', markerLabel: '•', bounds: [0.5111, 0.5542, 0.1107, 0.2412],
        observation: 'Closed wooden shutters cover the window inside its stone frame.', prompt: 'Which detail can Watson observe?',
        choices: [{ id: 'ch03.s03.hotspot.middle-window.shutters-visible', label: 'Closed wooden shutters cover the opening.', correct: true }, { id: 'ch03.s03.hotspot.middle-window.glass-visible', label: 'Glass panes are visible.', correct: false }],
        correctFeedback: 'Yes. The closed shutters are visible. Their operation has not been tested here.', retryFeedback: 'Look at the opening again. Wooden shutters cover it.',
        secondaryActivity: {
          actionLabel: 'Look more closely at the shutters', closeLabel: 'Hide shutter details', title: 'Shutter details',
          observation: 'The visible wooden panels have several horizontal slats.', prompt: 'Which detail can Watson see on the panels?',
          choices: [{ id: 'ch03.s03.hotspot.middle-window.slats-visible', label: 'They have horizontal wooden slats.', correct: true }, { id: 'ch03.s03.hotspot.middle-window.clear-glass', label: 'Clear glass fills the panels.', correct: false }],
          correctFeedback: 'Yes. The horizontal slats are visible in the image.', retryFeedback: 'Look at the panels again. They are made of horizontal wooden slats.'
        }
      },
      {
        id: 'facade-window-right', label: 'Right window', markerLabel: '•', bounds: [0.6768, 0.5527, 0.1087, 0.2266],
        observation: 'Glass panes sit inside a stone frame.', prompt: 'Which detail can Watson observe?',
        choices: [{ id: 'ch03.s03.hotspot.right-window.glass-visible', label: 'Glass panes are visible.', correct: true }, { id: 'ch03.s03.hotspot.right-window.shutters-cover-it', label: 'Closed wooden shutters cover it.', correct: false }],
        correctFeedback: 'Yes. Glass panes are visible in this window.', retryFeedback: 'Look at the opening again. Glass panes are visible here.'
      }
    ]
  });

  const shutterButton = document.createElement('button');
  shutterButton.type = 'button';
  shutterButton.className = 'finish-preview';
  shutterButton.textContent = 'Continue to the shutter check';
  root.append(shutterButton);
  const activityArea = document.createElement('section');
  activityArea.className = 'story-copy';
  activityArea.setAttribute('aria-label', 'Map the windows activity');
  root.append(activityArea);
  let completed = false;

  function finishScene() {
    if (completed) return;
    completed = true;
    stopSceneAudio();
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.textContent = 'Restart S03 preview';
    restart.addEventListener('click', () => mountChapterThreeS03(root));
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = 'Return to S02 preview';
    back.addEventListener('click', () => mountChapterThreeS02(root));
    const next = document.createElement('button');
    next.type = 'button';
    next.textContent = 'Continue to S04 preview';
    next.addEventListener('click', () => mountChapterThreeS04(root, [...acquiredEvidence]));
    activityArea.append(next, restart, back);
    restart.focus();
  }

  function enterCorridor(message) {
    if (completed) return;
    stopSceneAudio();
    activityArea.querySelectorAll('button').forEach(button => { button.disabled = true; });
    const feedback = activityArea.querySelector('[role="status"]');
    feedback.textContent = message;
    feedback.hidden = false;
    const corridor = chapterThree.story.s03Corridor;
    corridor.forEach(renderStoryBlock);
    shutterButton.disabled = true;
    finishScene();
  }

  function showMapActivity() {
    const activity = chapterThree.activities[scene.activityId];
    const prompt = document.createElement('p');
    prompt.textContent = activity.prompt;
    const feedback = document.createElement('p');
    feedback.setAttribute('role', 'status');
    feedback.hidden = true;
    activityArea.append(prompt);
    for (const option of activity.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.choiceId = option.id;
      button.textContent = option.text;
      button.addEventListener('click', () => {
        if (completed) return;
        feedback.textContent = option.feedback;
        feedback.hidden = false;
        if (option.continues) enterCorridor(option.feedback);
        else button.focus();
      });
      activityArea.append(button);
    }
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.dataset.action = 'skip-activity';
    skip.textContent = 'Skip activity';
    skip.addEventListener('click', () => enterCorridor(activity.skipOutcome));
    activityArea.append(skip, feedback);
    const heading = activityArea.querySelector('p');
    heading.tabIndex = -1;
    heading.focus();
  }

  shutterButton.addEventListener('click', () => {
    if (activityArea.childElementCount || completed) return;
    stopSceneAudio();
    const shutterBlocks = opening.slice(3);
    shutterBlocks.forEach(renderStoryBlock);
    showMapActivity();
    shutterButton.disabled = true;
  });

  heading.focus();
  return { sceneId: s03SceneId, stop: stopSceneAudio, get evidenceIds() { return [...acquiredEvidence]; } };
}

export function mountChapterThreeS04(root, carriedEvidenceIds = []) {
  if (!(root instanceof HTMLElement)) throw new TypeError('S04 preview needs a root element.');
  stopSceneAudio();
  root.replaceChildren();
  root.dataset.sceneId = s04SceneId;

  const scene = chapterThree.scenes[s04SceneId];
  const heading = document.createElement('h1');
  heading.textContent = scene.title;
  heading.tabIndex = -1;
  root.append(heading);

  const art = document.createElement('img');
  art.className = 'scene-art';
  art.src = s04ArtPath;
  art.alt = 'Holmes examines the bell rope in Julia’s former bedroom while Watson and Helen watch.';
  root.append(art);

  const story = document.createElement('section');
  story.className = 'story-copy';
  story.setAttribute('aria-label', 'Story');
  root.append(story);

  const recordPanel = document.createElement('section');
  recordPanel.className = 'preview-records';
  recordPanel.setAttribute('aria-label', 'Notes recorded in this preview');
  const recordsHeading = document.createElement('h2');
  recordsHeading.textContent = 'Notes recorded in this preview';
  const recordsStatus = document.createElement('p');
  recordsStatus.setAttribute('role', 'status');
  const records = document.createElement('ul');
  recordPanel.append(recordsHeading, recordsStatus, records);
  root.append(recordPanel);

  const validPriorIds = new Set(chapterThree.evidenceEvents
    .filter(event => event.id.startsWith('ch03.s03.'))
    .map(event => event.evidenceId));
  const acquiredEvidence = new Set(carriedEvidenceIds.filter(id => validPriorIds.has(id)));
  const eventsBySource = new Map(chapterThree.evidenceEvents
    .filter(event => event.id.startsWith('ch03.s04.'))
    .map(event => [event.sourceBlockId, event]));
  const sourceLabels = {
    'watson-observation': "Watson's observation",
    'helen-testimony': "Helen's testimony",
    'holmes-test': "Holmes's test",
    'holmes-identification': "Holmes's identification"
  };
  function renderRecord(id, eventId) {
    if (acquiredEvidence.has(id) && eventId && records.querySelector(`[data-evidence-id="${id}"]`)) return;
    const contract = chapterThree.evidenceContracts[id];
    if (!contract) return;
    acquiredEvidence.add(id);
    const item = document.createElement('li');
    item.dataset.evidenceId = contract.id;
    if (eventId) item.dataset.evidenceEvent = eventId;
    item.textContent = `${contract.sourceClassifications.map(source => sourceLabels[source]).join(' / ')}: ${contract.description}`;
    records.append(item);
  }
  function updateRecordsStatus() {
    const count = acquiredEvidence.size;
    recordsStatus.textContent = count ? `${count} ${count === 1 ? 'note' : 'notes'} recorded in this preview.` : 'No notes recorded yet.';
  }
  for (const id of acquiredEvidence) renderRecord(id);
  updateRecordsStatus();

  function renderStoryBlock(block) {
    story.append(renderBlock(block));
    const event = eventsBySource.get(block.id);
    if (!event || acquiredEvidence.has(event.evidenceId)) return;
    const contract = chapterThree.evidenceContracts[event.evidenceId];
    if (!contract || contract.revealWhen !== event.id) return;
    renderRecord(event.evidenceId, event.id);
    updateRecordsStatus();
  }

  const opening = chapterThree.story.s04Opening;
  opening.forEach(block => story.append(renderBlock(block)));

  const exploration = document.createElement('div');
  root.append(exploration);
  mountInvestigationRoom(exploration, {
    image: s04BedroomMaster,
    alt: 'An empty bedroom with an exterior window, a narrow bed on the right, a bell rope beside its pillow, and a small opening high on the wall.',
    title: "Julia’s Room",
    listTitle: 'Choose an object',
    collectionLabel: 'Room objects to examine',
    progressLabel: 'objects',
    backLabel: 'Back to the room',
    observationTiming: 'after-answer',
    hotspots: [
      {
        id: 'bell-rope', label: 'Bell rope beside the bed', markerLabel: '•', bounds: [0.875, 0.44, 0.08, 0.22],
        observation: 'Beside it hung a thick bell rope, its tassel lying on the pillow.', prompt: 'What can Watson record from sight alone?',
        choices: [{ id: 'ch03.s04.hotspot.bell-rope.visible', label: 'A thick rope hangs beside the bed.', correct: true }, { id: 'ch03.s04.hotspot.bell-rope.purpose-known', label: 'Its purpose is known.', correct: false }],
        correctFeedback: 'That is an observation Watson can record.', retryFeedback: "We cannot know the rope's purpose from sight alone."
      },
      {
        id: 'small-opening', label: 'Small opening high in the wall', markerLabel: '•', bounds: [0.914, 0.079, 0.071, 0.092],
        observation: 'A small opening sat high in the wall above the rope.', prompt: 'Which question still needs investigating?',
        choices: [{ id: 'ch03.s04.hotspot.small-opening.purpose-unknown', label: 'What is the opening used for?', correct: true }, { id: 'ch03.s04.hotspot.small-opening.position', label: 'Where is the opening?', correct: false }],
        correctFeedback: 'Its position is visible, but its purpose is still unknown.', retryFeedback: 'Watson can see where the opening is. Its purpose needs further investigation.'
      }
    ]
  });

  const activityArea = document.createElement('section');
  activityArea.className = 'story-copy';
  activityArea.setAttribute('aria-label', 'Record the rope source activity');
  root.append(activityArea);
  const activity = chapterThree.activities[scene.activityId];
  const prompt = document.createElement('p');
  prompt.textContent = activity.prompt;
  activityArea.append(prompt);
  let completed = false;

  function finishScene() {
    if (completed) return;
    completed = true;
    stopSceneAudio();
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.textContent = 'Restart S04 preview';
    restart.addEventListener('click', () => mountChapterThreeS04(root, carriedEvidenceIds));
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = 'Return to S03 preview';
    back.addEventListener('click', () => mountChapterThreeS03(root));
    const next = document.createElement('button');
    next.type = 'button';
    next.textContent = 'Continue to S05 preview';
    next.addEventListener('click', () => mountChapterThreeS05(root, [...acquiredEvidence]));
    activityArea.append(next, restart, back);
    restart.focus();
  }

  function enterInspection(message) {
    if (completed) return;
    activityArea.querySelectorAll('button').forEach(button => { button.disabled = true; });
    const feedback = activityArea.querySelector('[role="status"]') || document.createElement('p');
    feedback.setAttribute('role', 'status');
    feedback.textContent = message;
    feedback.hidden = false;
    if (!feedback.isConnected) activityArea.append(feedback);
    chapterThree.story.s04Inspection.forEach(renderStoryBlock);
    finishScene();
  }

  for (const option of activity.choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.choiceId = option.id;
    button.textContent = option.text;
    button.addEventListener('click', () => {
      if (completed) return;
      const feedback = activityArea.querySelector('[role="status"]') || document.createElement('p');
      feedback.setAttribute('role', 'status');
      feedback.textContent = option.feedback;
      feedback.hidden = false;
      if (!feedback.isConnected) activityArea.append(feedback);
      if (option.continues) enterInspection(option.feedback);
      else button.focus();
    });
    activityArea.append(button);
  }
  const skip = document.createElement('button');
  skip.type = 'button';
  skip.dataset.action = 'skip-activity';
  skip.textContent = 'Skip activity';
  skip.addEventListener('click', () => enterInspection(activity.skipOutcome));
  activityArea.append(skip);

  heading.focus();
  return { sceneId: s04SceneId, stop: stopSceneAudio, get evidenceIds() { return [...acquiredEvidence]; } };
}

export function mountChapterThreeS05(root, carriedEvidenceIds = []) {
  if (!(root instanceof HTMLElement)) throw new TypeError('S05 preview needs a root element.');
  stopSceneAudio();
  root.replaceChildren();
  root.dataset.sceneId = s05SceneId;

  const scene = chapterThree.scenes[s05SceneId];
  const heading = document.createElement('h1');
  heading.textContent = scene.title;
  heading.tabIndex = -1;
  root.append(heading);

  const art = document.createElement('img');
  art.className = 'scene-art';
  art.src = s05ArtPath;
  art.alt = 'Holmes examines the furnishings in Dr Roylott’s plain bedroom while Watson and Helen observe.';
  root.append(art);

  const story = document.createElement('section');
  story.className = 'story-copy';
  story.setAttribute('aria-label', 'Story');
  root.append(story);

  const recordPanel = document.createElement('section');
  recordPanel.className = 'preview-records';
  recordPanel.setAttribute('aria-label', 'Notes recorded in this preview');
  const recordsHeading = document.createElement('h2');
  recordsHeading.textContent = 'Notes recorded in this preview';
  const recordsStatus = document.createElement('p');
  recordsStatus.setAttribute('role', 'status');
  const records = document.createElement('ul');
  recordPanel.append(recordsHeading, recordsStatus, records);
  root.append(recordPanel);

  const validPriorIds = new Set(chapterThree.evidenceEvents
    .filter(event => event.id.startsWith('ch03.s03.') || event.id.startsWith('ch03.s04.'))
    .map(event => event.evidenceId));
  const acquiredEvidence = new Set(carriedEvidenceIds.filter(id => validPriorIds.has(id)));
  const s05EventsBySource = new Map(chapterThree.evidenceEvents
    .filter(event => event.id.startsWith('ch03.s05.'))
    .map(event => [event.sourceBlockId, event]));
  const sourceLabels = {
    'watson-observation': "Watson's observation",
    'helen-testimony': "Helen's testimony",
    'holmes-test': "Holmes's test",
    'holmes-identification': "Holmes's identification"
  };
  function renderRecord(id, eventId) {
    if (records.querySelector(`[data-evidence-id="${id}"]`)) return;
    const contract = chapterThree.evidenceContracts[id];
    if (!contract) return;
    acquiredEvidence.add(id);
    const item = document.createElement('li');
    item.dataset.evidenceId = contract.id;
    if (eventId) item.dataset.evidenceEvent = eventId;
    item.textContent = `${contract.sourceClassifications.map(source => sourceLabels[source]).join(' / ')}: ${contract.description}`;
    records.append(item);
  }
  function updateRecordsStatus() {
    const count = acquiredEvidence.size;
    recordsStatus.textContent = count ? `${count} ${count === 1 ? 'note' : 'notes'} recorded in this preview.` : 'No notes recorded yet.';
  }
  for (const id of acquiredEvidence) renderRecord(id);
  updateRecordsStatus();

  function renderStoryBlock(block) {
    story.append(renderBlock(block));
    const event = s05EventsBySource.get(block.id);
    if (!event || acquiredEvidence.has(event.evidenceId)) return;
    const contract = chapterThree.evidenceContracts[event.evidenceId];
    if (!contract || contract.revealWhen !== event.id) return;
    renderRecord(event.evidenceId, event.id);
    updateRecordsStatus();
  }

  const opening = chapterThree.story.s05Opening;
  const activity = chapterThree.activities[scene.activityId];
  let phaseIndex = 0;
  let completed = false;
  let activityOutcome = '';

  const hotspotContent = {
    'iron-safe': {
      id: 'iron-safe', label: 'Closed iron safe', markerLabel: '•', bounds: [0.526, 0.439, 0.118, 0.218],
      observation: 'Holmes tapped the large iron safe.',
      prompt: 'Which note keeps Helen’s memory separate from what Watson sees?',
      choices: [
        { id: 'ch03.s05.hotspot.iron-safe.helen-remembers-papers', label: 'Helen remembers papers inside from years ago.', correct: true },
        { id: 'ch03.s05.hotspot.iron-safe.watson-sees-papers', label: 'Watson sees papers inside the safe now.', correct: false }
      ],
      correctFeedback: 'Yes. This is Helen’s memory. The safe stays closed, and Watson does not see inside.',
      retryFeedback: 'Helen remembers seeing papers years ago. The safe stays closed.',
      secondaryActivity: {
        progressId: 'milk-saucer',
        actionLabel: 'Inspect the saucer on top', closeLabel: 'Hide the saucer detail', title: 'Small saucer of milk',
        observation: 'A small saucer of milk stands on the iron safe.',
        prompt: 'Which note keeps sight separate from Helen’s answer?',
        choices: [
          { id: 'ch03.s05.hotspot.milk-saucer.sight-and-report', label: 'Watson sees milk; Helen reports the animals.', correct: true },
          { id: 'ch03.s05.hotspot.milk-saucer.sees-animal-drink', label: 'Watson sees an animal drink the milk.', correct: false }
        ],
        correctFeedback: 'Yes. Watson sees the saucer. Helen reports that Roylott has a cheetah and a baboon.',
        retryFeedback: 'Helen reports the animals. Watson does not see one drink from the saucer.'
      }
    },
    'wooden-chair': {
      id: 'wooden-chair', label: 'Plain wooden chair', markerLabel: '•', bounds: [0.207, 0.518, 0.094, 0.211],
      observation: 'Holmes crouched before a plain wooden chair and examined its seat with great care. He said the point was settled, but he did not tell Watson what he had found.',
      prompt: 'What does Watson know about Holmes’s examination?',
      choices: [
        { id: 'ch03.s05.hotspot.wooden-chair.result-unknown', label: 'Holmes examined the seat; Watson does not know the result.', correct: true },
        { id: 'ch03.s05.hotspot.wooden-chair.result-disclosed', label: 'Holmes told Watson exactly what he found.', correct: false }
      ],
      correctFeedback: 'Yes. Watson saw the careful examination, but Holmes kept the result to himself.',
      retryFeedback: 'Holmes examined the chair, but Watson was not told the result.'
    },
    'looped-lash': {
      id: 'looped-lash', label: 'Looped lash by the bed', markerLabel: '•', bounds: [0.612, 0.565, 0.078, 0.274],
      observation: 'A small dog-lash hung from the corner of the bed. Its end was curled and tied into a loop of whip-cord. Watson did not know why it was tied.',
      prompt: 'Which note stays with what Watson can see?',
      choices: [
        { id: 'ch03.s05.hotspot.looped-lash.visible-loop', label: 'A lash has a curled end tied into a loop.', correct: true },
        { id: 'ch03.s05.hotspot.looped-lash.purpose-known', label: 'Watson knows what the loop is for.', correct: false }
      ],
      correctFeedback: 'Yes. The loop is visible. Its purpose is still unknown to Watson.',
      retryFeedback: 'Watson can describe the loop, but he does not know its purpose.'
    }
  };
  const phaseDefinitions = [
    { from: 0, to: 7, available: ['iron-safe'], action: 'Continue to the saucer' },
    { from: 8, to: 10, available: ['iron-safe'], action: 'Continue to the chair' },
    { from: 11, to: 14, available: ['iron-safe', 'wooden-chair'], action: 'Continue to the lash' },
    { from: 15, to: 18, available: ['iron-safe', 'wooden-chair', 'looped-lash'], action: null }
  ];

  const exploration = document.createElement('div');
  root.append(exploration);
  const progressionArea = document.createElement('section');
  progressionArea.className = 'story-copy';
  progressionArea.setAttribute('aria-label', 'Continue the scene');
  root.append(progressionArea);

  function mountPhase(index) {
    phaseIndex = index;
    const phase = phaseDefinitions[index];
    for (const block of opening.slice(phase.from, phase.to + 1)) renderStoryBlock(block);
    const available = phase.available.map(id => {
      const object = { ...hotspotContent[id] };
      if (id === 'iron-safe' && index < 1) delete object.secondaryActivity;
      return object;
    });
    mountInvestigationRoom(exploration, {
      image: s05BedroomMaster,
      alt: 'A wide view of a plain, furnished bedroom.',
      title: 'Roylott’s Room',
      listTitle: 'Choose an available detail',
      collectionLabel: 'Available room details to examine',
      progressLabel: 'details',
      backLabel: 'Back to the room',
      observationTiming: 'after-answer',
      hotspots: available
    });
    progressionArea.replaceChildren();
    if (phase.action) {
      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'finish-preview';
      next.textContent = phase.action;
      next.addEventListener('click', () => {
        stopSceneAudio();
        mountPhase(phaseIndex + 1);
      });
      progressionArea.append(next);
    } else {
      renderActivity();
    }
  }

  function finishScene() {
    if (completed) return;
    completed = true;
    stopSceneAudio();
    progressionArea.replaceChildren();
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.textContent = activityOutcome || 'S05 preview complete. Chapter III remains unavailable in the game.';
    progressionArea.append(message);
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.textContent = 'Restart S05 preview';
    restart.addEventListener('click', () => mountChapterThreeS05(root, carriedEvidenceIds));
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = 'Return to S04 preview';
    back.addEventListener('click', () => mountChapterThreeS04(root, [...carriedEvidenceIds]));
    const next = document.createElement('button');
    next.type = 'button';
    next.textContent = 'Continue to S06 preview';
    next.addEventListener('click', () => mountChapterThreeS06(root, [...acquiredEvidence]));
    progressionArea.append(next, restart, back);
    restart.focus();
  }

  function renderActivity() {
    progressionArea.setAttribute('aria-label', 'Record the objects activity');
    const prompt = document.createElement('p');
    prompt.textContent = activity.prompt;
    const feedback = document.createElement('p');
    feedback.setAttribute('role', 'status');
    feedback.hidden = true;
    progressionArea.append(prompt);
    for (const option of activity.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.choiceId = option.id;
      button.textContent = option.text;
      button.addEventListener('click', () => {
        if (completed) return;
        feedback.textContent = option.feedback;
        feedback.hidden = false;
        if (option.continues) enterExit(option.feedback);
        else button.focus();
      });
      progressionArea.append(button);
    }
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.dataset.action = 'skip-activity';
    skip.textContent = 'Skip activity';
    skip.addEventListener('click', () => enterExit(activity.skipOutcome));
    progressionArea.append(skip, feedback);
    prompt.tabIndex = -1;
    prompt.focus();
  }

  function enterExit(message) {
    if (completed) return;
    progressionArea.querySelectorAll('button').forEach(button => { button.disabled = true; });
    const feedback = progressionArea.querySelector('[role="status"]');
    feedback.textContent = message;
    feedback.hidden = false;
    activityOutcome = message;
    for (const block of chapterThree.story.s05Exit) renderStoryBlock(block);
    finishScene();
  }

  mountPhase(0);
  heading.focus();
  return { sceneId: s05SceneId, stop: stopSceneAudio, get evidenceIds() { return [...acquiredEvidence]; } };
}

export function mountChapterThreeS06(root, carriedEvidenceIds = []) {
  if (!(root instanceof HTMLElement)) throw new TypeError('S06 preview needs a root element.');
  stopSceneAudio();
  root.replaceChildren();
  root.dataset.sceneId = s06SceneId;

  const scene = chapterThree.scenes[s06SceneId];
  const heading = document.createElement('h1');
  heading.textContent = scene.title;
  heading.tabIndex = -1;
  root.append(heading);

  const art = document.createElement('img');
  art.className = 'scene-art';
  art.src = s06ArtPath;
  art.alt = 'Holmes speaks with Helen on the lawn while Watson watches; Stoke Moran stands behind them.';
  root.append(art);

  const story = document.createElement('section');
  story.className = 'story-copy';
  story.setAttribute('aria-label', 'Story');
  root.append(story);

  const validEvidence = new Set(chapterThree.evidenceEvents
    .filter(event => event.id.startsWith('ch03.s03.') || event.id.startsWith('ch03.s04.') || event.id.startsWith('ch03.s05.'))
    .map(event => event.evidenceId));
  const carried = [...new Set(carriedEvidenceIds.filter(id => validEvidence.has(id)))];
  const recordsPanel = document.createElement('section');
  recordsPanel.className = 'preview-records';
  recordsPanel.setAttribute('aria-label', 'Notes carried in this preview');
  const recordsHeading = document.createElement('h2');
  recordsHeading.textContent = 'Notes carried in this preview';
  const recordsStatus = document.createElement('p');
  recordsStatus.setAttribute('role', 'status');
  recordsStatus.textContent = carried.length ? `${carried.length} ${carried.length === 1 ? 'note' : 'notes'} carried in memory for this preview.` : 'No notes carried into this preview.';
  const records = document.createElement('ul');
  const sourceLabels = {
    'watson-observation': "Watson's observation",
    'helen-testimony': "Helen's testimony",
    'holmes-test': "Holmes's test",
    'holmes-identification': "Holmes's identification"
  };
  for (const id of carried) {
    const contract = chapterThree.evidenceContracts[id];
    if (!contract) continue;
    const item = document.createElement('li');
    item.dataset.evidenceId = id;
    item.textContent = `${contract.sourceClassifications.map(source => sourceLabels[source]).join(' / ')}: ${contract.description}`;
    records.append(item);
  }
  recordsPanel.append(recordsHeading, recordsStatus, records);
  root.append(recordsPanel);

  chapterThree.story.s06Opening.forEach(block => story.append(renderBlock(block)));

  const activity = chapterThree.activities[scene.activityId];
  const activityArea = document.createElement('section');
  activityArea.className = 'story-copy';
  activityArea.setAttribute('aria-label', 'Question to carry');
  root.append(activityArea);
  const prompt = document.createElement('p');
  prompt.textContent = activity.prompt;
  activityArea.append(prompt);
  const response = document.createElement('p');
  response.setAttribute('role', 'status');
  response.hidden = true;
  activityArea.append(response);
  let selectedChoice = null;
  let completed = false;

  function completeScene(message) {
    if (completed) return;
    completed = true;
    stopSceneAudio();
    activityArea.replaceChildren();
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = message || 'Chapter III preview complete. The chapter remains unavailable in the game.';
    activityArea.append(status);
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.textContent = 'Restart Chapter III preview';
    restart.addEventListener('click', () => mountChapterThreeS01(root));
    activityArea.append(restart);
    restart.focus();
  }

  for (const option of activity.choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.choiceId = option.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = option.text;
    button.addEventListener('click', () => {
      if (completed) return;
      selectedChoice = option;
      activityArea.querySelectorAll('[data-choice-id]').forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      response.hidden = false;
      response.replaceChildren();
      const speaker = document.createElement('strong');
      speaker.className = 'speaker';
      speaker.textContent = 'Holmes';
      response.append(speaker, document.createTextNode(` ${option.reply}`));
      if (!activityArea.querySelector('[data-action="finish-chapter"]')) {
        const finish = document.createElement('button');
        finish.type = 'button';
        finish.dataset.action = 'finish-chapter';
        finish.textContent = 'Finish Chapter III preview';
        finish.addEventListener('click', () => completeScene());
        activityArea.append(finish);
      }
      button.focus();
    });
    activityArea.append(button);
  }
  if (activity.skipAllowed) {
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.dataset.action = 'skip-activity';
    skip.textContent = 'Skip activity';
    skip.addEventListener('click', () => completeScene(activity.skipOutcome));
    activityArea.append(skip);
  }

  heading.focus();
  return {
    sceneId: s06SceneId,
    stop: stopSceneAudio,
    get evidenceIds() { return [...carried]; },
    get selectedChoiceId() { return selectedChoice?.id || null; }
  };
}
