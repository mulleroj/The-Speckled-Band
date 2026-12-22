import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {createRequestHandler} from '../tools/serve.mjs';
import {createAssignment,readAssignment,assignmentURL,isLoopback,validAssignment} from '../src/engine/assignment.js';
import {classroomBook} from '../src/engine/classroom.js';
import {config,inspect,complete} from '../src/content/classroom-case.js';
import {chapterKey} from '../src/engine/case-journal.js';
import {work} from './fixtures/school-work.mjs';

const title='8.B · Stopy v příběhu';
const base='https://school.example/case/';
const make=(required=[1,3,5])=>createAssignment(title,required);
test('Assignment · all 16 task sets and a Czech title round-trip with only public fields',()=>{
  for(let mask=0;mask<16;mask++){
    const required=[1,2,3,4,5].filter(n=>n===5||mask&(1<<(n-1)));
    const assignment=make(required);
    const url=new URL(assignmentURL(base+'?attempt=local&code=ST-21&answers=private#reflection',assignment));
    assert.deepEqual([...url.searchParams.keys()],['assignment']);
    assert.equal(url.pathname,'/case/');
    assert.doesNotMatch(url.href,/ST-21|local|private|reflection/);
    assert.deepEqual(readAssignment(url),assignment);
    assert.notEqual(make(required).id,assignment.id);
    assert.equal(validAssignment({...assignment,answers:'private'}),false);
  }
  for(const host of ['localhost','127.0.0.1','127.0.0.2','[::1]','demo.localhost']){
    assert.ok(isLoopback('http://'+host+':1234/'));
  }
  assert.ok(!isLoopback(base));
});
test('Assignment · reject damaged, ambiguous, malformed and unsupported links',()=>{
  const url=assignmentURL(base,make());
  for(const bad of [base,url.slice(0,-1),url+'&assignment=x',url+'#data',url+'&attempt=abc',
    url.replace('.135.','.15.'),url.replace('sb1','sb2'),url.replace('.135.','.13.'),
    url.replace('.135.','.335.'),url.replace('.135.','.153.'),url.replace(/\.135\.[^.]+\./,'.135._w.'),
    url.replace('.135.','.135.!'),url+'9'.repeat(500)]){
    assert.throws(()=>readAssignment(new URL(bad)));
  }
  for(const invalid of [' ', 'x'.repeat(81),'abc\n','a\u202eb'])assert.throws(()=>createAssignment(invalid,[5]));
  for(const invalid of [[],[1,2],[5,5],[0,5],[15,5],[5,1],['1',5]])assert.throws(()=>make(invalid));
});
function memory(){
  const m=new Map();
  const book=classroomBook({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),
    get length(){return m.size;},key:i=>[...m.keys()][i]},config);
  return {book,m};
}
test('Assignment · prescribed tasks control the door even when supplied another selection',async()=>{
  const {book,m}=memory(),item=make();
  assert.throws(()=>book.create('   ',[5],item));
  assert.throws(()=>book.create('S1',[5],{...item,required:[5]}));
  assert.equal(m.size,0);
  const meta=book.create(' S1 ',[5],item);
  const school=book.open(meta.id);
  assert.deepEqual(school.settings.required,[1,3,5]);
  const seed=work();
  delete seed[chapterKey(2)];
  const needed=seed[chapterKey(3)];
  delete seed[chapterKey(3)];
  for(const [k,v] of Object.entries(seed))school.storage.setItem(k,JSON.stringify(v));
  const seal=()=>school.seal({request:(_,run)=>run()},()=>inspect(school));
  assert.ok(!complete(inspect(school)));
  await assert.rejects(seal);
  school.storage.setItem(chapterKey(3),JSON.stringify(needed));
  await seal();
  assert.deepEqual(book.open(meta.id).original.settings.assignment,item);
  const key=[...m.keys()].find(k=>k.endsWith('.settings'));
  m.set(key,JSON.stringify({...meta,required:[5]}));
  assert.throws(()=>book.open(meta.id));
  assert.deepEqual(book.list(),[]);
});
test('Assignment · v1 settings and original remain byte-identical without teacher attribution',async()=>{
  const {book,m}=memory();
  const meta=book.create('OLD',[2,5]),school=book.open(meta.id);
  for(const [k,v] of Object.entries(work()))school.storage.setItem(k,JSON.stringify(v));
  await school.seal({request:(_,run)=>run()},()=>inspect(school));
  const old=[...m.entries()];
  book.create('OLD',[],make());
  const restored=book.open(meta.id);
  assert.equal(restored.original.settings.assignment,undefined);
  assert.deepEqual(restored.original.settings.required,[2,5]);
  for(const [k,v] of old)assert.equal(m.get(k),v);
});

const server=createServer(createRequestHandler());
let origin,browser;
before(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  origin='http://127.0.0.1:'+server.address().port+'/';
  // Exercise history restores with the browser's own back-forward cache.
  browser=await chromium.launch({headless:true,ignoreDefaultArgs:['--disable-back-forward-cache'],...(process.platform==='win32'?{channel:'chrome'}:{})});
});
after(async()=>{await browser?.close();server.closeAllConnections();server.close();});
async function page(t,width=390){
  const p=await browser.newPage({viewport:{width,height:844},hasTouch:width<1000});
  p.setDefaultTimeout(12000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  t.after(async()=>{await p.close();assert.deepEqual(errors,[]);});
  return p;
}
const click=(p,name)=>p.getByRole('button',{name,exact:true}).click();
const key=id=>'baker-street.school.v1.speckled-band.'+id+'.';
const settings=(p,id)=>p.evaluate(k=>JSON.parse(localStorage[k]),key(id)+'settings');
async function enter(p,code,button='Start assignment'){
  await p.getByLabel(/Student code/).fill(code);
  const old=p.url();
  await Promise.all([p.waitForURL(u=>u.searchParams.has('attempt')&&u.href!==old),click(p,button)]);
  await p.waitForSelector('.school-active');
  return new URL(p.url()).searchParams.get('attempt');
}
test('Assignment · Teacher OFF gives independent practice with all tasks, even in compact view',async t=>{
  const p=await page(t);
  await p.goto(origin);
  await click(p,'Classroom Mode');
  await p.getByLabel('Show activity descriptions').uncheck();
  assert.equal(await p.locator('.school-check, .school-options').count(),0);
  assert.equal(await p.locator('.school-prescribed strong').count(),5);
  assert.equal(await p.locator('.school-prescribed span:visible').count(),0);
  const id=await enter(p,'S2','Start a new school attempt');
  assert.deepEqual((await settings(p,id)).required,[1,2,3,4,5]);
  await p.locator('#classroomBtn').click();
  await p.waitForSelector('.school-origin');
  assert.deepEqual(await p.locator('.school-task:not(.school-origin) small').allTextContents(),Array(5).fill('Incomplete'));
  await click(p,'Export draft');
  assert.match(await p.locator('.school-sheet').innerText(),/Independent practice · No teacher assignment/);
});
test('Assignment · teacher copies the link and Teams text locally, with QR, warning and new ID on duplicate',async t=>{
  const p=await page(t,1280);
  const external=[];
  p.on('request',req=>{if(!req.url().startsWith(origin))external.push(req.url());});
  await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text;}}}));
  await p.goto(origin+'?chapter=ch01&code=private');
  await p.locator('#teacherToggle').click();
  await click(p,'Classroom Mode');
  const checks=p.locator('.school-check input');
  await p.getByLabel('Assignment title').fill(title);
  await checks.nth(1).uncheck();await checks.nth(3).uncheck();
  assert.ok(await checks.last().isDisabled());
  await click(p,'Create assignment');
  const url=await p.getByLabel('Link for Teams').inputValue(),item=readAssignment(new URL(url));
  assert.deepEqual(item.required,[1,3,5]);
  assert.match(await p.locator('.school-caution').innerText(),/localhost/);
  const qr=p.getByRole('link',{name:'Save QR code'});
  assert.match(await qr.getAttribute('href'),/^data:image\/png;base64,/);
  assert.equal(await qr.getAttribute('download'),item.id+'.png');
  await click(p,'Copy link');
  assert.equal(await p.evaluate(()=>window.copied),url);
  await click(p,'Copy assignment');
  const message=await p.evaluate(()=>window.copied);
  for(const s of [title,item.id,url,'My investigation report'])assert.ok(message.includes(s));
  assert.doesNotMatch(message,/private|In the dark/);
  await click(p,'Duplicate assignment');
  assert.equal(await checks.nth(1).isChecked(),false);
  await click(p,'Create assignment');
  const other=readAssignment(new URL(await p.getByLabel('Link for Teams').inputValue()));
  assert.notEqual(other.id,item.id);
  assert.deepEqual(other.required,item.required);
  assert.deepEqual(external,[]);
});
test('Assignment · read-only mobile start, required code, isolated students, resume and restart',async t=>{
  const p=await page(t),item=make(),url=assignmentURL(origin,item);
  await p.goto(url);
  await p.getByText(title,{exact:true}).waitFor();
  assert.equal(await p.locator('input[type=checkbox],#teacherToggle').count(),0);
  assert.equal(await p.locator('.school-prescribed li').count(),3);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.locator('input').fill('   ');await click(p,'Start assignment');
  assert.match(await p.getByRole('alert').innerText(),/student code/);
  assert.equal(await p.evaluate(()=>localStorage.length),0);
  const first=await enter(p,'ST-21');
  assert.deepEqual((await settings(p,first)).assignment,item);
  assert.doesNotMatch(p.url(),/ST-21|assignment/);
  await p.evaluate(k=>localStorage[k]='my draft',key(first)+'work.marker');
  await p.goto(url);
  assert.doesNotMatch(await p.locator('body').innerText(),/ST-21|my draft/);
  const second=await enter(p,'ST-22');
  assert.notEqual(second,first);
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key(second)+'work.marker'),null);
  await p.goto(assignmentURL(origin,make()));
  assert.notEqual(await enter(p,'ST-21'),first);
  await p.goto(url);
  assert.equal(await enter(p,'ST-21'),first);
  await p.locator('#teacherToggle').click();
  await click(p,'New attempt');
  await p.getByText(title,{exact:true}).waitFor();
  assert.equal(await p.locator('.school-window input[type=checkbox]').count(),0);
  const fresh=await enter(p,'ST-21');
  assert.notEqual(fresh,first);
  assert.deepEqual((await settings(p,fresh)).assignment,item);
  assert.equal(await p.evaluate(k=>localStorage[k],key(first)+'work.marker'),'my draft');
});
test('Assignment · Back restores Start assignment and the same attempt after repeated submits',async t=>{
  const p=await page(t),url=assignmentURL(origin,make());
  await p.addInitScript(()=>{
    window.addEventListener('pageshow',event=>{window.fromCache=event.persisted;});
  });
  await p.goto(url);
  const start=p.getByRole('button',{name:'Start assignment',exact:true});
  await p.getByLabel(/Student code/).fill('ST-21');
  // A second submit event can bypass the disabled button. A different code
  // makes a duplicate write observable even with automatic resume.
  await start.evaluate(button=>{
    button.click();
    button.form.querySelector('input').value='ST-22';
    button.form.requestSubmit();
  });
  await p.waitForSelector('.school-active');
  const first=new URL(p.url()).searchParams.get('attempt');
  const count=()=>p.evaluate(()=>Object.keys(localStorage).filter(k=>k.endsWith('.settings')).length);
  assert.equal(await count(),1);
  assert.equal((await settings(p,first)).code,'ST-21');
  for(let i=0;i<2;i++){
    await p.goBack({waitUntil:'commit'});
    await start.waitFor();
    await p.waitForFunction(()=>typeof window.fromCache==='boolean');
    assert.equal(p.url(),url);
    t.diagnostic('Back · pageshow.persisted = '+await p.evaluate(()=>window.fromCache));
    assert.ok(await start.isEnabled(),'Back must re-enable the form without a reload');
    assert.equal(await enter(p,'ST-21'),first);
    assert.equal(await count(),1);
  }
});
test('Assignment · bad link never falls back to a game, saved attempt or rehearsal',async t=>{
  const p=await page(t),url=assignmentURL(origin,make());
  for(const bad of [url.slice(0,-2),url+'&attempt=bad',origin+'?assignment=',url+'&chapter=ch05&devProduction=ch05&rehearsal=1']){
    await p.goto(bad);
    await p.getByText('Invalid assignment link').waitFor();
    assert.equal(await p.locator('input,button,#classroomBtn').count(),0);
    assert.equal(await p.evaluate(()=>localStorage.length),0);
  }
});
test('Assignment · PDF preview keeps teacher ID, prescribed and completed work, original, evidence, reflection and rubric',async t=>{
  const p=await page(t,768),item=make();
  await p.goto(assignmentURL(origin,item));
  const id=await enter(p,'ST-21');
  await p.evaluate(({prefix,entries})=>{
    for(const [k,v] of Object.entries(entries))localStorage.setItem(prefix+k,JSON.stringify(v));
  },{prefix:key(id)+'work.',entries:work()});
  await p.goto(origin+'?chapter=ch05&attempt='+id);
  await click(p,'Export draft');
  const sheet=p.locator('.school-sheet');
  assert.ok((await sheet.innerText()).includes(item.id));
  await p.keyboard.press('Escape');
  await click(p,'Save my original account and open the door');
  await p.locator('[data-content-id="ch05.s03.narrator.01"]').waitFor();
  await click(p,'My original deduction · My reflection');
  await p.locator('textarea').fill('I checked the time.');
  await click(p.locator('.school-window'),'Preview my PDF');
  const text=await sheet.innerText();
  for(const s of [title,item.id,'Teacher assignment','ST-21','Required activities · 1, 3, 5','Complete · 1, 3, 5','Not assigned',
    'My original deduction','I feel unsure.','My evidence','I checked the time.','Teacher review'])assert.ok(text.includes(s),s);
  assert.equal(await sheet.locator('blockquote').count(),2);
  assert.equal(await sheet.locator('.school-rubric div').count(),4);
  assert.ok((await p.pdf({format:'A4',preferCSSPageSize:true})).length>8000);
});
