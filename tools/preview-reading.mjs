// Local author preview. No preview route or automatic seed ships in index.html.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRequestHandler, listenWithDiagnostics } from './serve.mjs';
import { validateChapterThreeCheckpoint, SAVE_KEY } from '../src/engine/state.js';

export function sample(after = true) {
  const data = JSON.parse(readFileSync(new URL('../previews/m14.8-ch03-production/author-save-v3.json',import.meta.url)));
  const sceneId = 'ch03.s04.unusual-details';
  const clues = ['bedroom-windows','room-order-report','julia-room-shutters'];
  const activityState = {
    'ch03.activity.observe-report': {status:'accepted',choiceId:'ch03.s02.source.scaffold'},
    'ch03.activity.map-windows': {status:'accepted',choiceId:'ch03.s03.order.roylott-julia-helen'}
  };
  if (after) {
    activityState['ch03.activity.rope-provenance'] = {status:'accepted',choiceId:'ch03.s04.rope.helen-belief'};
    clues.push('julia-room-bell-rope','julia-room-ventilator');
  }
  data.teacherMode = false;
  data.chapters.ch03 = validateChapterThreeCheckpoint({
    sceneId, clues, activityState, choices:{'ch03.s02.choice-group.helen-response':'ch03.s02.choice.stay-near'},
    resume:{sceneId,phaseIndex:after ? 1 : 0,
      lastCompletedStoryBlockId:after ? 'ch03.s04.narration.question' : 'ch03.s04.helen.ventilator-date'}
  });
  return data;
}

export function previewHandler() {
  const serve = createRequestHandler();
  return (req,res)=>{
    const url = new URL(req.url,'http://localhost');
    const page = url.searchParams.get('pilot');
    if (url.pathname !== '/' || !['book','room'].includes(page)) return serve(req,res);
    const html = readFileSync(new URL('../index.html',import.meta.url),'utf8');
    const script = `<script>
      try {
        if (!Object.keys(localStorage).some(k=>k.startsWith('baker-street')||k.startsWith('sherlock-'))) {
          localStorage.setItem('${SAVE_KEY}',JSON.stringify(${JSON.stringify(sample(page==='book'))}));
        }
      } catch {}
      history.replaceState(null,'','/?chapter=ch03');
      const watch = new MutationObserver(()=>{
        const entry = document.querySelector('.ink-entry');
        if (entry) {
          watch.disconnect();
          entry.scrollIntoView({block:'center'});
          if ('${page}'==='book' && entry.textContent==='Find the evidence') entry.click();
        }
      });
      watch.observe(document.body,{subtree:true,childList:true});
      setTimeout(()=>watch.disconnect(),5000);
    </script>`;
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
    res.end(html.replace('</body>',script+'</body>'));
  };
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  listenWithDiagnostics(createServer(previewHandler()),{port:53924});
}
