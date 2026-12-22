import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {createRequestHandler} from '../tools/serve.mjs';
import {work} from './fixtures/school-work.mjs';
import {SAVE_KEY,M01_STORAGE_KEY} from '../src/engine/state.js';
import {lastKey} from '../src/engine/journey.js';
import {chapterKey} from '../src/engine/case-journal.js';
import {nightKey} from '../src/engine/ch04.js';
import {finalKey} from '../src/engine/ch05.js';
import {notebookKey} from '../src/engine/notebook.js';
import {resetReading} from '../src/engine/book-cover.js';
import {readAssignment} from '../src/engine/assignment.js';

const server=createServer(createRequestHandler());
let origin,browser;
before(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  origin='http://127.0.0.1:'+server.address().port+'/';
  browser=await chromium.launch({headless:true,ignoreDefaultArgs:['--disable-back-forward-cache'],
    ...(process.platform==='win32'?{channel:'chrome'}:{})});
});
after(async()=>{await browser?.close();server.closeAllConnections();server.close();});
async function page(t,width=1280,reducedMotion='reduce'){
  const p=await browser.newPage({viewport:{width,height:844},reducedMotion,hasTouch:width<600});
  p.setDefaultTimeout(11000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
  t.after(async()=>{await p.close();assert.deepEqual(errors,[]);});
  await p.goto(origin);
  await p.waitForSelector('#openBook');
  return p;
}
async function backToCover(p){
  await p.getByRole('link',{name:/Back to the cover/}).click();
  await p.locator('#openBook').waitFor();
}
const snapshot=p=>p.evaluate(()=>({...localStorage}));
async function seed(p){
  const entries=work();
  await p.evaluate(entries=>{
    for(const [k,v] of Object.entries(entries))localStorage.setItem(k,JSON.stringify(v));
  },entries);
}
test('Cover · two boards on desktop, front before blurb on mobile, no spoilers or overflow',async t=>{
  const p=await page(t);
  for(const width of [1440,1024,851,768,390,320]){
    await p.setViewportSize({width,height:850});
    const front=await p.locator('.binding-front').boundingBox(),back=await p.locator('.binding-back').boundingBox();
    if(width>850)assert.ok(front.x+front.width<back.x&&front.width>back.width);
    else assert.ok(front.y+front.height<back.y);
    assert.ok(await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('.binding-boards>section,.binding-bar')].every(e=>e.scrollWidth<=e.clientWidth+1)));
  }
  assert.equal(await p.locator('h1 em').innerText(),'Band');
  assert.match(await p.locator('.binding-back').textContent(),/London, April 1883/);
  assert.doesNotMatch(await p.locator('body').innerText(),/adder|snake|venom/i);
  assert.deepEqual(await snapshot(p),{});
  assert.equal(await p.locator('#visualStage').count(),0);
});
test('Cover · keyboard opens the original London entry and resumes Watson’s exact scene',async t=>{
  const p=await page(t,390);
  assert.equal(await p.evaluate(()=>document.getAnimations().length),0);
  assert.equal(await p.locator('#openBook').textContent(),'Open the book →');
  await p.locator('#openBook').focus();await p.keyboard.press('Enter');
  await p.waitForURL(/chapter=ch01/);
  await p.waitForSelector('#visualStage');
  assert.match(await p.locator('main').innerText(),/London, early April/);
  assert.match(await p.locator('#panelTitle').innerText(),/An Early Visitor/);
  await p.waitForSelector('.audio-playback-control');
  await p.getByRole('button',{name:'Begin the investigation →',exact:true}).click();
  await p.getByRole('button',{name:/Who is she, Holmes/}).click();
  await p.getByRole('button',{name:'Look at the glove'}).click();
  const saved=await snapshot(p);
  await backToCover(p);
  assert.deepEqual(await snapshot(p),saved);
  assert.equal(await p.locator('#openBook').textContent(),'Continue the investigation →');
  await p.getByRole('button',{name:'Continue the investigation',exact:true}).click();
  await p.waitForSelector('#badge');
  assert.equal(await p.locator('#badge').textContent(),'1');
  assert.equal((await snapshot(p))[SAVE_KEY],saved[SAVE_KEY]);
});
test('Cover · heading and bookmark return to the correct chapter across I–V',async t=>{
  const p=await page(t);await seed(p);
  for(const n of [3,4,5,2,1]){
    const id='ch0'+n;
    await p.goto(origin+'?chapter='+id);
    await p.waitForSelector('#bookHeader .brand');
    assert.equal(await p.evaluate(k=>localStorage.getItem(k),lastKey),id);
    await backToCover(p);
    await p.locator('#openBook').click();
    await p.waitForURL(u=>u.searchParams.get('chapter')===id);
    await p.waitForSelector('#classroomBtn');
  }
});
test('Cover · cancel and confirm reset protect saved classroom attempts and unrelated settings',async t=>{
  const p=await page(t);await seed(p);
  const extra={'baker-street.school.v1.speckled-band.aa.original':'saved',unrelated:'safe',[nightKey(true)]:'practice'};
  await p.evaluate(({extra,keys})=>{
    for(const k of keys)localStorage.setItem(k,'{}');
    for(const [k,v] of Object.entries(extra))localStorage.setItem(k,v);
  },{extra,keys:[notebookKey,M01_STORAGE_KEY]});
  await p.reload();await p.waitForSelector('#newCase');
  const before=await snapshot(p);
  await p.locator('#newCase').click();
  await p.keyboard.press('Escape');
  assert.deepEqual(await snapshot(p),before);
  await p.locator('#newCase').click();
  await p.getByRole('dialog').getByRole('button',{name:/Start a new case/i}).click();
  await p.waitForSelector('#visualStage');
  const after=await snapshot(p);
  for(const [k,v] of Object.entries(extra))assert.equal(after[k],v);
  for(const k of [lastKey,M01_STORAGE_KEY,notebookKey,nightKey(false),finalKey(false),...[1,2,3,4,5].map(chapterKey)])assert.equal(after[k],undefined,k);
  assert.match(await p.locator('main').innerText(),/London, early April/);
});
test('Cover · interrupted reset restores keys already removed',()=>{
  const keys=new Map([[SAVE_KEY,'save'],[lastKey,'ch04'],[nightKey(false),'night']]);
  const before=new Map(keys);
  const storage={getItem:k=>keys.get(k)??null,setItem:(k,v)=>keys.set(k,v),
    removeItem:k=>{if(k===nightKey(false))throw Error('Storage blocked');keys.delete(k);}};
  assert.throws(()=>resetReading(storage));
  assert.deepEqual(keys,before);
});
test('Cover · teacher setup, QR link, fixed activities, attempt return and malformed link',async t=>{
  const p=await page(t);
  await p.locator('#teacherToggle').click();
  await p.locator('#classroomBtn').click();
  await p.getByLabel('Assignment title').fill('2EL · Book test');
  await p.locator('.school-check input').first().uncheck();
  await p.getByRole('button',{name:'Create assignment'}).click();
  await p.waitForSelector('.school-qr canvas');
  assert.deepEqual(await snapshot(p),{});
  const link=await p.getByLabel('Link for Teams').inputValue(),item=readAssignment(new URL(link));
  assert.deepEqual(item.required,[2,3,4,5]);
  await p.goto(link);await p.waitForSelector('.school-prescribed');
  assert.equal(p.url(),link);
  assert.equal(await p.locator('.school-prescribed li').count(),4);
  assert.equal(await p.locator('#openBook,input[type=checkbox]').count(),0);
  await p.getByLabel(/Student code/).fill('T-02');
  await p.getByRole('button',{name:'Start assignment'}).click();
  await p.waitForSelector('.school-active');
  const id=new URL(p.url()).searchParams.get('attempt');
  await backToCover(p);
  await p.locator('#openBook').click();await p.waitForSelector('.school-active');
  assert.equal(new URL(p.url()).searchParams.get('attempt'),id);
  await p.goto(link.slice(0,-1));
  await p.getByText('Invalid assignment link').waitFor();
  assert.equal(await p.locator('#openBook').count(),0);
});
test('Cover · legacy reading remains unchanged until entry and blocked saves do not prevent opening',async t=>{
  const p=await page(t);
  const old=JSON.stringify({scene:1,teacher:false,approach:'ready'});
  await p.evaluate(([k,v])=>localStorage.setItem(k,v),[M01_STORAGE_KEY,old]);
  await p.reload();await p.waitForSelector('#openBook');
  assert.deepEqual(await snapshot(p),{[M01_STORAGE_KEY]:old});
  await p.locator('#teacherToggle').click();
  assert.deepEqual(await snapshot(p),{[M01_STORAGE_KEY]:old});
  await p.locator('#openBook').click();
  await p.getByRole('button',{name:/Who is she, Holmes/}).waitFor();
  assert.equal(await p.locator('#teacherToggle').getAttribute('aria-pressed'),'true');
  await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Denied','SecurityError');}}));
  await p.goto(origin);await p.locator('#openBook').click();
  await p.waitForSelector('#visualStage');
  assert.match(await p.locator('main').innerText(),/London, early April/);
});
test('Cover · going Back after a reset cannot bring back the previous investigation',async t=>{
  const p=await page(t);
  await p.locator('#openBook').click();await p.waitForSelector('#visualStage');
  await p.getByRole('button',{name:'Begin the investigation →',exact:true}).click();
  await p.getByRole('button',{name:/Who is she, Holmes/}).waitFor();
  await backToCover(p);
  await p.locator('#newCase').click();
  await p.getByRole('dialog').getByRole('button',{name:/Start a new case/i}).click();
  await p.waitForSelector('#visualStage');
  await p.goBack({waitUntil:'commit'});await p.waitForSelector('#openBook');
  await p.goBack({waitUntil:'commit'});
  await p.getByText(/London, early April/).first().waitFor();
  assert.equal(JSON.parse((await snapshot(p))[SAVE_KEY]).chapters.ch01.sceneId,'ch01.entry');
});
test('Cover · foil and hinge motion, return from browser history and Teacher Mode',async t=>{
  const p=await page(t,1280,'no-preference');
  assert.ok(await p.locator('h1 em').evaluate(e=>e.getAnimations().some(a=>a.animationName==='binding-foil')));
  await p.locator('#teacherToggle').click();
  const opening=await p.locator('#openBook').evaluate(e=>{
    e.click();return document.getAnimations().map(a=>a.animationName);
  });
  assert.ok(opening.includes('turn-board'));
  await p.waitForSelector('#visualStage');
  assert.equal(await p.locator('#teacherToggle').getAttribute('aria-pressed'),'true');
  await p.goBack({waitUntil:'commit'});await p.waitForSelector('#openBook');
  assert.equal(await p.locator('.binding-front.opening').count(),0);
  await p.locator('#openBook').click();await p.waitForSelector('#visualStage');
});
