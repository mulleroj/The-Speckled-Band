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
export function mountInvestigationRoom(root, { image, alt, hotspots }) {
  if (!(root instanceof HTMLElement)) throw new TypeError('A room host element is required.');
  if (!Array.isArray(hotspots) || hotspots.length === 0) throw new TypeError('At least one hotspot is required.');
  for (const hotspot of hotspots) {
    if (!hotspot.id || !hotspot.label || !hotspot.observation || !Array.isArray(hotspot.bounds)
      || hotspot.bounds.length !== 4 || hotspot.bounds.some(value => !Number.isFinite(value) || value < 0 || value > 1)
      || hotspot.bounds[0] - hotspot.bounds[2] / 2 < 0 || hotspot.bounds[0] + hotspot.bounds[2] / 2 > 1
      || hotspot.bounds[1] - hotspot.bounds[3] / 2 < 0 || hotspot.bounds[1] + hotspot.bounds[3] / 2 > 1) {
      throw new TypeError(`Invalid normalized hotspot: ${hotspot.id || 'unknown'}`);
    }
  }

  const explored = new Set();
  const answered = new Set();
  const responses = new Map();
  let returnFocus = null;
  let selectedId = null;
  const shell = make('section', 'investigation-room');
  shell.setAttribute('aria-labelledby', 'investigation-room-title');
  const heading = make('h2', 'investigation-room__title', 'Julia’s Room');
  heading.id = 'investigation-room-title';
  const workspace = make('div', 'investigation-room__workspace');
  const frame = make('div', 'investigation-room__frame');
  const picture = make('img', 'investigation-room__image');
  picture.src = image;
  picture.alt = alt;
  picture.width = 1536;
  picture.height = 1024;
  const layer = make('div', 'investigation-room__hotspots');
  layer.setAttribute('aria-label', 'Room objects to examine');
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

  const listTitle = make('h3', 'investigation-room__list-title', 'Choose an object');
  const list = make('ol', 'investigation-room__list');
  const detail = make('section', 'investigation-room__detail');
  detail.hidden = true;
  detail.setAttribute('aria-labelledby', 'investigation-detail-title');
  const objectTitle = make('h3', 'investigation-room__detail-title');
  objectTitle.id = 'investigation-detail-title';
  objectTitle.tabIndex = -1;
  const close = make('button', 'investigation-room__back', 'Back to the room');
  close.type = 'button';
  const observationLabel = make('p', 'investigation-room__label', 'Observation');
  const observation = make('p', 'investigation-room__observation');
  const exercise = make('div', 'investigation-room__exercise');
  detail.append(close, objectTitle, observationLabel, observation, exercise);
  workspace.append(frame, detail);

  const status = make('p', 'investigation-room__status');
  status.setAttribute('aria-live', 'polite');
  const buttons = new Map();
  function updateExplored() {
    const count = explored.size;
    const answeredCount = answered.size;
    const exploredMessage = count === 0 ? 'No objects examined yet.' : `${count} of ${hotspots.length} objects examined.`;
    status.textContent = `${exploredMessage} ${answeredCount} ${answeredCount === 1 ? 'question' : 'questions'} answered.`;
    for (const hotspot of hotspots) {
      const examined = explored.has(hotspot.id);
      const questionAnswered = answered.has(hotspot.id);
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
      target.querySelector('.investigation-room__marker').textContent = examined ? '✓' : String(hotspots.indexOf(hotspot) + 1);
    }
  }

  function select(hotspot, trigger) {
    explored.add(hotspot.id);
    returnFocus = trigger;
    selectedId = hotspot.id;
    objectTitle.textContent = hotspot.label;
    observation.textContent = hotspot.observation;
    exercise.replaceChildren();
    const prompt = make('p', 'investigation-room__prompt', hotspot.prompt);
    const answers = make('div', 'investigation-room__answers');
    const feedback = make('p', 'investigation-room__feedback');
    feedback.hidden = true;
    feedback.setAttribute('role', 'status');
    hotspot.choices.forEach((choice, index) => {
      const answer = make('button', 'investigation-room__answer', choice.label);
      answer.type = 'button';
      if (responses.get(hotspot.id) === index) answer.setAttribute('aria-pressed', 'true');
      answer.addEventListener('click', () => {
        answered.add(hotspot.id);
        responses.set(hotspot.id, index);
        feedback.hidden = false;
        feedback.textContent = choice.correct ? hotspot.correctFeedback : hotspot.retryFeedback;
        answers.querySelectorAll('button').forEach(button => button.removeAttribute('aria-pressed'));
        answer.setAttribute('aria-pressed', 'true');
        updateExplored();
      });
      answers.append(answer);
    });
    const previousResponse = responses.get(hotspot.id);
    if (previousResponse !== undefined) {
      feedback.hidden = false;
      feedback.textContent = hotspot.choices[previousResponse].correct ? hotspot.correctFeedback : hotspot.retryFeedback;
    }
    exercise.append(prompt, answers, feedback);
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
    const marker = make('span', 'investigation-room__marker', String(index + 1));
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

  shell.append(heading, discovery, workspace, listTitle, list, status);
  root.replaceChildren(shell);
  return {
    get exploredIds() { return [...explored]; },
    get answeredIds() { return [...answered]; },
    get selectedId() { return detail.hidden ? null : selectedId; }
  };
}
