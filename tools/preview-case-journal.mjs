// Dedicated loopback origins for review. Never inject test positions into the game.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRequestHandler,listenWithDiagnostics } from './serve.mjs';
import { sample } from './preview-reading.mjs';
import { SAVE_KEY,validateChapterThreeCheckpoint } from '../src/engine/state.js';
import { nightKey,restoreWatch } from '../src/engine/ch04.js';
import { finalKey,restoreFinal } from '../src/engine/ch05.js';

export function sampleCase(n){
  const game=sample();
  const {ch01,ch02,ch03}=game.chapters;
  game.activeChapterId=n===1?'ch01':'ch02';
  ch01.clues=['ticket','mud','fear','whistle','family','sister','lastwords'];
  ch01.interviews=['whistle','family','sister'];
  ch01.answer='correct';
  if(n===1)delete game.chapters.ch02;
  if(n===2){
    ch02.sceneId='ch02.s05.price-of-marriage';
    ch02.completed=false;ch02.answer='correct';
    delete ch02.choices['ch02.s06.next-question'];
  }
  if(n<3)delete game.chapters.ch03;
  else {
    const sceneId=n===3?'ch03.s05.roylott-room':'ch03.s06.before-nightfall';
    const lastCompletedStoryBlockId=n===3?'ch03.s05.watson.lash-answer':'ch03.s06.narration.crown';
    ch03.activityState['ch03.activity.record-objects']={status:'accepted',choiceId:'ch03.s05.objects.neutral'};
    if(n>3)ch03.activityState['ch03.activity.question-to-carry']={status:'accepted',choiceId:'ch03.s06.question.signal'};
    game.chapters.ch03=validateChapterThreeCheckpoint({...ch03,sceneId,completed:n>3,
      clues:[...ch03.clues,'roylott-room-milk-saucer','roylott-room-looped-lash'],
      resume:{sceneId,phaseIndex:n===3?3:0,lastCompletedStoryBlockId}});
  }
  const entries={[SAVE_KEY]:game};
  if(n>=4)entries[nightKey(false)]=restoreWatch({version:1,index:n===4?5:7,
    answers:Object.fromEntries([1,0,'read',2,'ordered',1,2].slice(0,n===4?6:7).map((a,i)=>['ch04.s0'+(i+1),a]))});
  if(n===5)entries[finalKey(false)]=restoreFinal({version:1,index:1,order:[0,1,2,3],skipped:false});
  return entries;
}

export function preview(n){
  const serve=createRequestHandler();
  return (req,res)=>{
    if(req.url==='/favicon.ico'){res.writeHead(204).end();return;}
    if(req.url!=='/?review')return serve(req,res);
    const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
    const init=`<script>
      try {
        if(!Object.keys(localStorage).some(k=>k.startsWith('baker-street')||k.startsWith('sherlock-'))){
          const entries=${JSON.stringify(sampleCase(n))};
          for(const [key,value] of Object.entries(entries))localStorage.setItem(key,JSON.stringify(value));
        }
      } catch {}
      history.replaceState(null,'','/?chapter=ch0${n}');
      const watch=new MutationObserver(()=>{
        const entry=document.querySelector('main .case-journal-entry, #primaryAction .case-journal-entry');
        if(entry){watch.disconnect();entry.scrollIntoView({block:'center'});entry.click();}
      });
      watch.observe(document.body,{subtree:true,childList:true});
      setTimeout(()=>watch.disconnect(),5000);
    </script>`;
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
    res.end(html.replace('</body>',init+'</body>'));
  };
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(let n=1;n<=5;n++)listenWithDiagnostics(createServer(preview(n)),{port:53930+n});
}
