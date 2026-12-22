import { chapterUrl } from './classroom-entry.js';
import { storyPage } from './story-page.js';
import { caseJournal } from './journal-entry.js';
import { movableOrder, changeOrder } from './movable-order.js';
import { chapterHeader } from './chapter-menu.js';
import { nightWatch } from '../content/ch04.js';
import { newWatch, restoreWatch, nightKey, watchNotes, ordered } from '../engine/ch04.js';
import { attachAudioControl, stopSceneAudio } from '../audio/audio-player.js';
import { createWatchPlayer } from '../audio/night-watch.js';
import { renderTeacherNote } from '../teacher/teacher-mode.js';
import { setupCaseFile } from './evidence-board.js';
import { createSaveNotice } from './save-notice.js';

function add(parent,tag,text='',style=''){
  const node = document.createElement(tag);
  node.className = style;
  node.textContent = text;
  parent.append(node);
  return node;
}
function button(parent,text,action,style='mini-btn'){
  const control = add(parent,'button',text,style);
  control.type = 'button';
  control.onclick = action;
  return control;
}

// Only the explicit listening route reads the author's local A/B selections.
async function chosenTakes(storage, message){
  const byId = new Map();
  try{
    const response = await fetch('/artifacts/m17-1-voice-pilot/manifest.json');
    if(!response.ok)throw Error('Missing pilot');
    const recordings = await response.json();
    for(const block of nightWatch[0].blocks){
      const choice = storage.getItem('m17-pilot-'+block.id);
      if(choice!=='A' && choice!=='B')continue;
      const file = 'artifacts/m17-1-voice-pilot/'+block.id+'__'+choice+'.mp3';
      const match = recordings.find(r=>r.id===block.id && r.variant===choice &&
        r.sourceText===block.text && r.file===file);
      if(match)byId.set(block.id,{audioMomentId:block.id,text:block.text,audioPath:'/'+file});
    }
    message.textContent = byId.size ? 'Audio preview · '+byId.size+' of 3 recordings selected. Progress is not saved.'
      : 'No recordings selected in this browser. Choose A or B on the listening page.';
    return {byId};
  }catch{
    message.textContent='Audio preview unavailable. You can still read the scene.';
    return null;
  }
}

const watchCaptions = [
  'From the inn we could see the house.',
  'My thoughts went back to the middle room.',
  'We kept our eyes on the house.',
  'We waited in silence.',
  'I watched and listened.',
  'Everything happened so quickly.',
  'We stood in the corridor.',
  'I looked back at my notes.'
];

export function mountChapterFour(root,storage,{rehearsal,histories,teacherMode}){
  const mode = rehearsal ? new URLSearchParams(location.search).get('listen') : null;
  const listening = mode==='1' || mode==='confirmed' || mode==='review';
  const key = nightKey(rehearsal);
  let state;
  try { state = listening ? newWatch(teacherMode) : restoreWatch(JSON.parse(storage.getItem(key)),teacherMode); }
  catch { state = newWatch(teacherMode); }

  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/src/view/ch04.css';
  document.head.append(sheet);
  document.title = 'The Night Watch · The Baker Street Cases';
  root.className = 'ch03-production night-watch';
  const {actions:tools, teacher, restart, badge} = chapterHeader('ch04',{rehearsal,stopExtra:()=>player.stop()});
  teacher.onclick = ()=>{
    state.teacher = !state.teacher;
    teach();
    persist();
  };
  const journal=caseJournal(4,()=>({storage,current:state,histories,teacher:state.teacher,stop:player.stop}));
  setupCaseFile({
    journal:rehearsal ? null : journal,
    stop:()=>{ player.stop(); stopSceneAudio(); },
    readState:()=>({chapterId:'ch04',chapters:rehearsal ? {} : histories,watchNotes:watchNotes(state)})
  });
  if(listening)restart.remove();
  else restart.onclick=()=>{
    if(!confirm('Restart Chapter IV and clear its notes? Earlier chapters will stay as they are.'))return;
    if(!rehearsal&&!journal.restart())return;
    state = newWatch(state.teacher);
    render();
  };
  if(!rehearsal){
    add(tools,'a','Return to Chapter III','mini-btn').href=chapterUrl('ch03');
  }
  else if(mode==='review' || mode==='confirmed')add(tools,'a','Back to voice choices','mini-btn').href='/previews/dabing-IV.html';
  else if(listening)add(tools,'a','Back to voice choices','mini-btn').href='/previews/hlasy-IV.html';
  else add(tools,'span','Author preview','instruction');

  const {fill,stage,heading,panel,progress,story,footnote,caption}=storyPage(root,'The Night Watch');
  stage.classList.add('night-stage');
  const report = createSaveNotice(progress,persist);
  let previewIndex;
  if(mode==='confirmed')add(panel,'p','Selected recordings · Progress is not saved.','instruction');
  if(mode==='1'){
    const message = add(panel,'p','Loading your choices…','instruction');
    message.setAttribute('role','status');
    previewIndex = chosenTakes(storage,message);
  }
  if(mode==='review'){
    const message = add(panel,'p','Loading voice review…','instruction');
    message.setAttribute('role','status');
    previewIndex = import('../audio/ch04-review.js')
      .then(module => module.reviewIndex(storage,message))
      .catch(() => {
        message.textContent = 'Audio preview unavailable. You can still read.';
        return null;
      });
  }
  panel.append(story);
  const sounds = add(panel,'div','','night-sounds');
  const clips = add(sounds,'div');
  const stop = button(sounds,'Stop sound',()=>{
    player.stop();
    clips.querySelector('button')?.focus();
  });
  const status = add(sounds,'div','','instruction');
  status.setAttribute('role','status');
  const player = createWatchPlayer((text,playing)=>{
    status.textContent = text;
    stop.hidden = !playing;
  });
  window.addEventListener('pagehide',player.stop);
  document.addEventListener('visibilitychange',()=>{ if(document.hidden)player.stop(); });
  const guide = add(panel,'aside','','teacher');
  const task = add(panel,'section','','story-copy night-task');
  const feedback = add(panel,'p','','instruction night-feedback');
  feedback.setAttribute('role','status');
  const nav = add(panel,'nav');
  nav.setAttribute('aria-label','Chapter navigation');
  panel.append(footnote);

  function notebook(parent){
    add(parent,'h2','Watson’s notebook');
    const notes = watchNotes(state);
    if(!notes.length)add(parent,'p','Your notes will appear here as you read.');
    for(const note of notes){
      const entry = add(parent,'article','','board-evidence');
      entry.dataset.sourceSceneId = note.sceneId;
      add(entry,'strong',note.title);
      add(entry,'p',note.text);
    }
  }
  function persist(){
    if(listening)return true;
    try { storage.setItem(key,JSON.stringify(state));return report(true); }
    catch { return report(false); }
  }
  function teach(){
    teacher.textContent = 'Teacher Mode: '+(state.teacher?'ON':'OFF');
    teacher.setAttribute('aria-pressed',String(state.teacher));
    renderTeacherNote(guide,state.teacher,nightWatch[state.index]?.teacher ||
      'Ask for one observation and one unanswered question. Which words show the difference?');
  }
  function advance(){
    const scene = nightWatch[state.index];
    if(!scene.question)state.answers[scene.id] = 'read';
    else state.answers[scene.id] ??= 'skip';
    state.index++;
    state.order = [];
    render();
  }
  function record(value,message){
    state.answers[nightWatch[state.index].id] = value;
    state.order = [];
    persist();
    activity();
    feedback.textContent = message;
    nav.querySelector('.action').focus();
  }
  function retry(){
    const scene = nightWatch[state.index];
    delete state.answers[scene.id];
    state.order = [];
    persist();
    activity();
    task.querySelector('button').focus();
  }
  function sequence(scene){
    const line = add(task,'ol','','instruction');
    line.setAttribute('aria-live','polite');
    const ids = [2,0,1];
    const controls = ids.map(n=>button(task,scene.order[n],()=>{
      state.order.push(n);
      if(ordered(scene,state.order))return record('ordered','That is the order I remember.');
      persist();
      refresh();
      (controls.find(b=>!b.disabled) || reset).focus();
    },'choice'));
    const reset = button(task,'Try again',retry);
    function refresh(){
      reset.hidden = !state.order.length;
      movableOrder(line,state.order,scene.order,(from,to)=>{
        changeOrder(state.order,from,to);
        if(ordered(scene,state.order))return record('ordered','That is the order I remember.');
        persist();refresh();
        line.children[to].querySelector('button')?.focus();
      });
      controls.forEach((b,i)=>b.disabled = state.order.includes(ids[i]));
      if(state.order.length===ids.length)feedback.textContent = 'Look at the first flash and the long wait. Try once more.';
    }
    refresh();
  }
  function activity(){
    badge.textContent = String(watchNotes(state).length);
    task.replaceChildren();
    nav.replaceChildren();
    feedback.textContent = '';
    const scene = nightWatch[state.index];
    if(state.index)button(nav,'← Back',()=>{
      state.index--;
      state.order = [];
      render();
    });
    if(!scene){
      notebook(task);
      add(task,'p','The door is still closed.','instruction');
      add(task,'a','Continue to Chapter V · The Final Deduction','mini-btn').href =
        chapterUrl('ch05')+(rehearsal?'&devProduction=ch05&rehearsal=1':'');
      return;
    }
    const answer = state.answers[scene.id];
    const answered = answer !== undefined;
    task.hidden = !scene.question;
    if(scene.question){
      add(task,'h3',scene.kind,'overline');
      add(task,'p',scene.question);
      if(answered){
        const note = answer==='skip' ? 'You skipped this activity.' : watchNotes(state).at(-1).text;
        add(task,'p',note,'night-note');
        button(task,'Try again',retry);
      }else if(scene.order)sequence(scene);
      else {
        const choices = scene.choices || scene.ideas.map(text=>[text,'Question added to my notebook.',true]);
        choices.forEach(([text,response,accept],i)=>{
          const b = button(task,text,()=>{
            if(accept)record(i,response);
            else feedback.textContent = response;
          },'choice');
          const mark = add(b,'span',String.fromCharCode(65+i),'n');
          mark.setAttribute('aria-hidden','true');
          b.prepend(mark);
        });
      }
    }
    if(!rehearsal&&state.index===2)journal.offer(nav,'Check the signal','Signal');
    if(!rehearsal&&state.index===5&&answered&&answer!=='skip')journal.offer(task,'Compare the sounds','Investigate');
    const skip = scene.question && !answered;
    const label = state.index === nightWatch.length-1 ? 'Read my notes' : 'Continue';
    button(nav,skip?'Skip activity':label,advance,skip?'mini-btn':'action');
  }
  function render(){
    player.stop();
    stopSceneAudio();
    const scene = nightWatch[state.index];
    const page = scene || nightWatch.at(-1);
    progress.textContent = 'Chapter IV · '+(scene?'Scene '+(state.index+1)+'/7':'End of chapter');
    fill.style.width = Math.min(100,(state.index+1)/nightWatch.length*100)+'%';
    stage.replaceChildren();
    const picture = add(stage,'img','','art-window');
    stage.classList.toggle('is-clock',!page.art);
    picture.alt = page.art?.alt || 'Three o’clock in the morning.';
    picture.onerror = ()=>{picture.hidden = true;};
    picture.src = page.art?.src || '/assets/visual/variants/scenes/night-watch/04-clock.svg';
    caption(scene?.title || 'At the door',page.time,page.place,watchCaptions[state.index]);
    story.replaceChildren();
    for(const block of scene?.blocks || []){
      const speech = block.speaker !== 'Narrator';
      const p = add(story,'p','',speech?'story-line dialogue':'story-narration');
      p.dataset.contentId = block.id;
      if(speech)add(p,'strong',block.speaker,'speaker');
      p.append(block.text);
      attachAudioControl(p,block.text,player.stop,previewIndex);
    }
    if(!scene)add(story,'p','What did I hear? What did I see? What do I still need to find out?');
    clips.replaceChildren();
    sounds.hidden = !scene?.cues;
    for(const [kind,label] of scene?.cues || []){
      button(clips,'▷ '+label,()=>{stopSceneAudio();player.play(kind,label);});
    }
    task.hidden = false;
    activity();
    teach();
    persist();
    heading.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  }
  render();
}
