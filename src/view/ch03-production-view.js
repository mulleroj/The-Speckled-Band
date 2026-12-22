import { chapterUrl } from './classroom-entry.js';
import { storyPage } from './story-page.js';
import { caseJournal } from './journal-entry.js';
import { chapterHeader } from './chapter-menu.js';
import { renderTeacherNote } from '../teacher/teacher-mode.js';
import { createSaveNotice } from './save-notice.js';
import { chapterThree } from '../content/ch03.js';
import { fieldTasks } from '../content/ch03-field-notes.js';
import { dispatchChapterThreeEvidence } from '../engine/ch03-evidence.js';
import { validateChapterThreeCheckpoint, persistChapterThreeCheckpoint, createChapterThreeCheckpoint } from '../engine/state.js';
import { attachAudioControl, stopSceneAudio } from '../audio/audio-player.js';
import { setupCaseFile } from './evidence-board.js';
import { mountFieldNotes } from './ch03-field-notes.js';
import { readingStage } from '../content/room-reading.js';
import { openNotebook } from '../engine/notebook.js';

const explorationMasters = {
  'ch03.s03.three-windows':'/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png',
  'ch03.s04.unusual-details':'/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png',
  'ch03.s05.roylott-room':'/assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png'
};
const sceneBlocks = {
  'ch03.s01.arrival-leatherhead': [...chapterThree.story.s01Opening, ...chapterThree.story.s01Arrival],
  'ch03.s02.old-manor': [...chapterThree.story.s02Opening, ...chapterThree.story.s02Exterior],
  'ch03.s03.three-windows': [...chapterThree.story.s03Opening, ...chapterThree.story.s03Corridor],
  'ch03.s04.unusual-details': [...chapterThree.story.s04Opening, ...chapterThree.story.s04Inspection],
  'ch03.s05.roylott-room': [...chapterThree.story.s05Opening, ...chapterThree.story.s05Exit],
  'ch03.s06.before-nightfall': [...chapterThree.story.s06Opening]
};
const anchors = {
  'ch03.s01.arrival-leatherhead':['ch03.s01.driver.path'],
  'ch03.s02.old-manor':['ch03.s02.holmes.safety','ch03.s02.helen.repairs'],
  'ch03.s03.three-windows':['ch03.s03.helen.map','ch03.s03.holmes.shutter-result','ch03.s03.narration.entry'],
  'ch03.s04.unusual-details':['ch03.s04.helen.ventilator-date','ch03.s04.narration.question'],
  'ch03.s05.roylott-room':['ch03.s05.helen.cat-in-safe','ch03.s05.helen.animals','ch03.s05.narration.chair-limit','ch03.s05.watson.lash-answer'],
  'ch03.s06.before-nightfall':['ch03.s06.narration.crown']
};
const sceneCaptions = [
  ['Leatherhead · Surrey','The journey','The road led us away from the station.'],
  ['Stoke Moran','The meeting','Helen was waiting for us.'],
  ['Stoke Moran · The lawn','From outside','We stopped to look at the house.'],
  ['Stoke Moran · The middle room','Inside the house','Holmes looked carefully around the room.'],
  ['Stoke Moran · The next room','A closer look','What could we learn from the room?'],
  ['Stoke Moran · The lawn','The plan','It was time to decide what to do next.']
];
const sceneTitles = new Map(chapterThree.sceneIds.map(id => [id, chapterThree.scenes[id].title]));
const artByScene = new Map(chapterThree.sceneArt.map(item => [item.sceneId, `/${item.source}`]));
const approvedAlt = {
  'ch03.s01.arrival-leatherhead':'Holmes and Watson ride in a trap along a spring country lane. The driver points towards a distant house among trees.',
  'ch03.s02.old-manor':'Helen meets Holmes and Watson beside the occupied wing of Stoke Moran. Scaffolding stands against the end wall.',
  'ch03.s03.three-windows':'Holmes, Watson, and Helen stand on the lawn before the occupied wing, with three windows facing them.',
  'ch03.s04.unusual-details':'Holmes examines the bell rope in Julia’s room while Watson and Helen watch.',
  'ch03.s05.roylott-room':'Holmes examines the furnishings in Dr Roylott’s plain bedroom while Watson and Helen observe.',
  'ch03.s06.before-nightfall':'Holmes speaks with Helen on the lawn while Watson watches; Stoke Moran stands behind them.'
};
const responseKey = 'ch03.s02.choice-group.helen-response';
const responseGroup = chapterThree.dialogueChoiceGroups[responseKey];
function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function appendStoryBlock(story, block, onStoryEvent) {
  const paragraph = node('p', undefined, block.type === 'line' ? 'story-line dialogue' : 'story-narration');
  paragraph.dataset.contentId = block.id;
  if (block.speaker) {
    const speaker = node('strong', block.speaker, 'speaker');
    paragraph.append(speaker, document.createTextNode(' '));
  }
  paragraph.append(document.createTextNode(block.text));
  attachAudioControl(paragraph, block.text);
  story.append(paragraph);
  onStoryEvent(block.id);
  return paragraph;
}

export function mountChapterThree(root, storage, initialCheckpoint, histories = {}, { initialSaveFailed = false, teacherMode = false } = {}) {
  if (!(root instanceof HTMLElement)) throw new TypeError('Chapter III production renderer needs a root element.');
  stopSceneAudio();
  let checkpoint = validateChapterThreeCheckpoint(initialCheckpoint);
  if (!checkpoint) throw new TypeError('Chapter III checkpoint is invalid.');

  root.className = 'ch03-production';
  const {actions:headerActions, teacher:teacherButton, restart:restartButton, badge} = chapterHeader('ch03');
  const back = node('a', 'Return to Chapter II', 'mini-btn');
  back.href = chapterUrl('ch02');
  headerActions.append(back);
  const {fill,stage,heading:sceneTitle,panel,progress,story,footnote,caption} = storyPage(root,'The House of Secrets');
  const image = node('img',undefined,'scene-art art-window');
  image.alt = '';
  stage.append(image);
  const teacherNote = node('aside', undefined, 'teacher');
  const expand = node('button',undefined,'mini-btn expand-room');
  expand.type = 'button';
  const reflection = node('details');
  reflection.append(node('summary','Compare your notes'),
    node('p','What did you see? What did someone tell you? What still needs a test?'),
    node('p','Try saying “I saw …”, “Helen said …” and “I still need to check …”.'));
  const exploration = node('section',undefined,'field-notes');
  const field = node('div');
  exploration.append(expand, field, reflection);
  const interaction = node('section', undefined, 'story-copy story-actions');
  interaction.setAttribute('aria-live', 'polite');
  panel.append(story, teacherNote, interaction, footnote);
  root.append(exploration);

  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/src/view/ch03-production.css';
  document.head.append(sheet);
  const prompts = [
    'Ask learners to describe one thing Watson can see on the journey.',
    'Ask who is speaking. Which words describe a fact and which express a belief?',
    'Ask learners to point to the main house. Which facts come from Helen’s account?',
    'Invite learners to give directions using above, beside and near. What would they need to test?',
    'Ask learners to sort what Watson sees, what he hears and what he still needs to check.',
    'Ask learners to name one question that is still open.'
  ];
  const vocabulary = [
    ['stile','gables'], ['scaffolding'], ['shutters','hinges'], ['ventilator'], ['safe','lash'], []
  ];
  function updateTeacher() {
    const index = chapterThree.sceneIds.indexOf(checkpoint.sceneId);
    teacherButton.textContent = 'Teacher Mode: ' + (teacherMode ? 'ON' : 'OFF');
    teacherButton.setAttribute('aria-pressed', String(teacherMode));
    const text = story.textContent.toLowerCase();
    const definitions = vocabulary[index].filter(word => text.includes(word)).map(word =>
      Object.entries(chapterThree.teacherVocabulary).find(([key]) => key.endsWith('.' + word))?.[1]
    ).filter(Boolean);
    renderTeacherNote(teacherNote, teacherMode, [prompts[index], ...definitions].join(' '));
  }
  teacherButton.addEventListener('click', () => {
    teacherMode = !teacherMode;
    updateTeacher();
    persist();
  });

  function resizeRoom(wide) {
    exploration.classList.toggle('is-large', wide);
    expand.textContent = wide ? 'Return to the standard view' : 'Enlarge investigation view';
    expand.setAttribute('aria-pressed', String(wide));
  }
  expand.addEventListener('click', () => {
    resizeRoom(!exploration.classList.contains('is-large'));
    expand.scrollIntoView({ block:'start' });
  });
  // Keep the notebook independent of story progress, even after a failed save.
  let notebook;
  const journal=caseJournal(3,()=>({storage,current:checkpoint,histories,teacher:teacherMode}));
  const readingSheet = node('link');
  readingSheet.rel = 'stylesheet';
  readingSheet.href = '/src/view/room-reading.css';
  document.head.append(readingSheet);
  function offerReading(parent, fromFile = false) {
    const stage = readingStage(checkpoint);
    if (!stage) return;
    const label = fromFile ? 'Watson’s notebook · Unusual Details'
      : stage === 1 ? 'Note my first idea' : 'Find the evidence';
    const trigger = node('button',label,'mini-btn ink-entry');
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup','dialog');
    const warning = node('p',undefined,'instruction');
    warning.hidden = true;
    warning.setAttribute('role','status');
    trigger.onclick = async () => {
      if (trigger.disabled) return;
      trigger.disabled = true;
      warning.hidden = true;
      try {
        const {openReading} = await import('./room-reading.js');
        if (!trigger.isConnected || readingStage(checkpoint) !== stage) return;
        notebook ??= openNotebook(storage);
        openReading({ root, book:notebook, stage, teacherMode, trigger, clues:checkpoint.clues,
          start:fromFile ? 'My notes' : undefined,
          onClose() {
            if (notebook.dirty) {
              warning.textContent = 'Notebook changes are not saved. Open your notes to try again.';
              warning.hidden = false;
            }
          }
        });
      } catch {
        warning.textContent = 'The notebook could not open. You can keep reading.';
        warning.hidden = false;
      } finally { trigger.disabled = false; }
    };
    parent.append(trigger,warning);
  }
  setupCaseFile({
    journal, stop:stopSceneAudio,
    readState:()=>({chapterId:'ch03', sceneId:checkpoint.sceneId, clues:checkpoint.clues, chapters:histories}),
    extraNotes:list=>offerReading(list,true)
  });
  restartButton.addEventListener('click', () => {
    const confirmed = window.confirm('Restart Chapter III? This clears Chapter III progress and its evidence. Your saved notebook will be set aside. Chapter I and II records will remain.');
    if (!confirmed) return;
    const fresh = createChapterThreeCheckpoint();
    if (!persistChapterThreeCheckpoint(storage, fresh)) {
      window.alert('Chapter III could not be restarted because the save could not be updated.');
      return;
    }
    notebook ??= openNotebook(storage);
    let restoreNotebook = () => true;
    if (!notebook.warning && notebook.archive(undo => { restoreNotebook = undo; })) {
      // Do not mix the previous reader’s entries into a new investigation.
      if (persistChapterThreeCheckpoint(storage, checkpoint, teacherMode)) {
        window.alert('The notebook could not be set aside. Your chapter was kept. Check storage and other tabs before trying again.');
        return;
      }
      window.alert('The chapter restarted but your earlier notebook could not be set aside.');
    }
    if (!journal.restart()) {
      const restored = restoreNotebook();
      if (!persistChapterThreeCheckpoint(storage,checkpoint,teacherMode) || !restored)
        window.alert('Some changes could not be undone. Check your saved chapter and notes before continuing.');
      return;
    }
    checkpoint = fresh;
    showSaveResult(true);
    mountScene();
  });

  const showSaveResult = createSaveNotice(progress, persist);
  function persist() {
    const safe = validateChapterThreeCheckpoint(checkpoint);
    if (!safe) throw new Error('Invalid Chapter III checkpoint.');
    // Keep a valid in-memory position even when browser storage is full.
    checkpoint = safe;
    return showSaveResult(persistChapterThreeCheckpoint(storage, safe, teacherMode));
  }
  function reveal(blockId) {
    const event = chapterThree.evidenceEvents.find(item => item.sourceBlockId === blockId);
    if (!event) return;
    const runtime = dispatchChapterThreeEvidence({
      chapterId:'ch03', sceneId:checkpoint.sceneId, clues:checkpoint.clues
    }, event.id);
    checkpoint.clues = runtime.clues;
  }

  function goTo(sceneId, phaseIndex) {
    const sameScene = checkpoint.sceneId === sceneId;
    checkpoint = { ...checkpoint, sceneId, resume:{
      sceneId, phaseIndex, lastCompletedStoryBlockId:anchors[sceneId][phaseIndex],
      explorationState:sameScene ? checkpoint.resume.explorationState : { version:1, exploredIds:[], responses:[] }
    }};
    mountScene(true, !sameScene);
  }

  function visibleBlocks(sceneId, activityDone) {
    const all = sceneBlocks[sceneId];
    const end = all.findIndex(block => block.id === checkpoint.resume.lastCompletedStoryBlockId);
    const blocks = all.slice(0, end + 1);
    if (sceneId === 'ch03.s02.old-manor' && checkpoint.resume.phaseIndex === 1) {
      const option = responseGroup.choices.find(item => item.id === checkpoint.choices[responseKey]);
      if (option) {
        const stem = responseKey + '.' + option.id.split('.').at(-1);
        blocks.splice(chapterThree.story.s02Opening.length, 0,
          { id:stem + '.watson', type:'line', speaker:'Watson', text:option.text },
          { id:stem + '.helen-reply', type:'line', speaker:'Helen', text:option.reply });
      }
    }
    if (activityDone && sceneId === 'ch03.s05.roylott-room') blocks.push(...chapterThree.story.s05Exit);
    // Earlier v3 saves sometimes stopped at the activity instead of the corridor.
    if (activityDone && sceneId === 'ch03.s03.three-windows' && checkpoint.resume.phaseIndex === 1) {
      blocks.push(...chapterThree.story.s03Corridor);
    }
    return blocks;
  }

  function action(label, handler) {
    const control = node('button', label, label.startsWith('“') ? 'choice' : 'action');
    control.type = 'button';
    control.addEventListener('click', handler);
    interaction.append(control);
    return control;
  }

  function nextScene() {
    const next = chapterThree.sceneIds[chapterThree.sceneIds.indexOf(checkpoint.sceneId) + 1];
    if (next) return goTo(next, 0);
    checkpoint.completed = true;
    mountScene(true, false);
  }

  function recordActivity(activity, value) {
    checkpoint.activityState[activity.id] = value;
    goTo(checkpoint.sceneId, anchors[checkpoint.sceneId].length - 1);
  }

  function showFieldTask(activity, sceneId, phase) {
    exploration.hidden = false;
    const jump = action('Open Watson’s field notes', () => {
      field.querySelector('h2').focus({preventScroll:true});
      exploration.scrollIntoView({block:'start'});
    });
    jump.setAttribute('aria-controls','field-title');
    mountFieldNotes(field, {
      sceneId, phase, image:explorationMasters[sceneId], activity,
      initial:checkpoint.resume.explorationState.field,
      save(draft) {
        checkpoint.resume.explorationState.field = draft;
        persist();
      },
      finish(value) { recordActivity(activity,value); }
    });
  }

  function renderActivity(activity, result) {
    if (checkpoint.completed) {
      interaction.append(node('p', 'Chapter III ends before the night watch.', 'instruction'));
      const next = node('a','Continue to Chapter IV · The Night Watch','mini-btn');
      next.href = chapterUrl('ch04');
      interaction.append(next);
      return;
    }
    if (result) {
      const choice = activity.choices.find(item => item.id === result.choiceId);
      const skipped = fieldTasks[checkpoint.sceneId] ? 'You skipped the activity. You can keep reading.' : activity.skipOutcome;
      interaction.append(node('p', result.status === 'skipped' ? skipped : choice.feedback || choice.reply, 'instruction'));
      if (activity.revisable) {
        action('Choose another question', () => {
          delete checkpoint.activityState[activity.id];
          mountScene(true, false);
        });
      }
      action('Continue', nextScene);
      return;
    }
    interaction.append(node('p', activity.prompt, 'instruction'));
    const feedback = node('p', '', 'instruction');
    feedback.setAttribute('role','status');
    feedback.hidden = true;
    for (const option of activity.choices) {
      const button = action(option.text, () => {
        if (!option.accepted) {
          feedback.hidden = false;
          feedback.textContent = option.feedback;
          return;
        }
        recordActivity(activity,{ status:'accepted', choiceId:option.id });
      });
      button.dataset.choiceId = option.id;
    }
    if (activity.skipAllowed) action('Skip activity', () => recordActivity(activity,{ status:'skipped' }));
    interaction.append(feedback);
  }

  function mountScene(changed = false, entering = true) {
    stopSceneAudio();
    const { sceneId, resume } = checkpoint;
    const phase = resume.phaseIndex;
    const index = chapterThree.sceneIds.indexOf(sceneId);
    const activity = Object.values(chapterThree.activities).find(item => item.sceneId === sceneId);
    const state = activity && checkpoint.activityState[activity.id];
    const result = ['accepted','skipped'].includes(state?.status) ? state : null;
    progress.textContent = 'Chapter III · Scene ' + (index + 1) + '/6';
    caption(sceneTitles.get(sceneId), ...sceneCaptions[index]);
    if (entering) {
      image.src = artByScene.get(sceneId);
      image.alt = approvedAlt[sceneId];
      story.replaceChildren();
    }

    // Only newly appended story blocks on a player action can grant evidence.
    // A restore uses the same block list, without re-playing any event.
    const shown = new Set(Array.from(story.children, item => item.dataset.contentId));
    let firstNew;
    for (const block of visibleBlocks(sceneId, result)) {
      if (shown.has(block.id)) continue;
      const paragraph = appendStoryBlock(story, block, changed ? reveal : () => {});
      firstNew ??= paragraph;
    }
    fill.style.width = ((index + 1) / 6 * 100) + '%';
    updateTeacher();
    if (entering) {
      resizeRoom(false);
      reflection.open = false;
    }
    exploration.hidden = true;
    field.replaceChildren();
    interaction.replaceChildren();
    if (index === 0) {
      action('Continue to the house', nextScene);
    } else if (index === 1 && phase === 0) {
      interaction.append(node('p', 'Choose Watson’s response.', 'instruction'));
      for (const option of responseGroup.choices) action(option.text, () => {
        checkpoint.choices[responseKey] = option.id;
        goTo(sceneId, 1);
      });
    } else if (index === 2 && phase === 0) {
      action('Continue to the shutter test', () => goTo(sceneId, 1));
    } else if (index === 4 && phase < 3) {
      action(['Continue to the saucer','Continue to the chair','Continue to the lash'][phase], () => goTo(sceneId, phase + 1));
    } else {
      if (!result && fieldTasks[sceneId]?.phase === phase) showFieldTask(activity,sceneId,phase);
      else renderActivity(activity, result);
    }
    if (index === 3 && result?.status !== 'skipped') offerReading(interaction);
    if (index===4 && result?.status==='accepted') journal.offer(interaction,'Check Helen’s memory','Investigate');
    if (index===5 && !checkpoint.completed) journal.offer(interaction,'Write a letter to myself','Signal');
    if (changed) persist();
    badge.textContent = String(checkpoint.clues.length);
    const focus = entering ? sceneTitle : firstNew || interaction.firstElementChild;
    if (focus) {
      focus.tabIndex = -1;
      focus.focus();
      if (entering) window.scrollTo({ top:0, behavior:'instant' });
    }
  }

  mountScene();
  if (initialSaveFailed) showSaveResult(false);
  return { stop:stopSceneAudio, get checkpoint() { return checkpoint; } };
}
