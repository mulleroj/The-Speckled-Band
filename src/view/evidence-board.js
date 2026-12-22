import { caseManifest } from '../content/case.js';
import { evidenceRegistry, deduction } from '../content/evidence.js';
import { chapterTwo, chapterTwoChallenges } from '../content/ch02.js';
import { chapterThree } from '../content/ch03.js';
import { renderEvidenceConnections } from './evidence-connections.js';

export const sourceTitles = {
  'ch01.observations': 'Chapter I · First impressions',
  'ch01.testimony': 'Chapter I · Helen’s testimony',
  'ch01.closing': 'Chapter I · Julia’s last words',
  'ch02.s01.hidden-bruises': 'Chapter II · The Hidden Bruises',
  'ch02.s02.difficult-puzzle': 'Chapter II · A Difficult Puzzle',
  'ch02.s03.unwelcome-visitor': 'Chapter II · The Unwelcome Visitor',
  'ch02.s04.bent-poker': 'Chapter II · The Bent Poker',
  'ch02.s05.price-of-marriage': 'Chapter II · The Price of Marriage',
  'ch02.s06.journey-begins': 'Chapter II · The Journey Begins',
  'ch03.s03.three-windows': 'Chapter III · The Three Windows',
  'ch03.s04.unusual-details': 'Chapter III · Unusual Details',
  'ch03.s05.roylott-room': "Chapter III · Roylott's Room"
};

const evidenceTypes = {
  observation: 'Observation',
  testimony: 'Witness testimony',
  research: 'Reported research'
};

export function setupCaseFile({journal, readState, stop, extraNotes, afterRecords, connections}) {
  const dialog = document.getElementById('caseDialog');
  const trigger = document.getElementById('caseBtn');
  const list = document.getElementById('evidenceList');
  const board = document.getElementById('evidenceBoard');
  const tabs = [document.getElementById('caseTabJournal'), document.getElementById('caseTabBoard')];
  const panels = [document.getElementById('caseJournalPanel'), document.getElementById('caseBoardPanel')];
  function activate(index, moveFocus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
      if (i === index) panels[i].scrollTop = 0;
    });
    if (moveFocus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => tab.addEventListener('click', () => activate(index)));
  tabs[0].parentElement.addEventListener('keydown', event => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next = null;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (current + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== null) { event.preventDefault(); activate(next, true); }
  });
  function render(active = 0) {
    const state = readState();
    list.replaceChildren();
    journal?.offer(list);
    extraNotes?.(list);
    const groups = chapterRecords(state).reverse();
    for (const {id, label, items} of groups) {
      const current = id === state.chapterId;
      const recap = id === 'ch01' && state.chapterId === 'ch02' && !items.length;
      if (!current && !items.length && !recap) continue;
      const heading = document.createElement('h3');
      const section = id==='ch04' ? 'My night notes' : id==='ch05' ? 'My account' : '';
      heading.textContent = label + ' · ' + (section || (current ? 'Evidence' : recap
        ? 'Prior account (read-only recap)' : 'Earlier Case File records'));
      list.append(heading);
      if (!items.length) {
        const empty = document.createElement('p');
        empty.className = 'board-empty';
        empty.textContent = id==='ch04' ? 'Your notes will appear here as you read.'
          : id==='ch05' ? 'Your idea, fact and question will appear here as you choose them.'
          : recap ? chapterTwo.recap : id === 'ch01'
          ? 'No observations yet. Start the case and look carefully.'
          : 'No ' + label + ' evidence has been collected yet.';
        list.append(empty);
      }
      for (const item of items) appendEvidenceCard(list, item, false);
      if (current) afterRecords?.(list);
    }
    renderEvidenceBoard(board, state, connections, groups);
    activate(active);
  }
  function open() {
    stop();
    render();
    dialog.showModal();
    panels[0].scrollTop = 0;
  }
  trigger.addEventListener('click', open);
  document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    activate(0);
    list.replaceChildren();
    board.replaceChildren();
  });
  return {open, render};
}

const chapters = [
  ['ch01', 'Chapter I'], ['ch02', 'Chapter II'], ['ch03', 'Chapter III'],
  ['ch04', 'Chapter IV'], ['ch05', 'Chapter V']
];

// Plans, questions and the pupil's own answers never enter the evidence registry.
function nightRecord(note) {
  const [boardType,playerLabel] = {
    'ch04.s01':['plan','Plan'],
    'ch04.s02':['testimony','Holmes’s report'],
    'ch04.s07':['question','Open question']
  }[note.sceneId] || ['observation','Observation'];
  return {
    id:note.sceneId,sourceSceneId:note.sceneId,origin:'Chapter IV · The Night Watch',
    title:note.title,description:note.text,boardType,playerLabel
  };
}

function chapterRecords(state) {
  const last = chapters.findIndex(([id]) => id === state.chapterId);
  return chapters.slice(0, last + 1).map(([id, label]) => ({
    id, label, items:id==='ch05' ? state.account || []
      : id==='ch04' ? (state.watchNotes || []).map(nightRecord)
      : availableEvidence(id === state.chapterId ? state : state.chapters?.[id], id)
  }));
}

function availableEvidence(progress, chapterId) {
  if (!progress || !Array.isArray(progress.clues)) return [];
  const chapter = caseManifest.chapters.find(item => item.id === chapterId);
  const sceneIds = chapterId === 'ch03' ? chapterThree.sceneIds : chapter?.sceneIds;
  const reached = sceneIds?.indexOf(progress.sceneId) ?? -1;
  if (reached < 0) return [];
  return [...new Set(progress.clues)].map(id => evidenceRegistry[id]).filter(item => {
    const sourcePosition = sceneIds?.indexOf(item?.sourceSceneId) ?? -1;
    return item?.chapterId === chapterId && sourcePosition >= 0 && sourcePosition <= reached;
  });
}

function appendEvidenceCard(parent, item, onBoard = true) {
  const article = document.createElement('article');
  article.className = onBoard ? 'evidence-item board-evidence' : 'evidence-item file-evidence';
  if (item.origin) article.dataset.noteId = item.id;
  else if (onBoard) article.dataset.evidenceId = item.id;
  else article.dataset.recordId = item.id;
  article.dataset.sourceSceneId = item.sourceSceneId;
  const heading = document.createElement('div');
  heading.className = 'board-card-heading';
  const title = document.createElement('b');
  title.textContent = item.title;
  const type = document.createElement('span');
  type.className = 'evidence-type';
  type.textContent = item.playerLabel || evidenceTypes[item.boardType] || 'Evidence';
  heading.append(title, type);
  const meaning = document.createElement('p');
  meaning.textContent = item.description;
  const origin = document.createElement('p');
  origin.className = 'board-origin';
  origin.textContent = `Origin: ${item.origin || sourceTitles[item.sourceSceneId] || `${item.chapterId} · ${item.sourceSceneId}`}`;
  article.append(heading, meaning, origin);
  parent.append(article);
}

function appendHypothesis(parent, titleText, statement, sourceText, evidenceIds = []) {
  if (!statement) return;
  const article = document.createElement('article');
  article.className = 'evidence-item board-hypothesis';
  article.dataset.hypothesis = 'true';
  const heading = document.createElement('div');
  heading.className = 'board-card-heading';
  const title = document.createElement('b');
  title.textContent = titleText;
  const type = document.createElement('span');
  type.className = 'evidence-type hypothesis-type';
  type.textContent = 'Hypothesis · not confirmed';
  heading.append(title, type);
  const meaning = document.createElement('p');
  meaning.textContent = statement;
  const origin = document.createElement('p');
  origin.className = 'board-origin';
  origin.textContent = `Raised in ${sourceText}. This is a possible interpretation, not a confirmed fact.`;
  article.append(heading, meaning, origin);
  if (evidenceIds.length) {
    const support = document.createElement('p');
    support.className = 'board-origin';
    support.textContent = `Consider alongside: ${evidenceIds.map(id => evidenceRegistry[id]?.title).filter(Boolean).join('; ')}.`;
    article.append(support);
  }
  parent.append(article);
}

export function renderEvidenceBoard(container, state, connectionActions = {}, records = chapterRecords(state)) {
  container.replaceChildren();
  const activeChapter = state.chapterId;
  const uniqueRecords = records.flatMap(group => group.items);
  const availableIds = new Set(uniqueRecords.map(item => item.id));
  const intro = document.createElement('p');
  intro.className = 'board-intro';
  intro.textContent = 'Evidence is information from the case. A hypothesis can guide questions, but it is not proof.';
  container.append(intro);

  const groups = [
    ['account', 'My account'],
    ['observation', 'Observations'],
    ['testimony', 'Witness testimony'],
    ['research', 'Reported research'],
    ['plan', 'Plans'],
    ['question', 'Open questions']
  ];
  for (const [type, label] of groups) {
    const items = uniqueRecords.filter(item => item.boardType === type);
    if (!items.length && !evidenceTypes[type]) continue;
    const section = document.createElement('section');
    section.className = 'board-section';
    const heading = document.createElement('h3');
    heading.textContent = label;
    section.append(heading);
    if (!items.length) {
      const empty = document.createElement('p');
      empty.className = 'board-empty';
      empty.textContent = 'No records in this group are available yet.';
      section.append(empty);
    } else items.forEach(item => appendEvidenceCard(section, item));
    container.append(section);
  }

  const hypotheses = document.createElement('section');
  hypotheses.className = 'board-section';
  const hypothesisHeading = document.createElement('h3');
  hypothesisHeading.textContent = 'Hypotheses';
  hypotheses.append(hypothesisHeading);
  const firstChapter = activeChapter === 'ch01' ? state : state.chapters?.ch01;
  if (firstChapter?.answer === 'correct' && firstChapter.clues?.includes('ticket') && firstChapter.clues?.includes('mud')) {
    appendHypothesis(hypotheses, 'A possible account of Helen’s journey', deduction.responses.find(item => item.correct)?.text,
      'Chapter I · The First Deduction', ['ticket', 'mud'].filter(id => availableIds.has(id)));
  }
  const secondChapter = activeChapter === 'ch02' ? state : activeChapter === 'ch01' ? null : state.chapters?.ch02;
  if (secondChapter) {
    const selectedPuzzle = secondChapter.choices?.['ch02.s02.hypothesis'];
    const puzzle = chapterTwoChallenges.puzzle.find(item => item.id === selectedPuzzle);
    appendHypothesis(hypotheses, 'Watson’s working hypothesis', puzzle?.text, 'Chapter II · A Difficult Puzzle', ['whistle', 'lastwords'].filter(id => availableIds.has(id)));
    const selectedMotive = secondChapter.choices?.['answer.4'];
    const motive = chapterTwoChallenges.motive.find(item => item.id === selectedMotive);
    appendHypothesis(hypotheses, 'Watson’s reading of the figures', motive?.text, 'Chapter II · The Price of Marriage', ['marriage-income'].filter(id => availableIds.has(id)));
  }
  const hypothesisCards = hypotheses.querySelectorAll('[data-hypothesis="true"]');
  if (!hypothesisCards.length) {
    const empty = document.createElement('p');
    empty.className = 'board-empty';
    empty.textContent = 'No hypotheses have been recorded yet.';
    hypotheses.append(empty);
  }
  container.append(hypotheses);
  // A working link from Chapter I stays visible, but only its own chapter can edit it.
  renderEvidenceConnections(container, firstChapter || {}, {
    readOnly:activeChapter !== 'ch01',
    surface:'board',
    onSave:connectionActions.onSave,
    onRemove:connectionActions.onRemove
  });
}
