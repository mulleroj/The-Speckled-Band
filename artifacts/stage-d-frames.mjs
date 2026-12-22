import {chromium} from 'playwright';
import fs from 'node:fs';
import {createServer} from 'node:http';
import {preview} from '../tools/preview-case-journal.mjs';
const server=createServer(preview(1));
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/?review';
const runs=[];
try{
 for(const channel of ['msedge','chrome']){
  for(const order of [['open','control'],['control','open']]){
   const browser=await chromium.launch({channel,headless:true});
   try{
    const p=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true,reducedMotion:'reduce'});
    const book=p.locator('.case-pages');
    await p.goto(url);
    await book.waitFor();
    await p.waitForLoadState('load');
    await p.waitForTimeout(150);
    await book.getByRole('button',{name:'Close notebook'}).click();
    await book.waitFor({state:'detached'});
    for(const action of [...order,'open','open','open']){
     const result=await p.evaluate(async(action)=>{
      const t=performance.now();
      const mounted=action==='control'?Promise.resolve(0):new Promise(resolve=>{
       new MutationObserver((rows,obs)=>{
        if(document.querySelector('.case-pages[open] h3')){obs.disconnect();resolve(performance.now()-t);}
       }).observe(document.body,{childList:true,subtree:true});
       document.querySelector('main .case-journal-entry,#primaryAction .case-journal-entry').click();
      });
      const dom=await mounted;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      return {dom:Math.round(dom),elapsed:Math.round(performance.now()-t)};
     },action);
     runs.push({channel,order:order[0],action,...result});
     if(action==='open'){
      await p.keyboard.press('Escape');
      await book.waitFor({state:'detached'});
     }
    }
   }finally{await browser.close();}
  }
 }
 fs.writeFileSync('artifacts/stage-d-frames.json',JSON.stringify(runs,null,2),{flag:'wx'});
 console.table(runs);
}finally{server.closeAllConnections();server.close();}