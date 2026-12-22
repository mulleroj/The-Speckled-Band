import test,{ before,after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { previewHandler, sample } from '../tools/preview-reading.mjs';
import { roomReading as task, readingStage } from '../src/content/room-reading.js';
import { openNotebook, notebookKey, cleanPage } from '../src/engine/notebook.js';
import { SAVE_KEY } from '../src/engine/state.js';

const server=createServer(previewHandler());
const config={headless:true,...(process.platform==='win32'?{channel:'chrome'}:{})};
let origin,browser;
before(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  origin='http://127.0.0.1:'+server.address().port+'/';
  browser=await chromium.launch(config);
});
after(async()=>{ await browser?.close(); server.closeAllConnections();server.close(); });
const click = (p,name)=>p.getByRole('button',{name,exact:typeof name==='string'}).click();
const quote = (p,n)=>p.locator('[data-quote="'+task.segments[n].id+'"]');
const read = (p,key=notebookKey)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
async function open(t,width=1366,query='book',options={}) {
  const page=await browser.newPage({viewport:{width,height:860},reducedMotion:'reduce',...options});
  page.setDefaultTimeout(6000);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  t.after(async()=>{await page.close();assert.deepEqual(errors,[]);});
  await page.goto(origin+'?pilot='+query);
  await page.locator(query==='book'?'.reading-book[open]':'.ink-entry').first().waitFor();
  return page;
}

test('Exact B1 spans have unique source blocks. Only the test can open the two valid answers.',()=>{
  assert.equal(task.segments.filter(item=>item.accepted).length,2);
  for(const item of task.segments){
    const block=task.blocks.find(b=>b.id===item.id);
    assert.equal(block.text.split(item.quote).length,2);
  }
  assert.equal(readingStage(sample(false).chapters.ch03),1);
  assert.equal(readingStage(sample().chapters.ch03),2);
  const future=sample().chapters.ch03;
  future.activityState={};
  assert.equal(readingStage(future),0);
  assert.deepEqual(cleanPage({kept:['future','future'],links:{future:'unknown'},hint:55}),cleanPage());
});

test('Notebook leaves unreadable, newer and concurrently changed data intact',()=>{
  let original;
  const store={getItem:()=>original,setItem:(key,value)=>{original=value;}};
  for (const raw of ['{','{"version":2}','null']) {
    original=raw;
    const book=openNotebook(store);
    assert.ok(book.write());
    assert.equal(original,raw);
  }
  original=null;
  const a=openNotebook(store),b=openNotebook(store);
  a.page.notes.first='Test';
  assert.equal(a.write(),'');
  assert.match(b.write(),/another tab/);
  assert.equal(openNotebook(store).page.notes.first,'Test');
});

test('First idea stays separate. Skipping adds only the original clues and keeps reading optional.',async t=>{
  const p=await open(t,390,'room');
  const current=await read(p,SAVE_KEY);
  await click(p,'Note my first idea');
  await p.getByLabel('I thought …').fill('It calls someone.');
  assert.doesNotMatch(await p.locator('body').innerText(),/No bell rang|attached to any wire|Show answer key/);
  await p.keyboard.press('Escape');
  assert.deepEqual(await read(p,SAVE_KEY),current);
  await p.reload();
  await click(p,'Skip activity');
  assert.equal(await p.getByRole('button',{name:'Find the evidence'}).count(),0);
  const after=await read(p,SAVE_KEY);
  assert.deepEqual(after.chapters.ch03.clues,[...current.chapters.ch03.clues,...task.evidence]);
  await click(p,/^Case File [0-9]+ this chapter$/);
  await click(p,/Watson’s notebook/);
  assert.equal(await p.getByLabel('I thought …').inputValue(),'It calls someone.');
  await click(p,'Close');
  await click(p,'Close ×');
  await click(p,'Continue');
  await click(p,/^Case File [0-9]+ this chapter$/);
  await click(p,/Watson’s notebook/);
  assert.equal(await p.getByLabel('I thought …').inputValue(),'It calls someone.');
  await click(p,'Find a line');
  assert.equal(await p.locator('.ink-passage').count(),task.blocks.length);
  assert.doesNotMatch(await p.locator('.reading-book').innerText(),/saucer|lash/i);
});

test('Two supports, two weaker lines, original audio, keyboard, hints, return to text and teacher isolation',async t=>{
  const p=await open(t);
  const save=await read(p,SAVE_KEY);
  assert.equal(await read(p),null);
  assert.equal(await p.getByText('Teacher guide').count(),0);
  for(let i=0;i<4;i++){
    await click(p,/Give me a hint|Next hint/);
    assert.equal((await read(p)).page.hint,i+1);
    const line=quote(p,i);
    await line.press('Enter');
    assert.equal(await line.getAttribute('aria-pressed'),'true');
    assert.equal(await p.locator('.ink-slip [aria-live] p:last-child').innerText(),task.segments[i].reply);
    await line.press('Space');
    assert.equal(await line.getAttribute('aria-pressed'),'false');
    if(i>1){
      await line.press('Enter');
      await click(p,'Keep this line');
    }
  }
  const audio=p.locator('.reading-book [data-audio-moment-id="ch03.s04.watson.no-bell"]');
  await audio.click();
  await p.waitForFunction(()=>document.querySelector('.reading-book [data-audio-moment-id="ch03.s04.watson.no-bell"]').textContent==='Pause audio');
  await click(p,'My notes');
  assert.equal(await p.locator('.ink-cutting').count(),2);
  await p.getByRole('button',{name:'Read in context'}).first().click();
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.quote),task.segments[2].id);
  await p.keyboard.press('Escape');
  await p.waitForFunction(()=>document.activeElement.textContent==='Find the evidence');
  assert.deepEqual(await read(p,SAVE_KEY),save);
  await click(p,'Teacher Mode: OFF');
  await click(p,'Find the evidence');
  await click(p,'Teacher guide');
  assert.equal(await p.getByText('Accept either line').count(),0);
  await click(p,'Show answer key');
  assert.equal(await p.getByText('Accept either line').count(),1);
  await click(p,'My notes');
  assert.equal(await p.getByText('Accept either line').count(),0);
  await p.reload();
  await click(p,'Find the evidence');
  assert.equal(await p.getByText('Accept either line').count(),0);
  await click(p,'Close');
  await click(p,'Teacher Mode: ON');
  await click(p,'Find the evidence');
  assert.equal(await p.getByText('Teacher guide').count(),0);
});

test('Touch, tablet and narrow layouts, link edits, version history and restart',async t=>{
  const p=await open(t,390,'book',{hasTouch:true});
  await quote(p,3).tap();
  await click(p,'Keep this line');
  await click(p,'Go to my notes');
  const idea=p.getByLabel('Now I think …');
  await idea.fill('It rings.');
  await idea.blur();
  await idea.fill('It may be broken.');
  await idea.blur();
  await p.getByText(/Earlier ideas/).click();
  await click(p,'Use this idea');
  assert.equal(await idea.inputValue(),'It rings.');
  await click(p,'My board');
  const link=p.locator('.ink-board select');
  await link.selectOption({index:1});
  await link.selectOption({index:2});
  await p.reload();
  await click(p,'Find the evidence');
  await click(p,'My board');
  assert.equal(await link.inputValue(),task.relations[1]);
  for(const width of [320,390,820,1366]){
    await p.setViewportSize({width,height:810});
    for(const title of ['Find a line','My notes','My board']){
      await click(p,title);
      assert.equal(await p.locator('.ink-paper').evaluate(n=>n.scrollWidth-n.clientWidth),0,title+' at '+width);
    }
  }
  await link.selectOption({index:0});
  assert.deepEqual((await read(p)).page.links,{});
  await click(p,'Close');
  p.once('dialog',d=>d.accept());
  await click(p,'Restart Chapter III');
  await p.getByText('Arrival at Leatherhead',{exact:true}).waitFor();
  const next=await read(p);
  assert.equal(next.page.notes.idea,'');
  assert.equal(next.archives[0].notes.idea,'It rings.');
  assert.equal(await p.locator('.ink-entry').count(),0);
});

test('Blocked writes keep the draft, retry and read-only review do not touch the story',async t=>{
  const p=await open(t);
  await p.evaluate(()=>{const set=Storage.prototype.setItem; Storage.prototype.setItem=function(...args){
    if (!window.canSave) throw new DOMException('Full','QuotaExceededError');
    return set.apply(this,args);
  };});
  await quote(p,2).click();
  await click(p,'Keep this line');
  await click(p,'My notes');
  await p.getByLabel('Now I think …').fill('<img src=x>');
  assert.match(await p.locator('.ink-foot').innerText(),/Not saved/);
  await p.evaluate(()=>window.canSave=true);
  await click(p,'Try saving again');
  await click(p,'My board');
  assert.equal(await p.locator('.ink-board img').count(),0);
  assert.equal((await read(p)).page.notes.idea,'<img src=x>');
});

test('Closing Chrome and reopening the same isolated profile restores a draft, citation and working link',
  {skip:!fs.mkdtempDisposableSync},async()=>{
    const profile=fs.mkdtempDisposableSync(join(tmpdir(),'watson-reading-'));
    let ctx;
    try {
      const start=async()=>{
        ctx=await chromium.launchPersistentContext(profile.path,config);
        const p=ctx.pages()[0];
        p.setDefaultTimeout(8000);
        return p;
      };
      const p=await start();
      await p.goto(origin+'?pilot=book');
      await quote(p,2).click();
      await click(p,'Keep this line');
      await click(p,'My notes');
      await p.getByLabel('Now I think …').fill('There is no bell.');
      await click(p,'My board');
      await p.locator('.ink-board select').selectOption({index:1});
      await click(p,'My notes');
      await p.getByLabel('I still don’t know …').fill('Why is it');
      const snapshot=await read(p);
      await ctx.close();
      const p2=await start();
      await p2.goto(origin+'?read');
      await click(p2,'Find the evidence');
      await click(p2,'My notes');
      assert.equal(await p2.getByLabel('I still don’t know …').inputValue(),'Why is it');
      await click(p2,'My board');
      assert.equal(await p2.locator('.ink-board select').inputValue(),task.relations[0]);
      assert.deepEqual(await read(p2),snapshot);
    } finally {await ctx?.close(); profile.remove();}
});

test('Original story survives missing media and an unavailable notebook module',async t=>{
  const p=await open(t,320,'room');
  await p.route('**/assets/**',r=>r.abort());
  await p.reload();
  await click(p,'Skip activity');
  await click(p,/^Case File [0-9]+ this chapter$/);
  await click(p,/Watson’s notebook/);
  await click(p,'Find a line');
  assert.equal(await p.locator('.reading-book .audio-playback-control').count(),0);
  await quote(p,3).click();
  await click(p,'Keep this line');
  await click(p,'Close');
  const current=await read(p,SAVE_KEY);
  await p.route('**/src/view/room-reading.js',r=>r.abort());
  await p.reload();
  await click(p,/^Case File [0-9]+ this chapter$/);
  await click(p,/Watson’s notebook/);
  await p.getByText('The notebook could not open. You can keep reading.').waitFor();
  assert.deepEqual(await read(p,SAVE_KEY),current);
  await click(p,'Close ×');
  await click(p,'Continue');
  await p.getByText("Roylott's Room",{exact:true}).first().waitFor();
});

test('Failed notebook archive preserves both the position and the original note',async t=>{
  const p=await open(t);
  await quote(p,3).click();
  await click(p,'Keep this line');
  await click(p,'Close');
  const before=await read(p,SAVE_KEY);
  const old=await read(p);
  await p.evaluate(k=>{
    const set=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if(key===k) throw new DOMException('Full','QuotaExceededError');
      return set.call(this,key,value);
    };
  },notebookKey);
  const messages=[];
  p.on('dialog',async d=>{messages.push(d.message());await d.accept();});
  await click(p,'Restart Chapter III');
  assert.match(messages[1],/chapter was kept/);
  assert.deepEqual(await read(p,SAVE_KEY),before);
  assert.deepEqual(await read(p),old);
});
