const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

/**
 * Mounts a transient, accessible investigation layer over an unchanged room image.
 * Coordinates are normalized against the original image dimensions (0–1).
 * This component deliberately has no storage, evidence, or game-state dependencies.
 */
export function mountInvestigationRoom(root, {
  image,
  alt,
  title = 'Julia’s Room',
  listTitle = 'Choose an object',
  collectionLabel = 'Room objects to examine',
  progressLabel = 'objects',
  backLabel = 'Back to the room',
  observationTiming = 'on-open',
  markerStyle = 'default',
  hotspots,
  initialState = null,
  onStateChange = null
}) {
  if (!(root instanceof HTMLElement)) throw new TypeError('A room host element is required.');
  if (!['on-open', 'after-answer'].includes(observationTiming)) throw new TypeError('Invalid observation timing.');
  if (!['default', 'compact-top-edge'].includes(markerStyle)) throw new TypeError('Invalid marker style.');
  if (!Array.isArray(hotspots) || hotspots.length === 0) throw new TypeError('At least one hotspot is required.');
  for (const hotspot of hotspots) {
    if (!hotspot.id || !hotspot.label || !hotspot.observation || !Array.isArray(hotspot.bounds)
      || hotspot.bounds.length !== 4 || hotspot.bounds.some(value => !Number.isFinite(value) || value < 0 || value > 1)
      || hotspot.bounds[2] <= 0 || hotspot.bounds[3] <= 0
      || hotspot.bounds[0] - hotspot.bounds[2] / 2 < 0 || hotspot.bounds[0] + hotspot.bounds[2] / 2 > 1
      || hotspot.bounds[1] - hotspot.bounds[3] / 2 < 0 || hotspot.bounds[1] + hotspot.bounds[3] / 2 > 1
      || !hotspot.prompt || !Array.isArray(hotspot.choices) || hotspot.choices.length < 2
      || (hotspot.secondaryActivity && (!hotspot.secondaryActivity.actionLabel || !hotspot.secondaryActivity.prompt
        || !hotspot.secondaryActivity.observation || !Array.isArray(hotspot.secondaryActivity.choices)
        || hotspot.secondaryActivity.choices.length < 2
        || (hotspot.secondaryActivity.progressId !== undefined && !hotspot.secondaryActivity.progressId)))) {
      throw new TypeError(`Invalid normalized hotspot: ${hotspot.id || 'unknown'}`);
    }
  }

  const explored = new Set();
  const answeredQuestions = new Set();
  const answeredHotspots = new Set();
  const answeredProgressItems = new Set();
  const responses = new Map();
  const interactionId = (hotspot, key) => `${hotspot.id}::${key}`;
  const stableChoiceId = choice => choice.id === undefined ? `label:${encodeURIComponent(choice.label)}` : choice.id;
  const knownInteractions = new Map();
  const knownHotspotIds = new Set();
  for (const hotspot of hotspots) {
    if (knownHotspotIds.has(hotspot.id)) throw new TypeError(`Duplicate hotspot ID: ${hotspot.id}`);
    knownHotspotIds.add(hotspot.id);
    const activities = [['main', hotspot]];
    if (hotspot.secondaryActivity) activities.push(['secondary', hotspot.secondaryActivity]);
    for (const [key, activity] of activities) {
      const id = interactionId(hotspot, key);
      if (activity.choices.some(choice => typeof stableChoiceId(choice) !== 'string' || !stableChoiceId(choice).trim())) {
        throw new TypeError(`Invalid choice ID in ${id}`);
      }
      const choices = new Map(activity.choices.map(choice => [stableChoiceId(choice), choice]));
      if (choices.size !== activity.choices.length) {
        throw new TypeError(`Duplicate or invalid choice ID in ${id}`);
      }
      knownInteractions.set(id, { hotspot, key, activity, choices });
    }
  }
  if (initialState && typeof initialState === 'object' && !Array.isArray(initialState) && initialState.version === 1) {
    if (Array.isArray(initialState.exploredIds)) {
      for (const id of initialState.exploredIds) {
        if (knownHotspotIds.has(id)) explored.add(id);
        for (const hotspot of hotspots) {
          if (hotspot.secondaryActivity?.progressId === id) explored.add(id);
        }
      }
    }
    if (Array.isArray(initialState.responses)) {
      for (const response of initialState.responses) {
        if (!response || typeof response !== 'object' || typeof response.interactionId !== 'string' || typeof response.choiceId !== 'string') continue;
        const interaction = knownInteractions.get(response.interactionId);
        if (!interaction || !interaction.choices.has(response.choiceId)) continue;
        responses.set(response.interactionId, response.choiceId);
        answeredQuestions.add(response.interactionId);
        const progressId = interaction.key === 'secondary'
          ? interaction.hotspot.secondaryActivity.progressId || interaction.hotspot.id
          : interaction.hotspot.id;
        explored.add(progressId);
        if (progressId === interaction.hotspot.id) answeredHotspots.add(interaction.hotspot.id);
        answeredProgressItems.add(progressId);
      }
    }
  }
  let returnFocus = null;
  let selectedId = null;
  const shell = make('section', 'investigation-room');
  if (markerStyle === 'compact-top-edge') shell.classList.add('marker-style--compact-top-edge');
  shell.setAttribute('aria-labelledby', 'investigation-room-title');
  const heading = make('h2', 'investigation-room__title', title);
  heading.id = 'investigation-room-title';
  const workspace = make('div', 'investigation-room__workspace');
  const frame = make('div', 'investigation-room__frame');
  const picture = make('img', 'investigation-room__image');
  picture.src = image;
  picture.alt = alt;
  picture.width = 1536;
  picture.height = 1024;
  const layer = make('div', 'investigation-room__hotspots');
  layer.setAttribute('aria-label', collectionLabel);
  frame.append(picture, layer);

  const discovery = make('button', 'investigation-room__discovery', 'Show points of interest');
  discovery.type = 'button';
  discovery.setAttribute('aria-pressed', 'false');
  discovery.addEventListener('click', () => {
    const active = discovery.getAttribute('aria-pressed') !== 'true';
    discovery.setAttribute('aria-pressed', String(active));
    discovery.textContent = active ? 'Hide points of interest' : 'Show points of interest';
    shell.classList.toggle('has-points-of-interest', active);
  });

  const listHeading = make('h3', 'investigation-room__list-title', listTitle);
  const list = make('ol', 'investigation-room__list');
  const detail = make('section', 'investigation-room__detail');
  detail.hidden = true;
  detail.setAttribute('aria-labelledby', 'investigation-detail-title');
  const objectTitle = make('h3', 'investigation-room__detail-title');
  objectTitle.id = 'investigation-detail-title';
  objectTitle.tabIndex = -1;
  const close = make('button', 'investigation-room__back', backLabel);
  close.type = 'button';
  const observationLabel = make('p', 'investigation-room__label', 'Observation');
  const observation = make('p', 'investigation-room__observation');
  const exercise = make('div', 'investigation-room__exercise');
  detail.append(close, objectTitle, exercise);
  if (observationTiming === 'on-open') {
    detail.insertBefore(observationLabel, exercise);
    detail.insertBefore(observation, exercise);
  }
  workspace.append(frame, detail);

  const status = make('p', 'investigation-room__status');
  status.setAttribute('aria-live', 'polite');
  const buttons = new Map();
  const progressItemCount = hotspots.length + hotspots.filter(hotspot => hotspot.secondaryActivity?.progressId).length;
  function updateExplored() {
    const count = explored.size;
    const answeredCount = answeredQuestions.size;
    const exploredMessage = count === 0 ? `No ${progressLabel} examined yet.` : `${count} of ${progressItemCount} ${progressLabel} examined.`;
    status.textContent = `${exploredMessage} ${answeredCount} ${answeredCount === 1 ? 'question' : 'questions'} answered.`;
    for (const hotspot of hotspots) {
      const examined = explored.has(hotspot.id);
      const questionAnswered = answeredHotspots.has(hotspot.id);
      const selected = selectedId === hotspot.id && !detail.hidden;
      const listButton = buttons.get(hotspot.id);
      const states = [examined ? 'examined' : 'not examined', questionAnswered ? 'question answered' : 'question not answered'];
      listButton.setAttribute('aria-label', `Examine ${hotspot.label}, ${states.join(', ')}`);
      listButton.setAttribute('aria-pressed', String(selected));
      listButton.querySelector('.investigation-room__examined').textContent = examined ? 'Examined' : 'Not examined';
      listButton.querySelector('.investigation-room__answered').textContent = questionAnswered ? 'Question answered' : 'Question not answered';
      const target = layer.querySelector(`[data-hotspot="${CSS.escape(hotspot.id)}"]`);
      target.classList.toggle('is-explored', examined);
      target.classList.toggle('is-selected', selected);
      target.setAttribute('aria-label', `Examine ${hotspot.label}, ${states.join(', ')}`);
      target.querySelector('.investigation-room__marker').textContent = examined ? '✓' : (hotspot.markerLabel ?? String(hotspots.indexOf(hotspot) + 1));
    }
    for (const hotspot of hotspots) {
      const secondary = hotspot.secondaryActivity;
      if (!secondary?.progressId) continue;
      const action = shell.querySelector(`[data-progress-action="${CSS.escape(secondary.progressId)}"]`);
      if (!action) continue;
      const secondaryExamined = explored.has(secondary.progressId);
      const secondaryAnswered = answeredProgressItems.has(secondary.progressId);
      const actionLabel = action.getAttribute('aria-expanded') === 'true' ? (secondary.closeLabel || 'Hide this detail') : secondary.actionLabel;
      action.setAttribute('aria-label', `${actionLabel}, ${secondaryExamined ? 'examined' : 'not examined'}, ${secondaryAnswered ? 'question answered' : 'question not answered'}`);
      const states = shell.querySelector(`[data-progress-state="${CSS.escape(secondary.progressId)}"]`);
      if (states) {
        states.querySelector('.investigation-room__examined').textContent = secondaryExamined ? 'Examined' : 'Not examined';
        states.querySelector('.investigation-room__answered').textContent = secondaryAnswered ? 'Question answered' : 'Question not answered';
      }
    }
    if (typeof onStateChange === 'function') onStateChange({
      version:1,
      exploredIds:[...explored],
      responses:[...responses].map(([interactionId, choiceId]) => ({ interactionId, choiceId }))
    });
  }

  function createQuestion(hotspot, activity, activityKey, className, progressId = hotspot.id) {
    const panel = make('div', className);
    const prompt = make('p', 'investigation-room__prompt', activity.prompt);
    const answers = make('div', 'investigation-room__answers');
    const feedback = make('p', 'investigation-room__feedback');
    const responseKey = interactionId(hotspot, activityKey);
    feedback.hidden = true;
    feedback.setAttribute('role', 'status');
    activity.choices.forEach(choice => {
      const answer = make('button', 'investigation-room__answer', choice.label);
      answer.type = 'button';
      const choiceId = stableChoiceId(choice);
      answer.dataset.choiceId = choiceId;
      if (responses.get(responseKey) === choiceId) answer.setAttribute('aria-pressed', 'true');
      answer.addEventListener('click', () => {
        answeredQuestions.add(responseKey);
        if (progressId === hotspot.id) answeredHotspots.add(hotspot.id);
        answeredProgressItems.add(progressId);
        responses.set(responseKey, choiceId);
        feedback.hidden = false;
        feedback.textContent = choice.correct ? activity.correctFeedback : activity.retryFeedback;
        answers.querySelectorAll('button').forEach(button => button.removeAttribute('aria-pressed'));
        answer.setAttribute('aria-pressed', 'true');
        updateExplored();
      });
      answers.append(answer);
    });
    const previousResponse = responses.get(responseKey);
    if (previousResponse !== undefined) {
      feedback.hidden = false;
      feedback.textContent = activity.choices.find(choice => stableChoiceId(choice) === previousResponse).correct ? activity.correctFeedback : activity.retryFeedback;
    }
    panel.append(prompt, answers, feedback);
    if (observationTiming === 'after-answer') {
      const hasPreviousResponse = previousResponse !== undefined;
      let deferredObservationLabel = null;
      let deferredObservation = null;
      const showObservation = () => {
        if (deferredObservationLabel) return;
        deferredObservationLabel = make('p', 'investigation-room__label', 'Observation');
        deferredObservation = make('p', 'investigation-room__observation', activity.observation);
        deferredObservation.setAttribute('role', 'status');
        panel.insertBefore(deferredObservationLabel, feedback);
        panel.insertBefore(deferredObservation, feedback);
      };
      if (hasPreviousResponse) showObservation();
      answers.addEventListener('click', event => {
        if (event.target.closest('button')) showObservation();
      });
    }
    return panel;
  }

  function select(hotspot, trigger) {
    explored.add(hotspot.id);
    returnFocus = trigger;
    selectedId = hotspot.id;
    objectTitle.textContent = hotspot.label;
    if (observationTiming === 'on-open') {
      observation.textContent = hotspot.observation;
      observationLabel.hidden = false;
      observation.hidden = false;
    }
    exercise.replaceChildren();
    exercise.append(createQuestion(hotspot, hotspot, 'main', 'investigation-room__question'));
    if (hotspot.secondaryActivity) {
      const secondary = hotspot.secondaryActivity;
      const action = make('button', 'investigation-room__secondary-action', secondary.actionLabel);
      action.type = 'button';
      if (secondary.progressId) action.dataset.progressAction = secondary.progressId;
      const secondaryStates = secondary.progressId ? make('span', 'investigation-room__states') : null;
      if (secondaryStates) {
        secondaryStates.dataset.progressState = secondary.progressId;
        secondaryStates.append(make('span', 'investigation-room__examined', 'Not examined'));
        secondaryStates.append(make('span', 'investigation-room__answered', 'Question not answered'));
      }
      action.setAttribute('aria-controls', 'investigation-secondary-detail');
      action.setAttribute('aria-expanded', 'false');
      const panel = make('section', 'investigation-room__secondary');
      panel.id = 'investigation-secondary-detail';
      panel.hidden = true;
      panel.setAttribute('aria-labelledby', 'investigation-secondary-title');
      const secondaryTitle = make('h4', 'investigation-room__secondary-title', secondary.title || secondary.actionLabel);
      secondaryTitle.id = 'investigation-secondary-title';
      secondaryTitle.tabIndex = -1;
      const secondaryObservation = observationTiming === 'on-open'
        ? make('p', 'investigation-room__observation', secondary.observation)
        : null;
      panel.append(secondaryTitle);
      if (secondaryObservation) panel.append(secondaryObservation);
      panel.append(createQuestion(hotspot, secondary, 'secondary', 'investigation-room__question', secondary.progressId || hotspot.id));
      action.addEventListener('click', () => {
        const opening = panel.hidden;
        if (opening && secondary.progressId) explored.add(secondary.progressId);
        panel.hidden = !opening;
        action.setAttribute('aria-expanded', String(opening));
        action.textContent = opening ? (secondary.closeLabel || 'Hide this detail') : secondary.actionLabel;
        updateExplored();
        if (opening) secondaryTitle.focus({ preventScroll: true });
      });
      exercise.append(action);
      if (secondaryStates) exercise.append(secondaryStates);
      exercise.append(panel);
    }
    detail.hidden = false;
    shell.classList.add('has-selection');
    updateExplored();
    objectTitle.focus({ preventScroll: true });
    detail.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }

  for (const [index, hotspot] of hotspots.entries()) {
    const [x, y, width, height] = hotspot.bounds;
    const target = make('button', 'investigation-room__target');
    target.type = 'button';
    target.dataset.hotspot = hotspot.id;
    target.style.left = `${x * 100}%`;
    target.style.top = `${y * 100}%`;
    target.style.width = `${width * 100}%`;
    target.style.height = `${height * 100}%`;
    target.setAttribute('aria-label', `Examine ${hotspot.label}`);
    const marker = make('span', 'investigation-room__marker', hotspot.markerLabel ?? String(index + 1));
    marker.setAttribute('aria-hidden', 'true');
    target.append(marker);
    target.addEventListener('click', event => select(hotspot, event.currentTarget));
    layer.append(target);

    const item = make('li', 'investigation-room__list-item');
    const listButton = make('button', 'investigation-room__list-button');
    listButton.type = 'button';
    listButton.setAttribute('aria-pressed', 'false');
    listButton.append(make('span', 'investigation-room__item-label', `Examine ${hotspot.label}`));
    const states = make('span', 'investigation-room__states');
    states.append(make('span', 'investigation-room__examined', 'Not examined'));
    states.append(make('span', 'investigation-room__answered', 'Question not answered'));
    listButton.append(states);
    listButton.addEventListener('click', event => select(hotspot, event.currentTarget));
    item.append(listButton);
    list.append(item);
    buttons.set(hotspot.id, listButton);
  }

  updateExplored();

  close.addEventListener('click', () => {
    detail.hidden = true;
    shell.classList.remove('has-selection');
    selectedId = null;
    updateExplored();
    if (returnFocus?.isConnected) returnFocus.focus();
  });

  shell.append(heading, discovery, workspace, listHeading, list, status);
  root.replaceChildren(shell);
  return {
    get exploredIds() { return [...explored]; },
    get answeredIds() { return [...answeredHotspots]; },
    get selectedId() { return detail.hidden ? null : selectedId; },
    getState() {
      return {
        version: 1,
        exploredIds: [...explored],
        responses: [...responses].map(([id, choiceId]) => ({ interactionId: id, choiceId }))
      };
    }
  };
}
