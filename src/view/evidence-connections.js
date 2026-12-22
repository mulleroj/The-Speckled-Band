import { evidenceRegistry } from '../content/evidence.js';
import { EVIDENCE_CONNECTION_ACTIVITY_ID, EVIDENCE_CONNECTION_ID } from '../engine/state.js';

const evidenceIds = ['ticket', 'mud'];
const directObservationText = {
  ticket: "A small ticket is partly visible in Helen's glove.",
  mud: "Fresh mud marks are visible on Helen's left sleeve."
};

function createWorkingLink(state) {
  return state.activityState?.[EVIDENCE_CONNECTION_ACTIVITY_ID]?.links?.find(link => link.id === EVIDENCE_CONNECTION_ID) || null;
}

export function renderEvidenceConnections(container, state, { surface = 'scene', readOnly = false, onSave = () => {}, onRemove = () => {}, onContinue = () => {} } = {}) {
  const existing = createWorkingLink(state);
  const acquiredIds = surface === 'board'
    ? new Set(state.chapterId === 'ch02' ? state.chapters?.ch01?.clues || [] : state.clues || [])
    : new Set(evidenceIds);
  const visibleEvidenceIds = evidenceIds.filter(id => acquiredIds.has(id));
  const section = document.createElement('section');
  section.className = `connection-section connection-${surface}`;
  section.dataset.surface = surface;
  section.dataset.activityId = EVIDENCE_CONNECTION_ACTIVITY_ID;

  const heading = document.createElement('h3');
  heading.className = 'connection-title';
  heading.tabIndex = -1;
  heading.textContent = surface === 'board' ? 'Your working evidence links' : 'Put the observations together';
  const intro = document.createElement('p');
  intro.className = 'connection-intro';
  intro.textContent = existing
    ? surface === 'board'
      ? 'A question to verify. This working link is separate from the evidence.'
      : 'This is a question to verify, not a confirmed fact. Select a card to change the link.'
    : surface === 'board'
      ? 'Your working links are ideas, not evidence or confirmed facts.'
      : 'Select both evidence cards to make a working link. Or continue to Holmes’s question.';
  section.append(heading, intro);

  const cardGroup = document.createElement('div');
  cardGroup.className = 'connection-cards';
  const selectedIds = new Set(existing ? visibleEvidenceIds : []);
  const cards = new Map();
  for (const [index, id] of visibleEvidenceIds.entries()) {
    const item = evidenceRegistry[id];
    const card = document.createElement(surface === 'scene' ? 'button' : 'article');
    if (surface === 'scene') card.type = 'button';
    card.className = 'connection-card connection-card-toggle';
    card.dataset.linkedEvidenceId = id;
    if (surface === 'scene') {
      card.setAttribute('aria-pressed', String(selectedIds.has(id)));
      card.setAttribute('aria-label', item.title);
    }
    const title = document.createElement('b');
    title.textContent = item.title;
    const description = document.createElement('span');
    description.className = 'connection-card-description';
    description.textContent = surface === 'scene' ? directObservationText[id] : item.description;
    card.append(title, description);
    cards.set(id, card);

    if (surface === 'scene') card.addEventListener('click', () => {
      const wasComplete = selectedIds.size === evidenceIds.length;
      if (selectedIds.has(id)) selectedIds.delete(id); else selectedIds.add(id);
      const connected = selectedIds.size === evidenceIds.length;
      cardGroup.classList.toggle('has-link', connected);
      for (const [cardId, target] of cards) {
        const isSelected = selectedIds.has(cardId);
        target.classList.toggle('is-selected', isSelected);
        if (surface === 'scene') target.setAttribute('aria-pressed', String(isSelected));
      }
      if (connected && !wasComplete) onSave();
      else if (!connected && existing && wasComplete) onRemove();
      intro.textContent = connected
        ? 'Question to verify · This is a working link, not a confirmed fact.'
        : 'Select both evidence cards to make a working link. Or continue to Holmes’s question.';
    });
    card.classList.toggle('is-selected', selectedIds.has(id));
    cardGroup.append(card);
    if (index === 0) {
      const connector = document.createElement('span');
      connector.className = 'connection-line';
      connector.setAttribute('aria-hidden', 'true');
      cardGroup.append(connector);
    }
  }
  cardGroup.classList.toggle('has-link', visibleEvidenceIds.length === evidenceIds.length && selectedIds.size === evidenceIds.length);
  if (visibleEvidenceIds.length) section.append(cardGroup);

  if (surface === 'scene' && selectedIds.size !== evidenceIds.length) {
    const actions = document.createElement('div');
    actions.className = 'connection-actions';
    const continueButton = document.createElement('button');
    continueButton.type = 'button';
    continueButton.className = 'action ghost connection-continue';
    continueButton.textContent = 'Skip this step · Continue to Holmes’s question →';
    continueButton.addEventListener('click', onContinue);
    actions.append(continueButton);
    section.append(actions);
  } else if (existing && visibleEvidenceIds.length === evidenceIds.length) {
    if (readOnly) {
      const note = document.createElement('p');
      note.className = 'board-intro';
      note.textContent = 'Saved in Chapter I. Return there to change this link.';
      section.append(note);
      container.append(section);
      return section;
    }
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'mini-btn connection-remove';
    removeButton.textContent = 'Remove working link';
    removeButton.addEventListener('click', onRemove);
    section.append(removeButton);
  } else if (surface === 'board' && visibleEvidenceIds.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'board-empty';
    empty.textContent = 'No evidence connections are available yet.';
    section.append(empty);
  } else {
    const empty = document.createElement('p');
    empty.className = 'board-empty';
    empty.textContent = 'No working links have been saved.';
    section.append(empty);
  }
  container.append(section);
  return section;
}
