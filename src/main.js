import { SAVE_KEY, freshState, loadGame, saveEnvelope, startChapter, persistGame, createChapterThreeCheckpoint, loadChapterThreeCheckpoint, persistChapterThreeCheckpoint } from './engine/state.js';
import { mountChapterOne } from './view/ch01-view.js';
import { mountChapterTwo } from './view/ch02-view.js';

import { chooseStorage, chapterUrl } from './view/classroom-entry.js';
import { journey, rememberChapter } from './engine/journey.js';

const query = new URLSearchParams(location.search);
const local = ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
const target=query.get('chapter');
const rehearsal = !query.has('attempt') && !query.has('assignment') && local && ['ch04','ch05'].includes(target)
  && query.get('devProduction')===target && query.get('rehearsal')==='1';
let storage;
try { storage=window.localStorage; } catch { storage={getItem:()=>null,setItem:()=>{throw new Error('Browser storage unavailable');}}; }
if(!rehearsal)storage=await chooseStorage(storage,query);
if(storage){
  const story=['chapter','read','attempt','assignment','pilot','devProduction'].some(key=>query.has(key));
  if(story){
    document.body.classList.remove('book-loading');
    if(!rehearsal&&!query.has('attempt')){
      // A reset on the cover must not let an old BFCache page restore the erased case.
      let before;
      window.addEventListener('pagehide',()=>{
        try{before=storage.getItem(SAVE_KEY);}catch{}
      });
      window.addEventListener('pageshow',event=>{
        if(!event.persisted||!before)return;
        try{if(before!==storage.getItem(SAVE_KEY))location.reload();}catch{}
      });
    }
    mount();
  }else{
    const {showCover}=await import('./view/book-cover.js');
    showCover(storage,query.get('cover'));
  }
}

function mount(){
const stored=rehearsal ? freshState() : loadGame(storage);
const {available,resume}=journey(storage,stored);
const requested=target || resume;
const wantsWatch=requested==='ch04';
const wantsFinal=requested==='ch05';
function chapterRoot(){
  const shell=document.querySelector('.shell');
  const root=document.createElement('div');
  const page=document.createElement('template');
  page.content.append(shell.querySelector('.progress-line'),shell.querySelector('main'));
  root.append(page);
  shell.replaceChildren(root,shell.querySelector('footer'));
  document.body.replaceChildren(shell,document.getElementById('caseDialog'));
  return root;
}
if ((requested === 'ch01' || requested === 'ch02') && stored.chapterId !== requested) {
  const next = startChapter(requested, saveEnvelope(stored).chapters);
  if (next) { next.teacher = stored.teacher; persistGame(storage, next); }
}
const active=available.has(requested) ? requested : stored.chapterId;
if(!rehearsal)rememberChapter(storage,active);
if (wantsFinal && (rehearsal || available.has('ch04'))) {
  const root = chapterRoot();
  import('./engine/ch04.js').then(async ({nightKey, restoreWatch})=>{
    let watch;
    try { watch = restoreWatch(JSON.parse(storage.getItem(nightKey(rehearsal)))); } catch {}
    if(watch?.index !== 7){
      if(!rehearsal){
        const back = document.createElement('a');
        back.href = chapterUrl('ch04');
        back.textContent = 'Finish Chapter IV first';
        root.append(back);
        return;
      }
      watch = null;
    }
    const {mountChapterFive} = await import('./view/ch05.js');
    mountChapterFive(root, storage, {rehearsal,watch,histories:saveEnvelope(stored).chapters,teacherMode:stored.teacher});
  }).catch(()=>{root.textContent='The Final Deduction could not be opened. Please reload.';});
} else if (wantsWatch && (rehearsal || available.has('ch04'))) {
  const root = chapterRoot();
  import('./view/ch04.js').then(({ mountChapterFour }) => {
    mountChapterFour(root, storage, { rehearsal, histories:saveEnvelope(stored).chapters, teacherMode:stored.teacher });
  }).catch(error => {
    root.textContent = 'The Night Watch could not be opened. '+error.message;
  });
} else if (requested === 'ch03' && available.has('ch03') && stored.chapters?.ch02?.completed === true) {
  let checkpoint = loadChapterThreeCheckpoint(storage);
  let initialSaveFailed = false;
  if (!checkpoint) {
    checkpoint = createChapterThreeCheckpoint();
    initialSaveFailed = !persistChapterThreeCheckpoint(storage, checkpoint);
  }
  if (checkpoint) {
    const root = chapterRoot();
    import('./view/ch03-production-view.js').then(({ mountChapterThree }) => {
      mountChapterThree(root, storage, checkpoint, saveEnvelope(stored).chapters, { initialSaveFailed, teacherMode:stored.teacher });
    }).catch(error => {
      root.textContent = `Chapter III could not be opened: ${error.message}`;
    });
  } else if (active === 'ch02') mountChapterTwo(storage);
  else mountChapterOne(storage);
} else if (active === 'ch02') mountChapterTwo(storage);
else mountChapterOne(storage);
}
