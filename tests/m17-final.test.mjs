import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
import { createRequestHandler } from '../tools/serve.mjs';
import { SAVE_KEY } from '../src/engine/state.js';
import { firstScenes } from '../src/content/ch05.js';
import { lastScenes } from '../src/content/ch05-ending.js';
import { lines } from '../tools/elevenlabs-lines.mjs';
import { restoreFinal } from '../src/engine/ch05.js';
import { nightWatch } from '../src/content/ch04.js';



const server = createServer(createRequestHandler(process.cwd()));
const link = '?chapter=ch05&devProduction=ch05';
const preview = link+'&rehearsal=1';
let browser, base;
before(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = 'http://127.0.0.1:' + server.address().port + '/';
  browser = await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'chrome'}:{})});
});
after(async () => {
  await browser?.close();
  server.closeAllConnections();
  server.close();
});
async function open(t,width=1280) {
  const page = await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'});
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  t.after(async()=>{ await page.close();assert.deepEqual(errors,[]); });
  await page.goto(base+'previews/the-night-watch.html');
  return page;
}


test('Chapter V cannot reach an explanation through an incomplete saved account',()=>{
  const state={version:1,index:4,submitted:true,order:[0,1,2,3],answers:[3,0,9]};
  assert.equal(restoreFinal(state).submitted,false);
  assert.equal(restoreFinal(state).index,0);
  assert.equal(restoreFinal({...state,answers:[3,0,2]}).index,4);
  assert.equal(restoreFinal({...state,answers:[3,0,2],order:[1,1,3,2]}).index,0);
});

test('Both speech queues and the Chapter V script match the working copy',()=>{
  const rows=name=>readFileSync('docs/chapters/ch05/ELEVENLABS_'+name+'.jsonl','utf8').trim().split(/\r?\n/).map(x=>JSON.parse(x));
  assert.deepEqual(rows('IV_V'),lines);
  const selected = JSON.parse(readFileSync('artifacts/audio-runtime/M17_5_CH04_SELECTION.json','utf8')).items;
  assert.deepEqual(selected.map(i=>[i.audioMomentId,i.approvedText,i.voiceId,i.model]),
    lines.filter(r=>r.chapter_id==='ch04').map(r=>[r.audio_moment_id,r.source_text,r.elevenlabs_voice_id,r.model_id]));
  assert.deepEqual(rows('REMAINING_M17_5'),lines.filter(r=>r.chapter_id==='ch05'));
  const final=JSON.parse(readFileSync('artifacts/audio-runtime/M18_2_CH05_SELECTION.json','utf8')).items;
  assert.deepEqual(final.map(i=>[i.audioMomentId,i.approvedText,i.voiceId,i.model]),
    rows('REMAINING_M17_5').map(r=>[r.audio_moment_id,r.source_text,r.elevenlabs_voice_id,r.model_id]));
  assert.deepEqual(rows('PILOT'),lines.filter(r=>r.pilot));
  assert.equal(rows('PILOT').length,3);
  assert.equal(lines.length,53);
  assert.equal(new Set(lines.map(r=>r.audio_moment_id)).size,53);
  for(const line of lines){
    assert.equal(line.source_text.replace(/^“(.*)”$/,'$1'),line.tts_input_text);
    assert.equal(line.voice_name,line.source_speaker==='Holmes'?'James':'Joshua');
  }
  const sheet=readFileSync('docs/chapters/ch05/DABING.html','utf8');
  const data=JSON.parse(sheet.split('const script = ')[1].split(/;\r?\nconst role =/)[0]);
  assert.deepEqual(data.flatMap(s=>s.lines.map(({direction,...b})=>b)),[...firstScenes,...lastScenes].flatMap(s=>s.blocks));
});

test('IV → V rehearsal, saved timeline, no early answer, editing and B1 reflection',async t=>{
  const p=await open(t,320);
  const loaded=[];
  p.on('request',req=>{
    if(/ch05-ending\.js|ch05\/audio-runtime-manifest\.json|ch05\.s0[345]\./.test(req.url()))loaded.push(req.url());
  });
  await p.evaluate(k=>localStorage.setItem(k,'unchanged'),SAVE_KEY);
  await p.goto(base+'?chapter=ch04&devProduction=ch04&rehearsal=1');
  for(let i=0;i<7;i++)await p.locator('nav button').last().click();
  await p.getByRole('link',{name:/Continue to Chapter V/}).click();
  const choice=n=>p.locator('.choice').nth(n).press('Enter');
  const forward=()=>p.locator('nav .action').press('Enter');
  const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await choice(0);await choice(1);await choice(2);await choice(3);
  await p.getByRole('button',{name:'Try again',exact:true}).click();
  await choice(1);await p.reload();
  await p.waitForSelector('.choice');
  assert.equal(await p.locator('ol li').count(),1);
  for(const n of [3,0,2])await choice(n);
  await forward();
  await fits();
  assert.ok(await p.locator('nav .action').isDisabled());
  await p.getByRole('button',{name:/Teacher Mode/}).click();
  await p.getByRole('button',{name:'Case File 0 this chapter',exact:true}).click();
  assert.match(await p.innerText('dialog'),/Helen/);
  await p.keyboard.press('Escape');
  assert.doesNotMatch(await p.locator('body').textContent(),/snake|adder|bitten/i);
  const select=(i,n)=>p.locator('select').nth(i).selectOption(String(n));
  await select(0,3);await select(1,1);await select(2,2);
  await forward();
  await p.getByRole('button',{name:'Edit my account'}).click();
  await select(0,0);await forward();
  assert.equal(loaded.length,0);
  await forward();
  await p.waitForSelector('[data-content-id="ch05.s03.narrator.01"]');
  assert.match(await p.innerText('main'),/snake/);
  await forward();
  await p.waitForSelector('[data-content-id="ch05.s04.narrator.01"]');
  await forward();
  await p.waitForSelector('select');
  await select(0,0);
  assert.match(await p.innerText('.night-task'),/Think again/);
  await select(0,2);await select(1,0);await select(2,1);
  await p.reload();
  await p.waitForSelector('select');
  assert.equal(await p.locator('label .instruction').filter({hasText:'Yes.'}).count(),3);
  await fits();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),SAVE_KEY),'unchanged');
});

test('V works without media or storage and keeps a silent transcript',async t=>{
  const p=await open(t);
  await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('disabled');};});
  await p.route('**/final-deduction/*',r=>r.abort());
  await p.route('**/audio-runtime-manifest.json',r=>r.abort());
  await p.goto(base+preview);
  await p.waitForSelector('.save-notice');
  await p.locator('nav button').click();
  for(const s of await p.locator('select').all())await s.selectOption('0');
  await p.locator('nav .action').click();
  await p.locator('nav .action').click();
  await p.waitForSelector('[data-content-id="ch05.s03.narrator.01"]');
  assert.equal(await p.locator('.audio-playback-control').count(),0);
  assert.match(await p.innerText('main'),/opened the door/);
  const missing=p.locator('.night-stage[hidden] img[src$="03-v01.png"]');
  await missing.waitFor({state:'attached'});
  assert.equal(await missing.isVisible(),false);
  assert.equal(await missing.evaluate(img=>img.naturalWidth),0);
});

test('IV listening preview uses only explicit local choices and leaves the saved game alone',async t=>{
  const p=await open(t,390);
  const {nightKey}=await import('../src/engine/ch04.js');
  const recordings=nightWatch[0].blocks.flatMap(b=>['A','B'].map(variant=>({
    id:b.id,sourceText:b.text,variant,file:'artifacts/m17-1-voice-pilot/'+b.id+'__'+variant+'.mp3'
  })));
  await p.route('**/m17-1-voice-pilot/manifest.json',r=>r.fulfill({json:recordings}));
  const keys=[SAVE_KEY,nightKey(true)];
  await p.evaluate(keys=>keys.forEach(k=>localStorage.setItem(k,'keep')),keys);
  await p.goto(base+'previews/hlasy-IV.html');
  await p.locator('#summary + a').click();
  await p.getByText('No recordings selected',{exact:false}).waitFor();
  assert.equal(await p.locator('.audio-playback-control').count(),0);
  await p.getByRole('link',{name:'Back to voice choices'}).click();
  const inputs=p.locator('.pick select');
  await inputs.nth(0).selectOption('A');
  await inputs.nth(1).selectOption('B');
  await inputs.nth(2).selectOption({index:3});
  await p.reload();
  await p.locator('#summary + a').click();
  await p.waitForSelector('.audio-playback-control');
  assert.deepEqual(await p.locator('.audio-playback-control').evaluateAll(bs=>bs.map(b=>b.dataset.audioMomentId)),
    ['ch04.s01.narrator.01','ch04.s01.holmes.03']);
  await p.locator('nav button').last().click();
  assert.deepEqual(await p.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),keys),['keep','keep']);
});


test('IV confirmed playback follows all seven scenes without using local review choices',async t=>{
  const page = await open(t,390);
  await page.evaluate(()=>localStorage.setItem('m17-3-review-ch04.s01.narrator.02','X'));
  const before = await page.evaluate(()=>JSON.stringify(localStorage));
  await page.goto(base+'?chapter=ch04&devProduction=ch04&rehearsal=1&listen=confirmed');
  for(const [index,scene] of nightWatch.entries()){
    await page.waitForSelector('[data-audio-moment-id="'+scene.blocks.at(-1).id+'"]');
    assert.deepEqual(await page.locator('.audio-playback-control').evaluateAll(bs=>bs.map(b=>b.dataset.audioMomentId)),
      scene.blocks.map(b=>b.id));
    if(index<nightWatch.length-1)await page.locator('nav button').last().click();
  }
  assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),before);
});

test('IV review separates suggestions from choices and skips rejected lines only in rehearsal',async t=>{
  const page = await open(t,320);
  const approved = new Set(['ch04.s01.narrator.01','ch04.s01.holmes.03','ch04.s01.watson.04']);
  const folder = 'artifacts/m17-3-ch04-voices/';
  const takes = nightWatch.flatMap(scene=>scene.blocks)
    .filter(line=>!approved.has(line.id))
    .flatMap(({id,text})=>['A','B'].map(variant=>({
      id, variant, sourceText:text, file:folder+id+'__'+variant+'.mp3'
    })));
  await page.route('**/'+folder+'manifest.json',route=>route.fulfill({json:takes}));
  await page.addInitScript(()=>{
    window.played = [];
    window.Audio = class {
      constructor(src){ this.src = src; }
      async play(){ window.played.push(this.src); queueMicrotask(()=>this.onended?.()); }
      pause(){} removeAttribute(){} load(){}
    };
  });
  await page.goto(base+'previews/dabing-IV.html');
  await page.waitForSelector('#all');
  assert.equal(await page.inputValue('#code'),'IV -- ---- ------ ---- --- ---- ----');
  assert.equal(await page.locator('article').count(),2);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
  await page.locator('[data-pick="A"]').first().click();
  await page.locator('[data-pick="X"]').last().click();
  await page.reload();
  await page.waitForSelector('#all');
  assert.equal(await page.inputValue('#code'),'IV AX ---- ------ ---- --- ---- ----');
  await page.click('#confirmed');
  const expected = JSON.parse(readFileSync('artifacts/audio-runtime/M17_5_CH04_SELECTION.json','utf8')).items;
  assert.deepEqual(await page.evaluate(()=>window.played),expected.map(row=>row.runtimePath));
  assert.equal(await page.inputValue('#code'),'IV AX ---- ------ ---- --- ---- ----');
  await page.click('#fill');
  assert.match(await page.inputValue('#code'),/^IV AX [AB]{4} [AB]{6} [AB]{4} [AB]{3} [AB]{4} [AB]{4}$/);
  const stored = await page.evaluate(()=>JSON.stringify(localStorage));
  await page.click('header a');
  await page.waitForSelector('.audio-playback-control');
  assert.equal(await page.locator('.audio-playback-control').count(),4);
  assert.equal(await page.locator('[data-audio-moment-id="ch04.s01.holmes.05"]').count(),0);
  await page.locator('header button').first().click();
  assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),stored);
  takes[0].sourceText = 'Obsolete line';
  await page.reload();
  await page.waitForFunction(()=>document.body.textContent.includes('Audio preview unavailable'));
  assert.equal(await page.locator('.audio-playback-control').count(),0);
  assert.ok((await page.locator('.story-copy').first().innerText()).includes(nightWatch[0].blocks[0].text));
});

test('V voice choices stay separate, preserve saves and wait for the account before the ending',async t=>{
  const page=await open(t,320);
  const folder='artifacts/m18-1-ch05-voices/';
  const takes=lines.filter(r=>r.chapter_id==='ch05').flatMap(row=>['A','B'].map(variant=>({
    id:row.audio_moment_id,variant,sourceText:row.source_text,
    file:folder+row.audio_moment_id+'__'+variant+'.mp3'
  })));
  await page.route('**/'+folder+'manifest.json',r=>r.fulfill({json:takes}));
  await page.addInitScript(()=>{
    window.played=[];
    window.Audio=class {
      constructor(src){this.src=src;}
      async play(){window.played.push(this.src);queueMicrotask(()=>this.onended?.());}
      pause(){} removeAttribute(){} load(){}
    };
  });
  await page.goto(base+'previews/dabing-V.html');
  await page.waitForSelector('#all');
  assert.equal(await page.inputValue('#code'),'V -- -- ------ ----------- --');
  await page.locator('[data-pick="A"]').first().click();
  await page.locator('[data-pick="X"]').last().click();
  await page.click('#next');
  assert.equal(await page.locator('#scene').inputValue(),'1');
  await page.locator('[data-pick="B"]').first().click();
  await page.reload();
  await page.waitForSelector('#all');
  assert.equal(await page.inputValue('#code'),'V AX B- ------ ----------- --');
  await page.click('#confirmed');
  const approved=JSON.parse(readFileSync('artifacts/audio-runtime/M18_2_CH05_SELECTION.json','utf8')).items;
  assert.deepEqual(await page.evaluate(()=>window.played),approved.map(row=>row.runtimePath));
  assert.equal(await page.inputValue('#code'),'V AX B- ------ ----------- --');
  await page.click('#fill');
  assert.match(await page.inputValue('#code'),/^V AX B[AB] [AB]{6} [AB]{11} [AB]{2}$/);
  const before=await page.evaluate(()=>JSON.stringify(localStorage));
  const ending=[];
  page.on('request',req=>{if(req.url().includes('ch05-ending.js'))ending.push(req.url());});
  await page.click('header a');
  await page.waitForSelector('.audio-playback-control');
  assert.equal(await page.locator('.audio-playback-control').count(),1);
  assert.equal(await page.locator('.audio-playback-control').getAttribute('data-audio-moment-id'),firstScenes[0].blocks[0].id);
  const forward=()=>page.locator('nav .action').click();
  for(const n of [1,3,0,2])await page.locator('.choice').nth(n).click();
  await forward();
  for(const [i,n] of [3,1,2].entries())await page.locator('select').nth(i).selectOption(String(n));
  await forward();
  assert.equal(ending.length,0);
  assert.doesNotMatch(await page.innerText('body'),/snake|adder|bitten/i);
  for(const scene of lastScenes){
    await forward();
    await page.waitForSelector('[data-audio-moment-id="'+scene.blocks.at(-1).id+'"]');
    assert.equal(await page.locator('.audio-playback-control').count(),scene.blocks.length);
  }
  assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),before);
  await page.goto(base+preview);
  await page.waitForSelector('.audio-playback-control');
  assert.equal(await page.locator('.audio-playback-control').count(),2);
});

test('V gallery shows the last three illustrations only on request',async t=>{
  const page=await open(t,320);
  const fetched=[];
  page.on('request',req=>fetched.push(new URL(req.url()).pathname));
  await page.goto(base+'previews/ilustrace-V.html');
  await page.waitForSelector('#first img');
  assert.equal(await page.locator('figure').count(),2);
  assert.ok(!fetched.some(p=>p.endsWith('ch05-ending.js') || lastScenes.some(s=>s.art.src===p)));
  const reveal=page.getByRole('button');
  await reveal.press('Enter');
  await page.waitForSelector('#ending img');
  const pictures=page.locator('figure img');
  assert.deepEqual(await pictures.evaluateAll(async imgs=>Promise.all(imgs.map(async img=>{
    await img.decode();
    return {src:img.getAttribute('src'),alt:img.alt,full:img.parentElement.getAttribute('href')};
  }))),[...firstScenes,...lastScenes].map(({art})=>({...art,full:art.src})));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await reveal.click();
  assert.equal(await page.locator('figure:visible').count(),2);
});

test('V confirmed audio and illustrations follow the five scenes and leave progress alone',async t=>{
  const page=await open(t,390);
  const {finalKey}=await import('../src/engine/ch05.js');
  await page.evaluate(key=>{
    localStorage.setItem(key,'untouched');
    localStorage.setItem('m18-1-review-ch05.s01.narrator.01','X');
  },finalKey(true));
  const before=await page.evaluate(()=>JSON.stringify(localStorage));
  const fetched=[];
  page.on('request',req=>fetched.push(new URL(req.url()).pathname));
  await page.goto(base+preview+'&listen=confirmed');
  const forward=()=>page.locator('nav .action').click();
  for(const [i,scene] of [...firstScenes,...lastScenes].entries()){
    await page.waitForSelector('[data-audio-moment-id="'+scene.blocks.at(-1).id+'"]');
    const image=page.locator('.night-stage img');
    await image.evaluate(img=>img.decode());
    assert.equal(await image.getAttribute('src'),'/assets/visual/variants/scenes/final-deduction/0'+(i+1)+'-v01.png');
    assert.equal(await image.getAttribute('alt'),scene.art.alt);
    assert.ok(await image.isVisible());
    assert.deepEqual(await page.locator('.audio-playback-control').evaluateAll(bs=>bs.map(b=>b.dataset.audioMomentId)),
      scene.blocks.map(b=>b.id));
    if(i===0)for(const n of [1,3,0,2])await page.locator('.choice').nth(n).click();
    if(i===1){
      for(const field of await page.locator('select').all())await field.selectOption('0');
      await forward();
      assert.ok(!fetched.some(p=>p.includes('ch05/audio-runtime-manifest.json')));
    }
    if(i<2)assert.ok(!fetched.some(p=>p.endsWith('ch05-ending.js') || lastScenes.some(s=>s.art.src===p)));
    if(i<4)await forward();
  }
  assert.equal(fetched.filter(p=>p.endsWith('ch05/audio-runtime-manifest.json')).length,1);
  assert.ok(!fetched.some(p=>p.includes('/artifacts/')));
  assert.equal(await page.evaluate(()=>JSON.stringify(localStorage)),before);
});

test('Future voice buttons require a matching moment ID and exact text, playback stops on navigation',async t=>{
  const p=await open(t);
  const [a,b,c]=nightWatch[0].blocks;
  const items=[[a.id,a.text],['other',b.text],[c.id,'changed']].map(([audioMomentId,text])=>({audioMomentId,text,audioPath:'/mock.mp3'}));
  await p.route('**/audio-runtime-manifest.json',r=>r.fulfill({json:{items}}));
  await p.addInitScript(()=>{window.Audio=class{
    dataset={}; play(){window.playing=true;return Promise.resolve();}
    pause(){window.playing=false;} removeAttribute(){} load(){}
  };});
  await p.goto(base+'?chapter=ch04&devProduction=ch04&rehearsal=1');
  await p.waitForSelector('.audio-playback-control');
  assert.equal(await p.locator('.audio-playback-control').count(),1);
  await p.click('.audio-playback-control');
  assert.equal(await p.evaluate(()=>window.playing),true);
  await p.locator('nav button').last().click();
  assert.equal(await p.evaluate(()=>window.playing),false);
});
