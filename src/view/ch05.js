import { chapterUrl } from './classroom-entry.js';
import { storyPage } from './story-page.js';
import { caseJournal } from './journal-entry.js';
import { movableOrder, changeOrder } from './movable-order.js';
import { chapterHeader } from './chapter-menu.js';
import { firstScenes, timeline, prompts, compare, recap } from '../content/ch05.js';
import { restoreFinal, finalKey, inOrder, accountReady } from '../engine/ch05.js';
import { watchNotes } from '../engine/ch04.js';
import { createSaveNotice } from './save-notice.js';
import { renderTeacherNote } from '../teacher/teacher-mode.js';
import { setupCaseFile } from './evidence-board.js';
import { stopSceneAudio, attachAudioControl } from '../audio/audio-player.js';

function add(parent,tag,text='',style=''){
  const node=document.createElement(tag);
  node.className=style;
  node.textContent=text;
  parent.append(node);
  return node;
}
function button(parent,label,fn,style='mini-btn'){
  const control=add(parent,'button',label,style);
  control.type='button';
  control.onclick=fn;
  return control;
}

const finalCaptions = [
  ['A moment to think','I tried to remember the order of events.'],
  ['My notes','What could I be sure of?'],
  ['Inside the room','I followed Holmes.'],
  ['A conversation','I listened as Holmes explained the case.'],
  ['The Baker Street Cases','I closed my notebook.']
];

export function mountChapterFive(root,storage,{rehearsal,histories,watch,teacherMode}){
  const mode=rehearsal ? new URLSearchParams(location.search).get('listen') : null;
  const listening=mode==='review' || mode==='confirmed';
  const key=finalKey(rehearsal);
  let raw;
  if(!listening){
    try { raw=JSON.parse(storage.getItem(key)); } catch {}
  }
  let state=restoreFinal(raw,watch?.teacher ?? teacherMode);
  const school=storage.school;
  if(school){
    const original=school.original;
    // A legacy submitted flag never opens the door in a school attempt.
    if(original){
      state.answers=[...original.answers];
      state.submitted=true;
      state.index=Math.max(2,state.index);
      if(!inOrder(state.order))state.skipped=true;
    }else{
      state.submitted=false;
      state.index=Math.min(1,state.index);
    }
  }
  const css=add(document.head,'link');
  css.rel='stylesheet';
  css.href='/src/view/ch05.css';
  root.className='ch03-production night-watch final-case';
  document.title='The Final Deduction · The Baker Street Cases';
  const {actions:controls, teacher, restart, badge}=chapterHeader('ch05',{rehearsal});
  teacher.onclick=()=>{state.teacher=!state.teacher;teach();save();};
  let explanation;
  const journal=caseJournal(5,()=>({storage,current:state,histories,teacher:state.teacher,watch,explanation}));
  setupCaseFile({
    journal:rehearsal ? null : journal,
    stop:stopSceneAudio,
    readState:()=>({
      chapterId:'ch05', chapters:rehearsal ? {} : histories,
      watchNotes:watch ? watchNotes(watch) : [], account:accountNotes()
    }),
    afterRecords:showRecap
  });
  restart.onclick=()=>{
    if(!confirm('Restart Chapter V? Your earlier chapters will stay as they are.'))return;
    if(!rehearsal&&!journal.restart())return;
    state=restoreFinal(null,state.teacher);
    render();
  };
  if(listening)add(controls,'a','Back to voice choices','mini-btn').href='/previews/dabing-V.html';
  else add(controls,'a','Return to Chapter IV','mini-btn').href=chapterUrl('ch04')+(rehearsal?'&devProduction=ch04&rehearsal=1':'');
  const {fill,stage,heading,panel,progress,story,footnote,caption}=storyPage(root,'The Final Deduction');
  stage.classList.add('night-stage');
  const report=createSaveNotice(progress,save);
  let previewIndex;
  if(mode==='confirmed')add(panel,'p','Selected recordings · Progress is not saved.','instruction');
  if(mode==='review'){
    const message=add(panel,'p','Loading voice review…','instruction');
    message.setAttribute('role','status');
    previewIndex=import('../audio/ch05-review.js')
      .then(module=>module.reviewIndex(storage,message))
      .catch(()=>{
        message.textContent='Audio preview unavailable. You can still read.';
        return null;
      });
  }
  panel.append(story);
  const guide=add(panel,'aside','','teacher');
  const task=add(panel,'section','','story-copy night-task');
  const nav=add(panel,'nav');
  nav.setAttribute('aria-label','Chapter navigation');
  panel.append(footnote);
  function accountNotes(){
    if(state.index<1)return [];
    return prompts.flatMap(([label,options],i)=>{
      const answer=state.answers[i];
      if(!Number.isInteger(answer))return [];
      return [{
        id:'ch05.account.'+i, sourceSceneId:'ch05.s02', boardType:'account',
        title:['My working idea','The fact I chose','My open question'][i],
        playerLabel:state.submitted ? 'Submitted' : 'Draft',
        description:label+' '+options[answer], origin:'Chapter V · My account'
      }];
    });
  }
  function showRecap(parent){
    const summary=add(parent,'details','','case-recap');
    summary.open=true;
    add(summary,'summary','The case so far');
    for(const [label,text] of recap){
      const row=add(summary,'article');
      add(row,'b',label);
      add(row,'p',text);
    }
  }
  let scene,revision=0;
  function save(){
    badge.textContent=String(accountNotes().length);
    if(listening)return true;
    try{storage.setItem(key,JSON.stringify(state));return report(true);}
    catch{return report(false);}
  }
  function teach(){
    teacher.textContent='Teacher Mode: '+(state.teacher?'ON':'OFF');
    teacher.setAttribute('aria-pressed',String(state.teacher));
    renderTeacherNote(guide,state.teacher,scene?.teacher);
  }
  function go(index){state.index=index;render();}
  function orderTask(){
    add(task,'h3','Rebuild the night','overline');
    add(task,'p','What happened first? Put my four observations in order. You can check the Case File.');
    const line=add(task,'ol');
    line.setAttribute('aria-live','polite');
    const shuffled=[2,0,3,1];
    const tiles=shuffled.map(n=>button(task,timeline[n],()=>{
      state.order.push(n);
      save();
      refresh();
      (tiles.find(b=>!b.disabled) || (inOrder(state.order)?forward:reset)).focus();
    },'choice'));
    const feedback=add(task,'p','','instruction');
    feedback.setAttribute('role','status');
    const reset=button(task,'Try again',()=>{
      state.order=[];state.skipped=false;state.submitted=false;
      save();refresh();tiles[0].focus();
    });
    const forward=button(nav,'',()=>{state.skipped=!inOrder(state.order);go(1);});
    function refresh(){
      movableOrder(line,state.order,timeline,(from,to)=>{
        changeOrder(state.order,from,to);
        save();refresh();
        line.children[to].querySelector('button')?.focus();
      });
      tiles.forEach((b,i)=>b.disabled=state.order.includes(shuffled[i]));
      const ok=inOrder(state.order);
      reset.hidden=!state.order.length;
      forward.textContent=ok?'Continue':'Skip activity';
      forward.className=ok?'action':'mini-btn';
      feedback.textContent=ok?'Yes. The whistle and the match came together.':
        state.order.length===4?'Check the order in your Case File. Which sound came after the blows stopped?':'';
    }
    refresh();
  }
  function select(label,values,selected,onchange){
    const group=add(task,'label',label);
    const field=add(group,'select');
    add(field,'option','Choose …').value='';
    values.forEach((text,i)=>add(field,'option',text).value=i);
    field.value=selected??'';
    field.onchange=()=>{onchange(field.value===''?null:Number(field.value));save();};
    return group;
  }
  function account(){
    add(task,'h3','My working idea','overline');
    if(state.submitted){
      prompts.forEach(([label,options],i)=>add(task,'p',label+' '+options[state.answers[i]],'night-note'));
      add(task,'p',compare(state.answers));
      button(task,'Edit my account',()=>{state.submitted=false;render();});
      button(nav,'Open the door',()=>go(2),'action');
      return;
    }
    add(task,'p','Choose an idea, a fact and a question. You can change your answer before opening the door.');
    button(nav,'← Back',()=>go(0));
    if(school){
      prompts.forEach(([label,values],i)=>select(label,values,state.answers[i],value=>{state.answers[i]=value;}));
      school.finalTask(task,nav,save);
      return;
    }
    const submit=button(nav,'Submit my account',async()=>{
      if(!accountReady(state))return;
      submit.disabled=true;
      const before=revision;
      if(!rehearsal)await journal.seal();
      if(before!==revision||!accountReady(state))return;
      state.submitted=true;render();
    },'action');
    submit.disabled=!accountReady(state);
    prompts.forEach(([label,values],i)=>select(label,values,state.answers[i],value=>{
      state.answers[i]=value;
      submit.disabled=!accountReady(state);
    }));
  }
  function reflect(language){
    add(task,'h3','Case closed','overline');
    add(task,'p','Compare your idea with Holmes’s explanation. Which fact changed your mind?');
    add(task,'p',prompts[0][1][state.answers[0]],'night-note');
    add(task,'p','Optional English practice · How do we know each fact?');
    const labels=['Report','Inference','Observation'];
    language.forEach(([sentence,type,reason],i)=>{
      const group=select(sentence,labels,state.language[i],value=>{state.language[i]=value;update();});
      const hint=add(group,'span','','instruction');
      hint.setAttribute('role','status');
      function update(){
        const answer=state.language[i];
        hint.textContent=answer===null?'':(labels[answer]===type?'Yes. ':'Think again. ')+reason;
      }
      update();
    });
    add(task,'p','Story note · The snake and its behaviour are part of this mystery. Do not use the story as a science lesson.','instruction');
    button(nav,'← Read the explanation again',()=>go(3));
    if(!school)button(nav,'Review my account',()=>go(1));
  }
  async function render(){
    stopSceneAudio();
    const version=++revision;
    if(school?.original&&state.index<2)state.index=2;
    const i=state.index;
    if(school){task.onchange=null;school.refresh=null;}
    story.replaceChildren();task.replaceChildren();nav.replaceChildren();
    task.hidden=false;
    save();
    let ending;
    if(i>=2){
      if(!state.submitted || !accountReady(state) || (school&&!school.original))return go(1);
      try{ending=await import('../content/ch05-ending.js');}
      catch{
        if(version!==revision)return;
        add(task,'p','The next page could not load. Your account is still here.');
        button(nav,'Try again',render);
        button(nav,'Back to my account',()=>go(1));
        return;
      }
      if(version!==revision)return;
    }
    explanation=i>=3 ? ending.lastScenes[1] : undefined;
    scene=i<2?firstScenes[i]:ending.lastScenes[i-2];
    progress.textContent='Chapter V · Scene '+(i+1)+'/5';
    fill.style.width=(i+1)*20+'%';
    stage.replaceChildren();
    const picture=add(stage,'img','','art-window');
    stage.hidden=false;
    picture.onerror=()=>{if(picture.parentNode===stage)stage.hidden=true;};
    picture.alt=scene.art.alt;
    picture.src=scene.art.src;
    caption(scene.title,scene.place,...finalCaptions[i]);
    for(const block of scene.blocks){
      const speech=block.speaker!=='Narrator';
      const p=add(story,'p','',speech?'story-line dialogue':'story-narration');
      p.dataset.contentId=block.id;
      if(speech)add(p,'strong',block.speaker,'speaker');
      p.append(block.text);
      attachAudioControl(p,block.text,undefined,previewIndex);
    }
    teach();
    if(i===0)orderTask();
    else if(i===1)account();
    else if(i===4)reflect(ending.language);
    else{
      task.hidden=true;
      if(i!==2||!school)button(nav,'← Back',()=>go(i-1));
      button(nav,i===2?'Read Holmes’s explanation':'Close the case',()=>go(i+1),'action');
    }
    if(!rehearsal&&i===1)journal.offer(task,state.submitted?'Read my report':'Add my investigation report','Report');
    if(school?.original&&i>=2){
      button(nav,'My original deduction · My reflection',e=>school.overview(e.currentTarget));
      button(nav,'Preview my PDF',e=>school.preview(e.currentTarget));
    }else if(!rehearsal&&i>=3)journal.offer(nav,'Compare my report','Report');
    heading.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  }
  render();
}
