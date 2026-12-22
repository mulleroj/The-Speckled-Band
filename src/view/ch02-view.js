import { caseJournal } from './journal-entry.js';
import { chapterHeader } from './chapter-menu.js';
import { caseManifest } from '../content/case.js';
import { chapterTwo, chapterTwoChallenges, chapterTwoDialogueIds } from '../content/ch02.js';
import { acquireEvidence, loadGame, persistGame, saveEnvelope, startChapter, transitionToScene, validateState } from '../engine/state.js';
import { renderTeacherNote } from '../teacher/teacher-mode.js';
import { setupCaseFile } from './evidence-board.js';
import { attachAudioControl, stopSceneAudio } from '../audio/audio-player.js';

const ids=chapterTwo.sceneIds;
const sceneArt = Object.values(caseManifest.media).filter(item => item.type === 'illustration' && item.sceneId && item.source && !item.source.startsWith('inline:'));

export function mountChapterTwo(supplied){
  let storage,storageUnavailable=false;try{storage=supplied??window.localStorage;}catch{storage={getItem:()=>null,setItem:()=>{throw new Error('Browser storage unavailable');}};storageUnavailable=true;}
  const old=loadGame(storage);const history=saveEnvelope(old).chapters;
  let state=old.chapterId==='ch02'?validateState(old):startChapter('ch02',history);
  if(!state)return;
  state.chapters=history;
  const el=id=>document.getElementById(id);
  const journal=caseJournal(2,()=>({storage,current:state,histories:state.chapters,teacher:state.teacher}));
  const caseFile=setupCaseFile({journal,readState:()=>state,stop:stopSceneAudio});
  const save=()=>{const ok=persistGame(storage,state);storageUnavailable=!ok;return ok;};
  const navigateToChapter=chapterId=>{const query=new URLSearchParams(window.location.search);query.set('chapter',chapterId);window.location.search=`?${query.toString()}`;};
  const developerBridgeEnabled=()=>['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)&&new URLSearchParams(window.location.search).get('devPreview')==='ch03';

  const continueCase=()=>{
    if(!save()){render();return;}
    stopSceneAudio();
    navigateToChapter('ch03');
  };
  async function openChapterThreeDeveloperPreview(){
    stopSceneAudio();
    const dialog=document.createElement('dialog');
    dialog.setAttribute('aria-label','Chapter III developer preview');
    const heading=document.createElement('h2');heading.textContent='Chapter III · Developer preview';
    const returnButton=document.createElement('button');returnButton.type='button';returnButton.textContent='Return to completed Chapter II';
    returnButton.addEventListener('click',()=>{stopSceneAudio();dialog.close();el('primaryAction').querySelector('button')?.focus();});
    const preview=document.createElement('section');preview.setAttribute('aria-label','Chapter III scene preview');
    preview.className='chapter-three-preview';preview.style.cssText='max-height:65vh;overflow:auto;padding:0 4px';
    const style=document.createElement('style');style.textContent='.chapter-three-preview{color:#f5efdf;line-height:1.65}.chapter-three-preview h1,.chapter-three-preview h2{color:#f5df9c}.chapter-three-preview .scene-art{display:block;width:100%;max-height:50vh;object-fit:contain;background:#183b37}.chapter-three-preview .story-copy,.chapter-three-preview .preview-records{max-width:70ch;margin:1rem auto;font-size:1.05rem}.chapter-three-preview .preview-records{padding:.85rem 1rem;border:1px solid #bc9a52}.chapter-three-preview .story-line{padding-left:1rem;border-left:2px solid #bc9a52}.chapter-three-preview .speaker{color:#f5df9c}.chapter-three-preview button,.chapter-three-preview .audio-playback-control{margin:.5rem .4rem .5rem 0;padding:.65rem .9rem;border:1px solid #bc9a52;border-radius:.25rem;color:#f5efdf;background:#173d38;font:600 1rem system-ui,sans-serif;cursor:pointer}.chapter-three-preview button:focus-visible,.chapter-three-preview [tabindex="-1"]:focus-visible{outline:3px solid #f5df9c;outline-offset:3px}@media(max-width:600px){.chapter-three-preview .scene-art{max-height:none}.chapter-three-preview .story-copy{font-size:1rem}}';
    dialog.append(heading,returnButton,preview,style);document.body.append(dialog);dialog.showModal();
    try{
      const {mountChapterThreeS01}=await import('./ch03-view.js');
      mountChapterThreeS01(preview);
      const sceneHeading=preview.querySelector('h1');if(sceneHeading){sceneHeading.tabIndex=-1;sceneHeading.focus();}
    }catch(error){
      const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='The Chapter III preview could not be loaded.';preview.replaceChildren(message);
      console.error(error);
    }
    dialog.addEventListener('close',()=>{stopSceneAudio();dialog.remove();});
  }
  const sceneNo=()=>ids.indexOf(state.sceneId);
  const p=text=>{const n=document.createElement('p');n.textContent=text;attachAudioControl(n,text);return n;};
  const line=(speaker,text,id=chapterTwoDialogueIds[text])=>{const n=document.createElement('div');n.className='dialogue';if(id)n.dataset.contentId=id;const b=document.createElement('b');b.textContent=speaker;n.append(b,document.createTextNode(text));attachAudioControl(n,text);return n;};
  const block=item=>{const n=item.type==='line'?line(item.speaker,item.text,chapterTwoDialogueIds[item.text]):p(item.text);if(item.type!=='line'&&chapterTwoDialogueIds[item.text])n.dataset.contentId=chapterTwoDialogueIds[item.text];return n;};
  const copy=(...groups)=>el('storyCopy').replaceChildren(...groups.flatMap(group=>Array.isArray(group)?group:[group]).map(item=>typeof item==='string'?p(item):item.type?block(item):item));
  const makeButton=(text,fn,{className='choice',number=null,disabled=false}={})=>{const b=document.createElement('button');b.type='button';b.className=className;b.disabled=disabled;if(number){const n=document.createElement('span');n.className='n';n.textContent=number;const label=document.createElement('span');label.textContent=text;b.append(n,label);}else b.textContent=text;b.addEventListener('click',fn);return b;};
  const setChoices=(...buttons)=>el('choices').replaceChildren(...buttons);
  const action=(text,fn,disabled=false)=>el('primaryAction').replaceChildren(makeButton(text,fn,{className:'action',disabled}));
  const feedback=(text,good=false)=>{const n=el('feedback');n.hidden=!text;n.className=good?'feedback good':'feedback';n.textContent=text||'';};
  const teacher=(attempted=false)=>renderTeacherNote(el('teacherNote'),state.teacher,chapterTwo.teacherNotes[ids[sceneNo()]],attempted && chapterTwo.teacherAfter[ids[sceneNo()]]);
  function header(){
    const metadata=chapterTwo.overlayCopy[state.sceneId];const title=chapterTwo.scenes[state.sceneId].title;
    el('stageEyebrow').textContent=metadata.eyebrow;el('stageTitle').textContent=title;el('stageSubtitle').textContent=metadata.subtitle;
    el('panelOverline').textContent=`Chapter II · Scene ${sceneNo()+1}/6`;el('panelTitle').textContent=title;el('stageClock').textContent=metadata.clock;
    el('stageIndex').textContent=`Chapter II · Scene ${sceneNo()+1}/6`;el('progress').style.width=`${Math.round(((sceneNo()+1)/6)*100)}%`;
    const illustration=sceneArt.find(item=>item.sceneId===state.sceneId);
    el('visualStage').className='scene art-client art-ch02'+(illustration?' art-approved art-wide-stage':'');
    el('visualStage').querySelector('.stage-art').style.setProperty('--scene-art-bg',illustration?`url("${illustration.source}")`:'none');
    el('awakeningArt').hidden=!illustration;el('prototypeArt').hidden=Boolean(illustration);
    el('awakeningArt').style.display=illustration?'':'none';el('prototypeArt').style.display=illustration?'none':'';
    if(illustration){el('awakeningArt').src=illustration.source;el('awakeningArt').alt=illustration.alt;}
    else{el('awakeningArt').removeAttribute('src');el('awakeningArt').alt='';}
  }
  function next(){const target=ids[sceneNo()+1];if(!target)return;const moved=transitionToScene(state,target);if(moved.sceneId===state.sceneId)return;state={...moved,chapters:history};save();render();window.scrollTo({top:0,behavior:'instant'});el('panelTitle').focus();}
  function grant(id){state=acquireEvidence(state,id,chapterTwo.evidenceGrants[id]);el('badge').textContent=String(state.clues.length);}
  function attempt(key,options){
    el('choices').dataset.activityId=key;el('instruction').dataset.activityId=key;
    el('choices').dataset.choiceGroupId=key;
    setChoices(...options.map((item,i)=>{const b=makeButton(item.text,()=>{state.answer=item.correct?'correct':`incorrect-${i}`;state.feedback=item.feedback;state.choices[key==='ch02.s02.hypothesis'?key:`answer.${sceneNo()}`]=item.id;save();render();el('choices').children[i]?.focus();},{number:String.fromCharCode(65+i)});b.dataset.choiceId=item.id;return b;}));
    if(state.answer){feedback(state.feedback,state.answer==='correct');teacher(true);}
  }
  function choice(group,id,feedbackText,thenRender){state.choices[group]=id;state.feedback=feedbackText;save();render();thenRender?.();if(document.activeElement===document.body)(el('choices').querySelector('button')||el('primaryAction').querySelector('button'))?.focus();}

  function render(){
    stopSceneAudio();
    const n=sceneNo();el('teacherToggle').setAttribute('aria-pressed',String(state.teacher));el('teacherToggle').textContent=`Teacher Mode: ${state.teacher?'ON':'OFF'}`;el('badge').textContent=String(state.clues.length);
    el('choices').replaceChildren();el('primaryAction').replaceChildren();feedback('');teacher(false);el('instruction').textContent='';
    switch(n){
      case 0:{
        grant('helen-wrist-marks');header();
        copy(chapterTwo.story.s01Opening);
        if(!state.choices['ch02.s01.response']){
          el('instruction').textContent='Choose how Watson responds. Helen decides what she wants to share.';
          el('choices').dataset.choiceGroupId='ch02.s01.response';setChoices(...chapterTwo.interfaceCopy.s01Choices.map((option,i)=>{const b=makeButton(option.label,()=>choice('ch02.s01.response',option.id,option.feedback,()=>el('choices').querySelector('button')?.focus()),{number:String.fromCharCode(65+i)});b.dataset.choiceId=option.id;return b;}));
        }else{
          const selected=chapterTwo.interfaceCopy.s01Choices.find(option=>option.id===state.choices['ch02.s01.response']);
          const response=selected?.reply||'';
          copy(chapterTwo.story.s01Opening,line('HELEN',response,selected?.replyId),chapterTwo.story.s01AfterChoice);
          if(state.feedback)feedback(state.feedback,true);
          el('instruction').textContent=chapterTwoChallenges.prompts.wrist;
          attempt('ch02.challenge.s01.wrist-observation',chapterTwoChallenges.wrist);
          if(state.answer){copy(chapterTwo.story.s01Opening,line('HELEN',response,selected?.replyId),chapterTwo.story.s01AfterChoice,chapterTwo.story.s01Exit);action('Continue →',next);}
        }
        teacher(Boolean(state.answer));break;
      }
      case 1:{
        header();copy(chapterTwo.story.s02Opening);el('instruction').textContent=chapterTwoChallenges.prompts.puzzle;
        attempt('ch02.s02.hypothesis',chapterTwoChallenges.puzzle);
        if(state.answer){copy(chapterTwo.story.s02Opening,chapterTwo.story.s02AfterAttempt);action('Continue →',next);}
        teacher(Boolean(state.answer));break;
      }
      case 2:{
        header();copy(chapterTwo.story.s03Opening);grant('roylott-threat');
        if(!state.choices['ch02.s03.response']){
          el('instruction').textContent='Choose Watson’s response. Neither choice changes Roylott’s actions.';
          el('choices').dataset.choiceGroupId='ch02.s03.response';setChoices(...chapterTwo.interfaceCopy.s03Choices.map((option,i)=>{const b=makeButton(option.label,()=>choice('ch02.s03.response',option.id,option.feedback,()=>el('choices').querySelector('button')?.focus()),{number:String.fromCharCode(65+i)});b.dataset.choiceId=option.id;return b;}));
        }else{
          copy(chapterTwo.story.s03Opening,chapterTwo.story.s03AfterChoice);
          if (!state.clues.includes('bent-poker')) { grant('bent-poker'); save(); }
          feedback(state.feedback,true);action('After Roylott leaves →',next);
        }
        teacher(false);break;
      }
      case 3:{
        header();copy(chapterTwo.story.s04Opening);el('instruction').textContent=chapterTwoChallenges.prompts.poker;
        attempt('ch02.challenge.s04.observation-or-proof',chapterTwoChallenges.poker);
        if(state.answer){copy(chapterTwo.story.s04Opening,chapterTwo.story.s04AfterAttempt);action('Wait for Holmes →',next);}
        teacher(Boolean(state.answer));break;
      }
      case 4:{
        grant('marriage-income');header();copy(chapterTwo.story.s05Opening);el('instruction').textContent=chapterTwoChallenges.prompts.motive;
        attempt('ch02.challenge.s05.motive-not-proof',chapterTwoChallenges.motive);
        if(state.answer==='correct'){copy(chapterTwo.story.s05Opening,chapterTwo.story.s05AfterAttempt);action('Continue →',next);
          journal.offer(el('primaryAction'),'Examine the blue sheet','Investigate');}
        teacher(Boolean(state.answer));break;
      }
      default:{
        header();copy(chapterTwo.story.s06Opening);el('instruction').textContent=chapterTwoChallenges.prompts.next;
        el('choices').dataset.choiceGroupId='ch02.s06.next-question';setChoices(...chapterTwo.interfaceCopy.s06Choices.map((option,i)=>{const b=makeButton(option.label,()=>{state.choices['ch02.s06.next-question']=option.id;state.completed=true;state.feedback='Keep your eyes open and your notes clear, Watson.';save();render();el('choices').children[i]?.focus();},{number:String.fromCharCode(65+i)});b.dataset.choiceId=option.id;return b;}));
        if(state.choices['ch02.s06.next-question']){feedback(state.feedback,true);copy(chapterTwo.story.s06Opening,chapterTwo.story.s06Departure);action('Review the Case File',caseFile.open);el('primaryAction').append(makeButton('Choose another chapter',()=>el('chapterBtn').click(),{className:'action ghost'}));if(developerBridgeEnabled())el('primaryAction').append(makeButton('Continue to Chapter III S01 · Developer preview',openChapterThreeDeveloperPreview,{className:'action ghost'}));el('primaryAction').prepend(makeButton('Continue to Chapter III →',continueCase,{className:'action'}));}
        teacher(Boolean(state.choices['ch02.s06.next-question']));break;
      }
    }
    if(storageUnavailable){const note=p('Progress is available in this tab, but the browser could not save it.');note.className='instruction';note.setAttribute('role','status');el('storyCopy').append(note);}
  }

  el('teacherToggle').onclick=()=>{state.teacher=!state.teacher;save();render();};
  chapterHeader('ch02');
  el('restartBtn').onclick=()=>{if(confirm('Restart Chapter II? Your Chapter II progress will be cleared.')&&journal.restart()){const teacherMode=state.teacher;const chapters=saveEnvelope(state).chapters;delete chapters.ch02;state=startChapter('ch02',chapters);state.teacher=teacherMode;save();render();el('panelTitle').focus();}};
  if(!persistGame(storage,state))storageUnavailable=true;
  render();
}
