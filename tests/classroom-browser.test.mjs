import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {createRequestHandler} from '../tools/serve.mjs';
import {work} from './fixtures/school-work.mjs';
import {chapterKey} from '../src/engine/case-journal.js';
import {finalKey} from '../src/engine/ch05.js';
import {SAVE_KEY} from '../src/engine/state.js';

const server=createServer(createRequestHandler());
let origin,browser;
before(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  origin='http://127.0.0.1:'+server.address().port+'/';
  browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'chrome'}:{})});
});
after(async()=>{await browser?.close();server.closeAllConnections();server.close();});
const click=(p,name)=>p.getByRole('button',{name,exact:true}).click();
const door='Save my original account and open the door';
const original=p=>p.evaluate(()=>localStorage[Object.keys(localStorage).find(k=>k.endsWith('.original'))]);
const waitForDoor=p=>p.locator('[data-content-id="ch05.s03.narrator.01"]').waitFor();
async function tab(t,width=390){
  const c=await browser.newContext({viewport:{width,height:844},hasTouch:width<1000});
  c.setDefaultTimeout(10000);
  const errors=[];
  c.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
  t.after(async()=>{await c.close();assert.deepEqual(errors,[]);});
  return c.newPage();
}
async function start(p,optional=false){
  await p.goto(origin);
  await p.locator('#classroomBtn').focus();
  await p.keyboard.press('Enter');
  const box=p.locator('.school-window');
  if(optional)await box.locator('input[type=checkbox]').first().uncheck();
  await box.locator('input').first().fill('ST-21');
  await Promise.all([p.waitForURL(/attempt=/),click(p,'Start a new school attempt')]);
  await p.waitForSelector('.school-active');
  return new URL(p.url()).searchParams.get('attempt');
}
async function ready(t,change=()=>{},width){
  const p=await tab(t,width),id=await start(p);
  const entries=work();
  change(entries);
  await p.evaluate(({entries,id})=>{
    for(const [key,value] of Object.entries(entries))
      localStorage.setItem('baker-street.school.v1.speckled-band.'+id+'.work.'+key,JSON.stringify(value));
  },{entries,id});
  await p.goto(origin+'?chapter=ch05&attempt='+id);
  await p.waitForSelector('.school-gate');
  return p;
}

test('Browser · separate v3 save, new ID, locked setup, fresh work and return to Reading Mode',async t=>{
  const p=await tab(t,768);
  await p.goto(origin);
  await p.evaluate(({k,v})=>localStorage.setItem(k,JSON.stringify(v)),{k:SAVE_KEY,v:work()[SAVE_KEY]});
  const first=await start(p,true);
  const old=await p.evaluate(k=>localStorage.getItem(k),SAVE_KEY);
  assert.match(await p.locator('#panelTitle').innerText(),/An Early Visitor/);
  await p.locator('#classroomBtn').click();
  assert.equal(await p.locator('.school-task small').first().textContent(),'Not assigned');
  assert.equal(await p.locator('.school-task small').last().textContent(),'Incomplete');
  await p.keyboard.press('Escape');
  await click(p,'New attempt');
  await p.getByText('Export this attempt first').waitFor();
  await Promise.all([p.waitForURL(u=>u.searchParams.get('attempt')!==first),click(p,'Start a new school attempt')]);
  await p.waitForSelector('.school-active');
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),SAVE_KEY),old);
  await p.locator('#classroomBtn').click();
  await p.getByRole('link',{name:'Reading Mode'}).click();
  await p.waitForSelector('#classroomBtn');
  assert.equal(new URL(p.url()).searchParams.has('attempt'),false);
  await click(p,'Classroom Mode');
  await p.locator('.school-window[open]').waitFor();
  assert.equal(await p.locator('.school-window a').count(),2);
  await p.locator('.school-window a').last().click();
  await p.waitForSelector('.school-active');
  assert.equal(new URL(p.url()).searchParams.get('attempt'),first);
});

test('Browser · a forged submitted flag cannot load the ending. Return to task from V and keep the draft',async t=>{
  const p=await ready(t,seed=>{
    Object.assign(seed[finalKey(false)],{submitted:true,index:4});
    seed[chapterKey(2)].page.notes.idea='  ';
  });
  const ending=()=>p.evaluate(()=>performance.getEntriesByType('resource').some(r=>/ch05-ending|final-deduction\/0[345]|ch05\/audio-runtime/.test(r.name)));
  await click(p,door);await p.reload();await p.waitForSelector('.school-gate');
  assert.equal(await ending(),false);
  await click(p,'Open task 2');
  const modal=p.locator('.case-pages');
  await modal.locator('textarea').nth(1).fill('He could lose money. This does not prove a crime.');
  await click(p,'Close notebook');
  await modal.waitFor({state:'detached'});
  assert.equal(await p.locator('.school-gate section').count(),0);
  await p.reload();await p.waitForSelector('.school-gate');
  assert.equal(await p.locator('.school-gate section').count(),0);
  await click(p,'Export draft');
  const text=await p.locator('.school-sheet').innerText();
  assert.match(text,/Draft/);assert.match(text,/He could lose/);
  assert.doesNotMatch(text,/swamp adder|show answer key|Roylott is dead|Teacher Mode/i);
  assert.equal(await ending(),false);
  await p.keyboard.press('Escape');
  await click(p,door);await waitForDoor(p);
  assert.equal(JSON.parse(await original(p)).report[0].value,'I feel unsure.');
});

test('Browser · quota failure keeps the door shut, allows rescue printing and retry',async t=>{
  const p=await ready(t);
  await p.evaluate(()=>{
    const write=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
      if(k.endsWith('.original')&&!window.retry)throw new DOMException('Full','QuotaExceededError');
      return write.call(this,k,v);
    };
  });
  await click(p,door);await p.getByText(/Door closed/).first().waitFor();
  assert.equal(await original(p),undefined);
  assert.match(await p.locator('.night-task').innerText(),/Door closed/);
  await click(p,'Export draft');
  assert.match(await p.locator('.school-sheet').innerText(),/I feel unsure/);
  const data=await p.pdf({format:'A4',preferCSSPageSize:true});
  assert.ok(data.length>8000);
  await p.keyboard.press('Escape');
  await p.evaluate(()=>{window.retry=true;});
  await click(p,door);await waitForDoor(p);
});

test('Browser · old tab, repeat click, back, reload and later journal edits cannot rewrite the original',async t=>{
  const p=await ready(t,undefined,1280);
  const q=await p.context().newPage();
  await q.goto(p.url());await q.waitForSelector('.school-gate');
  await p.getByRole('button',{name:door}).evaluate(b=>{b.click();b.click();});
  await waitForDoor(p);
  const first=await original(p);
  await q.locator('.night-task select').first().selectOption('2');
  await q.getByRole('button',{name:door}).evaluate(b=>b.click());
  assert.equal(await original(q),first);
  await p.goBack();await p.waitForSelector('.school-active');
  await p.goForward();await waitForDoor(p);
  await p.evaluate(k=>{
    const key=Object.keys(localStorage).find(key=>key.endsWith(k));
    const j=JSON.parse(localStorage[key]);j.page.report.who='A later change';
    localStorage[key]=JSON.stringify(j);
  },chapterKey(5));
  await p.reload();await waitForDoor(p);
  await click(p,'My original deduction · My reflection');
  await p.locator('textarea').fill('I changed my mind.');
  assert.match(await p.locator('.school-body').innerText(),/I feel unsure/);
  assert.doesNotMatch(await p.locator('.school-body').innerText(),/A later change/);
  assert.equal(await original(p),first);
  await p.reload();await waitForDoor(p);
  await click(p,'My original deduction · My reflection');
  assert.equal(await p.locator('textarea').inputValue(),'I changed my mind.');
  assert.equal(await p.getByText('Edit my account').count(),0);
});
test('Browser · blocked storage does not start a pretend attempt or expose an ending',async t=>{
  const p=await tab(t);
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}}));
  await p.goto(origin);
  await click(p,'Classroom Mode');
  await click(p,'Start a new school attempt');
  assert.match(await p.locator('.school-window').innerText(),/Could not start/);
  await p.goto(origin+'?attempt=00000000000000000000000000000000&chapter=ch05');
  await p.waitForSelector('.school-unavailable');
  assert.doesNotMatch(await p.locator('body').innerText(),/snake|adder/i);
});

test('Browser · lost permission after writing leaves a printable draft and never imports the solution',async t=>{
  const p=await ready(t);
  await p.evaluate(()=>{
    const read=Storage.prototype.getItem,write=Storage.prototype.setItem;
    Storage.prototype.getItem=Storage.prototype.setItem=()=>{throw new DOMException('Denied','SecurityError')};
    window.allow=()=>{Storage.prototype.getItem=read;Storage.prototype.setItem=write;};
  });
  await click(p,door);await p.getByText(/Door closed/).waitFor();
  await click(p,'Export draft');
  assert.match(await p.locator('.school-sheet').innerText(),/I feel unsure/);
  assert.equal(await p.locator('[data-content-id^="ch05.s03"]').count(),0);
  await p.keyboard.press('Escape');
  await p.evaluate(()=>window.allow());
  await click(p,door);await waitForDoor(p);
});
test('Browser · existing reading report stays separate and is labelled as the latest version',async t=>{
  const p=await tab(t);
  const entries=work();
  Object.assign(entries[finalKey(false)],{submitted:true,index:1});
  await p.goto(origin);
  await p.evaluate(data=>{for(const [k,v] of Object.entries(data))localStorage.setItem(k,JSON.stringify(v))},entries);
  await p.goto(origin+'?chapter=ch05');
  await click(p,'Read my report');
  await p.getByText(/latest account saved in Reading Mode/).waitFor();
  assert.equal(await p.getByText('My original deduction').count(),0);
  await click(p,'Close notebook');
  const before=await p.evaluate(k=>localStorage.getItem(k),finalKey(false));
  const id=await start(p);
  await p.goto(origin+'?attempt='+id+'&chapter=ch05');
  await p.locator('#classroomBtn').click();
  assert.equal(await p.locator('.school-task small').last().textContent(),'Incomplete');
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),finalKey(false)),before);
  assert.equal(await original(p),undefined);
});
