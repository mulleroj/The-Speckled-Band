// Usage: node tools/audit-reading.mjs <run-name> [chrome|msedge]
// Fresh local profile per chapter. No real student work is read.
import {createServer} from 'node:http';
import fs from 'node:fs';
import {chromium} from 'playwright';
import {preview} from './preview-case-journal.mjs';
import {createRequestHandler} from './serve.mjs';

const [run,channel='chrome']=process.argv.slice(2);
if(!/^[a-z0-9-]+$/.test(run||'')||!['chrome','msedge'].includes(channel))throw Error('Provide a run name and browser.');
const out='artifacts/stage-d-'+run+'-'+channel;
if(fs.existsSync(out+'.json'))throw Error('Use a new run name.');
let handler=createRequestHandler();
const server=createServer((req,res)=>handler(req,res));
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const results=[],issues=[];
let browser;

async function examine(page,n,area,width,height) {
  const values=await page.evaluate(()=>{
    const paper=document.querySelector('.reading-book .ink-paper');
    const root=paper?.closest('dialog')||document.body;
    const elements=[...root.querySelectorAll('button,a,select,input,textarea,summary')].filter(e=>e.getClientRects().length);
    const label=e=>e.getAttribute('aria-label')||e.labels?.[0]?.textContent||e.textContent;
    const spill=elements.filter(e=>{const box=e.getBoundingClientRect();return box.right>innerWidth+2||box.left< -2;});
    const empty=elements.filter(e=>!label(e)?.trim());
    const missingContext=paper?elements.filter(e=>e.matches('select')&&!document.getElementById(e.getAttribute('aria-describedby'))?.textContent.trim()).length:0;
    const leaks=[document.body.innerText,...[...document.querySelectorAll('[aria-label],[alt],[title]')].map(e=>[e.getAttribute('aria-label'),e.getAttribute('alt'),e.getAttribute('title')].join(' '))].join(' ').match(/swamp adder|snake|Roylott is dead|killed Julia with|bitten him|used the snake/i);
    const overflow=Math.max(document.documentElement.scrollWidth-innerWidth,root.scrollWidth-root.clientWidth,paper?paper.scrollWidth-paper.clientWidth:0);
    return {overflow,missingContext,spill:spill.map(label),empty:empty.length,leak:leaks?.[0],controls:elements.length,
      minHeight:Math.round(Math.min(...elements.map(e=>e.getBoundingClientRect().height))),
      visibleHeight:paper?.clientHeight};
  });
  const result={n,area,width,height,...values};
  if(values.missingContext||values.spill.length||values.empty||values.leak||values.overflow>2||values.visibleHeight<80)issues.push(result);
  return result;
}

try{
  browser=await chromium.launch({channel,headless:true});
  console.log(channel,browser.version());
  for(const n of [0,1,2,3,4,5]){
    handler=n===0?createRequestHandler():preview(n);
    const p=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true,reducedMotion:'reduce'});
    p.setDefaultTimeout(7500);
    p.on('pageerror',err=>issues.push({n,error:err.message}));
    p.on('response',r=>{if(r.status()>=400||/ch05-ending|final-deduction\/0[345]|ch05\/audio-runtime/.test(r.url()))issues.push({n,request:r.url()});});
    await p.addInitScript(()=>{
      new MutationObserver((rows,observer)=>{
        if(document.querySelector('.case-pages[open] .ink-paper h3')){
          performance.mark('notebook-visible');
          observer.disconnect();
        }
      }).observe(document,{subtree:true,childList:true});
    });
    await p.goto(url+(n?'?review':''));
    const book=p.locator('.case-pages');
    const button=(el,name)=>el.getByRole('button',{name,exact:true});
    const trigger=p.locator('main .case-journal-entry,#primaryAction .case-journal-entry').first();
    if(n)await book.waitFor();
    else await p.locator('#primaryAction button').first().waitFor();
    await p.waitForLoadState('load');
    await p.waitForTimeout(150);
    const timing=await p.evaluate(()=>{
      const nav=performance.getEntriesByType('navigation')[0];
      const assets=performance.getEntriesByType('resource');
      return {initialBook:performance.getEntriesByName('notebook-visible')[0]?.startTime,ready:Math.round(nav.domContentLoadedEventEnd),paint:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
        bytes:assets.reduce((s,e)=>s+e.encodedBodySize,nav.encodedBodySize),requests:assets.length,
        scripts:assets.filter(e=>e.name.endsWith('.js')).reduce((s,e)=>s+e.encodedBodySize,0)};
    });
    const row={n,timing,checks:[],openMs:[]};results.push(row);
    if(n){
      await button(book,'Close notebook').click();
      await book.waitFor({state:'detached'});
      for(let i=0;i<5;i++){
        row.openMs.push(await p.evaluate(async()=>{
          const t=performance.now();
          document.querySelector('main .case-journal-entry,#primaryAction .case-journal-entry').click();
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          return Math.round(performance.now()-t);
        }));
        await book.waitFor();
        await p.keyboard.press('Escape');
        await book.waitFor({state:'detached'});
      }
      await p.getByRole('button',{name:/Teacher Mode: OFF/}).click();
    }
    for(const [w,h] of [[320,568],[390,844],[667,375],[820,1180],[1366,768],[1920,1080]]){
      await p.setViewportSize({width:w,height:h});
      row.checks.push(await examine(p,n,'story',w,h));
      if(!n)continue;
      if(w===820||w===1920)await trigger.tap();else await trigger.click();
      await book.waitFor();
      const names=await book.locator('nav button').allTextContents();
      if(!names.includes('Teacher guide'))issues.push({n,missingGuide:true});
      for(const name of names){
        await button(book,name).click();
        if(name==='Investigate'){
          await book.getByText('Word help',{exact:true}).click();
          const idea=book.locator('textarea').nth(1);
          await idea.fill('I will check this.');
          await idea.blur();
        }
        if(name==='Index')await book.locator('summary').first().click();
        if(name==='Report')await book.locator('summary').first().click();
        if(name==='Teacher guide'){
          if(await book.getByText('Hide answer key').count())issues.push({n,earlyKey:true});
          for(const reveal of await button(book,'Show answer key').all().then(list=>list.reverse()))await reveal.click();
        }
        row.checks.push(await examine(p,n,name,w,h));
        if((w===320||w===667)&&name==='Board'&&n===4)await p.screenshot({path:out+'-'+w+'.jpg'});
      }
      await p.keyboard.press('Escape');
      await book.waitFor({state:'detached'});
      if(!await trigger.evaluate(el=>el===document.activeElement))issues.push({n,w,focus:false});
    }
    console.log(n,timing,row.openMs,row.checks.length,'issues',issues.length);
    await p.close();
  }
}finally{
  fs.writeFileSync(out+'.json',JSON.stringify({channel,version:browser?.version(),results,issues},null,2));
  await browser?.close();
  server.closeAllConnections();server.close();
}
if(issues.length){console.log(issues.slice(0,4));process.exitCode=1;}
