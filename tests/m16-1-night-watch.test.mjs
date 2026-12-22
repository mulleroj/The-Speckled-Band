import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
import { createRequestHandler } from '../tools/serve.mjs';
import { SAVE_KEY,validateChapterThreeCheckpoint } from '../src/engine/state.js';
import { chapterThree } from '../src/content/ch03.js';
import { nightWatch } from '../src/content/ch04.js';
import { restoreWatch,watchNotes } from '../src/engine/ch04.js';

const server = createServer(createRequestHandler(process.cwd()));
const link = '?chapter=ch04&devProduction=ch04';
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

test('IV · all spoken lines match the recording sheet in order',()=>{
  const sheet = readFileSync('docs/chapters/ch04/DABING.html','utf8');
  const data = JSON.parse(sheet.split('const script = ')[1].split(/;\r?\nconst role =/)[0]);
  const ids = new Set();
  const lines = data.flatMap(s=>s.lines.map(({direction,...block})=>{
    assert.ok(direction && !ids.has(block.id));
    ids.add(block.id);
    return block;
  }));
  assert.deepEqual(lines,nightWatch.flatMap(scene=>scene.blocks));
});

test('IV · rejects premature completion and invented notes',()=>{
  const premature = restoreWatch({version:1,index:7,answers:{'ch04.s01':0,'ch04.s07':2}});
  assert.equal(premature.index,0);
  assert.deepEqual(watchNotes(premature),[]);
});

test('IV · the final scenes reuse the steady sound and play distinct recordings in order',async t=>{
  const p = await open(t,390);
  const paths = [];
  p.on('response',r=>{if(r.url().includes('/ch04/effects/'))paths.push(r.url().split('/').pop());});
  await p.goto(base+preview);
  const next=()=>p.locator('nav button').last().click();
  for(let i=0;i<4;i++)await next();
  const play=async label=>{
    await p.getByRole('button',{name:label}).click();
    await p.locator('.night-sounds').getByText(/Playing/).waitFor();
  };
  await play(/Soft, steady/);
  await next();
  await play(/Earlier sound/);
  await play(/Whistle as the match/);
  await next();
  await play(/Two knocks/);
  await p.locator('.night-sounds').getByText(/listen again/).waitFor();
  assert.deepEqual(paths,['steady-sound.wav','match-whistle.wav','two-knocks.wav']);
});

test('IV · the steady sound stays even, the whistle is clear and the door has exactly two knocks',()=>{
  function clip(name){
    const wav=readFileSync('assets/audio/case01/ch04/effects/'+name+'.wav');
    assert.equal(wav.readUInt32LE(24),24000);
    const samples=Float32Array.from({length:(wav.length-44)/2},(_,i)=>wav.readInt16LE(44+2*i)/32768);
    assert.ok(samples.every(x=>Number.isFinite(x) && Math.abs(x)<.7));
    return samples;
  }
  function rms(samples,from,to){
    const w=samples.subarray(Math.round(from*24000),Math.round(to*24000));
    return Math.sqrt(w.reduce((sum,x)=>sum+x*x,0)/w.length);
  }
  const steady=clip('steady-sound');
  // The recorded cue has a clear onset, an even middle and a quiet tail.
  const levels=[.5,.9,1.3,1.7].map(t=>rms(steady,t,t+.3));
  assert.ok(Math.min(...levels)>.015 && Math.max(...levels)<1.25*Math.min(...levels));
  const onset=rms(steady,.2,.32);
  assert.ok(onset>Math.max(...levels)*1.25 && onset<.065);
  assert.ok(rms(steady,0,.12)<.003 && rms(steady,steady.length/24000-.08,steady.length/24000)<.003);
  const whistle=clip('match-whistle');
  assert.ok(rms(whistle,.4,1.1)>Math.max(...levels));
  const door=clip('two-knocks');
  // Count separated strong transients. The room reflections should stay quieter.
  let last=-1, strikes=0;
  for(let t=0;t<door.length/24000-.02;t+=.02){
    if(rms(door,t,t+.02)<.045)continue;
    if(t-last>.18)strikes++;
    last=t;
  }
  assert.equal(strikes,2);
});

test('IV · the recorded night cue has a clear call followed by quieter clock strikes',async t=>{
  const p = await open(t,390);
  await p.goto(base+preview);
  const levels = await p.evaluate(async()=>{
    const r = await fetch('/assets/audio/case01/ch04/effects/night-watch.wav');
    const ctx = new OfflineAudioContext(1,1,24000);
    const audio = await ctx.decodeAudioData(await r.arrayBuffer());
    const samples = audio.getChannelData(0);
    function rms(from,to){
      const clip = samples.subarray(from*audio.sampleRate,to*audio.sampleRate);
      return Math.sqrt(clip.reduce((sum,x)=>sum+x*x,0)/clip.length);
    }
    return {
      mime:r.headers.get('content-type'), duration:audio.duration,
      headroom:samples.every(x=>Number.isFinite(x) && Math.abs(x)<.7),
      call:rms(.3,.8), gap:rms(4.4,4.55), strikes:[rms(4.65,5.1),rms(7.2,7.7)]
    };
  });
  assert.equal(levels.mime,'audio/wav');
  assert.ok(levels.headroom && levels.duration>10 && levels.duration<11);
  for(const strike of levels.strikes){
    assert.ok(strike>.015 && strike>levels.gap*4 && levels.call>strike*1.6);
  }
});

test('IV · Church bell plays the isolated last strike even after the owl cue',async t=>{
  const p = await open(t,390);
  await p.goto(base+preview);
  for(let i=0;i<3;i++)await p.locator('nav button').last().click();
  const status = p.locator('.night-sounds');
  await p.getByRole('button',{name:/Bird and distant/}).click();
  await status.getByText(/Playing · Bird/).waitFor();
  const file = p.waitForResponse(r=>r.url().endsWith('/church-bell.wav'));
  await p.getByRole('button',{name:/Church bell/}).click();
  await status.getByText(/Playing · Church bell/).waitFor();
  const response = await file;
  assert.equal(response.headers()['content-type'],'audio/wav');
  const bell = await response.body();
  const night = readFileSync('assets/audio/case01/ch04/effects/night-watch.wav');
  const rate = bell.readUInt32LE(24);
  assert.equal(rate,24000);
  assert.equal((bell.length-44)/(2*rate),3.6);
  const offset = night.length-bell.length;
  for(let i=44+2*Math.round(.12*rate);i<bell.length;i+=2){
    const sample = bell.readInt16LE(i);
    assert.ok(Math.abs(sample)<32767*.7);
    assert.equal(sample,Math.round(night.readInt16LE(i+offset)*1.35));
  }
  await status.getByText(/listen again/).waitFor();
});

test('IV · a stopped or failed recording never starts late and can be retried',async t=>{
  const p = await open(t);
  await p.goto(base+preview);
  for(let i=0;i<3;i++)await p.locator('nav button').last().click();
  const cue = p.getByRole('button',{name:/Bird and distant/});
  const stop = p.getByRole('button',{name:'Stop sound'});
  const file = '**/night-watch.wav';
  await p.route(file,route=>route.abort(),{times:1});
  await cue.click();
  await p.locator('.night-sounds').getByText(/unavailable/).waitFor();
  await p.evaluate(()=>{
    window.starts = 0;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function(...args){
      window.starts++;
      return start.apply(this,args);
    };
  });
  let release;
  const gate = new Promise(resolve=>{ release=resolve; });
  await p.route(file,async route=>{ await gate;await route.continue(); },{times:1});
  await cue.click();
  await p.locator('.night-sounds').getByText(/Loading/).waitFor();
  await stop.click();
  release();
  await cue.click();
  await p.locator('.night-sounds').getByText(/Playing/).waitFor();
  assert.equal(await p.evaluate(()=>window.starts),1);
  await p.locator('nav button').last().click();
  assert.ok(await stop.isHidden());
});

test('IV · rehearsal, keyboard, teacher, audio, persistent ordering, notebook and restart',async t=>{
  const p = await open(t,390);
  await p.evaluate(k=>localStorage.setItem(k,'untouched'),SAVE_KEY);
  await p.goto(base+preview);
  const next = ()=>p.locator('nav button').last().press('Enter');
  const choose = n=>p.locator('.night-task .choice').nth(n).press('Enter');
  const checkArt = async()=>{
    const pic = p.locator('.night-stage img');
    await pic.evaluate(img=>img.decode());
    assert.ok(await pic.isVisible());
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  };
  await checkArt();
  await p.getByRole('button',{name:/Teacher Mode/}).click();
  await choose(0);
  assert.match(await p.innerText('.night-feedback'),/Look at/);
  await choose(1);
  await next();
  await choose(0);
  await next();
  await checkArt();
  await next();
  await checkArt();
  await p.getByRole('button',{name:/Bird and distant/}).click();
  await p.getByRole('button',{name:'Stop sound'}).click();
  await choose(2);
  await next();
  await checkArt();
  await choose(0);
  await p.reload();
  await p.locator('.night-task').waitFor();
  assert.ok(await p.isVisible('.teacher'));
  assert.ok(await p.locator('.night-task .choice').first().isDisabled());
  await choose(1); await choose(2);
  assert.match(await p.innerText('.night-feedback'),/Try once more/);
  await p.getByRole('button',{name:'Try again',exact:true}).click();
  for(const n of [1,2,0])await choose(n);
  await next();
  await checkArt();
  await choose(1);
  await next();
  await checkArt();
  await choose(2);
  await next();
  await p.reload();
  await p.locator('.night-task article').first().waitFor();
  assert.equal(await p.locator('.night-task article').count(),7);
  assert.match(await p.innerText('.night-task'),/What made the whistle/);
  await p.locator('nav button').first().click();
  await p.locator('nav button').first().click();
  await p.getByRole('button',{name:/^Case File [0-9]+ this chapter$/}).click();
  assert.doesNotMatch(await p.innerText('dialog'),/What made the whistle/);
  await p.keyboard.press('Escape');
  p.once('dialog',d=>d.accept());
  await p.getByRole('button',{name:'Restart Chapter IV'}).click();
  await p.waitForSelector('.night-task .choice');
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),SAVE_KEY),'untouched');
});

test('IV · text only at 320px with failed media and blocked storage',async t=>{
  const p=await open(t,320);
  await p.addInitScript(()=>{
    window.AudioContext = undefined;
    Storage.prototype.setItem = ()=>{throw Error('Storage disabled');};
  });
  await p.route('**/night-watch/*',r=>r.abort());
  await p.goto(base+preview);
  await p.waitForSelector('.save-notice');
  for(let i=0;i<7;i++){
    if(i===3){
      await p.getByRole('button',{name:/Bird and distant/}).click();
      assert.match(await p.innerText('.night-sounds'),/unavailable/);
    }
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.locator('nav button').last().click();
  }
  assert.equal(await p.locator('.night-task article').count(),1);
  assert.equal(await p.innerText('.ch03-production__visual h2'),'At the door');
});

test('III → IV · linked route needs a completed III and preserves prior evidence',async t=>{
  const p = await open(t);
  const raw = JSON.parse(readFileSync('previews/m14.8-ch03-production/author-save-v3.json','utf8'));
  const save = ()=>p.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[SAVE_KEY,raw]);
  await save();
  await p.goto(base+link);
  await p.waitForLoadState('networkidle');
  assert.equal(await p.locator('.night-watch').count(),0);
  const sceneId = chapterThree.sceneIds.at(-1);
  const group = 'ch03.s02.choice-group.helen-response';
  raw.chapters.ch03 = validateChapterThreeCheckpoint({
    sceneId,completed:true,clues:Object.keys(chapterThree.evidenceContracts),
    resume:{sceneId,phaseIndex:0,lastCompletedStoryBlockId:'ch03.s06.narration.crown'},
    choices:{[group]:chapterThree.dialogueChoiceGroups[group].choices[0].id},
    activityState:Object.fromEntries(Object.values(chapterThree.activities).map(a=>
      [a.id,{status:'accepted',choiceId:a.choices.find(c=>c.accepted && (c.continues || a.sceneId===sceneId)).id}]))
  });
  assert.equal(raw.chapters.ch03?.completed,true);
  await save();
  await p.goto(base+'?chapter=ch03&devProduction=ch03');
  await p.getByRole('link',{name:/Continue to Chapter IV/}).click();
  await p.getByRole('button',{name:/^Case File [0-9]+ this chapter$/}).click();
  await p.getByRole('tab',{name:'Evidence Board'}).click();
  assert.ok(await p.locator('dialog [data-evidence-id="bedroom-windows"]').isVisible());
  await p.keyboard.press('Escape');
  await p.locator('nav button').last().click();
  await p.reload();
  await p.waitForSelector('.night-watch');
  assert.equal(await p.innerText('.ch03-production__visual h2'),'The bed and the rope');
  assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),SAVE_KEY),raw);
});
