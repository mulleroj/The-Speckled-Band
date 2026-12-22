import {chromium} from 'playwright';
import fs from 'node:fs';
import {createServer} from 'node:http';
import {preview} from '../tools/preview-case-journal.mjs';
const server=createServer(preview(1));
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/?review';
const browser=await chromium.launch({channel:'msedge',headless:true});
const runs=[];
try{
 for(let i=0;i<10;i++){
  const p=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true,reducedMotion:'reduce'});
  const book=p.locator('.case-pages');
  await p.goto(url);
  await book.waitFor();
  await p.waitForLoadState('load');
  await p.waitForTimeout(150);
  await book.getByRole('button',{name:'Close notebook'}).click();
  await book.waitFor({state:'detached'});
  const times=[];
  for(let j=0;j<5;j++){
   times.push(await p.evaluate(async()=>{
    const t=performance.now();
    document.querySelector('main .case-journal-entry,#primaryAction .case-journal-entry').click();
    const click=performance.now()-t;
    await Promise.resolve();
    await Promise.resolve();
    await new Promise(resolve=>requestAnimationFrame(resolve));
    const first=performance.now()-t;
    const visible=!!document.querySelector('.case-pages[open] h3');
    await new Promise(resolve=>requestAnimationFrame(resolve));
    return {click,first,visible,ms:Math.round(performance.now()-t)};
   }));
   await book.waitFor();
   await p.keyboard.press('Escape');
   await book.waitFor({state:'detached'});
  }
  runs.push(times);
  await p.close();
 }
 fs.writeFileSync('artifacts/stage-d-edge-repeat.json',JSON.stringify(runs,null,2),{flag:'wx'});
 console.log('first per context',runs.map(t=>t[0].ms),'all',runs.flat().map(t=>t.ms).sort((a,b)=>a-b),'max click',Math.max(...runs.flat().map(t=>t.click)),'missing at first frame',runs.flat().filter(t=>!t.visible).length);
}finally{
 await browser.close();server.closeAllConnections();server.close();
}
