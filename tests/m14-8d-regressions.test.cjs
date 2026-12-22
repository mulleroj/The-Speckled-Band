const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { createServer } = require('node:http');
const { resolve } = require('node:path');
const seed = require('../previews/m14.8-ch03-production/author-save-v3.json');
const manifest = require('../assets/audio/case01/audio-runtime-manifest.json');
const route = '?chapter=ch03&devProduction=ch03';
let browser, server, origin, engine;

before(async () => {
  engine = await import('../src/engine/state.js');
  const { createRequestHandler } = await import('../tools/serve.mjs');
  server = createServer(createRequestHandler(resolve(__dirname,'..')));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  origin = 'http://127.0.0.1:' + server.address().port + '/';
  browser = await chromium.launch({headless:true, ...(process.platform==='win32'?{channel:'chrome'}:{})});
});
after(async () => {
  await browser?.close();
  server?.closeAllConnections();
  server?.close();
});

async function session(t, initial=seed) {
  const page = await browser.newPage({viewport:{width:390,height:844}});
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  t.after(async () => { await page.close(); assert.deepEqual(errors, []); });
  await page.addInitScript(([key, data]) => {
    if (data && !localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(data));
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function(...args) {
      if (window.blockSave) throw new DOMException('Storage full', 'QuotaExceededError');
      set.apply(this, args);
    };
  }, [engine.SAVE_KEY, initial]);
  const save = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), engine.SAVE_KEY);
  const click = name => page.getByRole('button',{name,exact:typeof name==='string'}).click();
  const enter = async () => {
    await page.goto(origin+route);
    await page.locator('.ch03-production__visual h2').waitFor();
  };
  return {page,save,click,enter};
}

test('replaying II keeps a dormant III through multiple saves without unlocking it', async t => {
  const {page,save,click,enter} = await session(t);
  await enter();
  await click('Continue to the house');
  await click(/stay with you/i);
  await click(/I can see scaffolding/i);
  await click('Continue');
  await click('Continue to the shutter test');
  const checkpoint = (await save()).chapters.ch03;
  await page.getByRole('link',{name:'Return to Chapter II'}).click();
  page.once('dialog',d=>d.dismiss());
  await page.locator('#restartBtn').click();
  assert.equal((await save()).chapters.ch02.completed,true);
  page.once('dialog',d=>d.accept());
  await page.locator('#restartBtn').click();
  await page.reload();
  await page.locator('#teacherToggle').click();
  await page.goto(origin+route);
  assert.equal(await page.locator('.ch03-production').count(),0);
  const stored = await save();
  assert.equal(stored.chapters.ch02.completed,false);
  assert.deepEqual(stored.chapters.ch03,checkpoint);
  const adapter = {getItem:()=>JSON.stringify(stored)};
  assert.equal(engine.loadChapterThreeCheckpoint(adapter),null);
  stored.chapters.ch02 = seed.chapters.ch02;
  assert.deepEqual(engine.loadChapterThreeCheckpoint(adapter),checkpoint);
});

test('blocked storage keeps I and III playable and retry persists the latest scene', async t => {
  const {page,save,click,enter} = await session(t);
  const block = value => page.evaluate(v=>{window.blockSave=v;},value);
  await page.goto(origin+'?chapter=ch01');
  page.once('dialog',d=>d.accept());
  await page.locator('#restartBtn').click();
  await block(true);
  await click(/Begin the investigation/);
  await block(false);
  await click('Try saving again');
  assert.equal((await save()).chapters.ch01.sceneId,'ch01.awakening');
  await enter();
  await block(true);
  await click('Continue to the house');
  assert.equal((await save()).chapters.ch03.sceneId,'ch03.s01.arrival-leatherhead');
  await click(/stay with you/i);
  await block(false);
  await click('Try saving again');
  assert.equal((await save()).chapters.ch03.resume.phaseIndex,1);
  await page.reload();
  await page.getByRole('button',{name:/I can see scaffolding/i}).waitFor();
});

test('a missing or invalid audio manifest leaves all three chapters readable',async t=>{
  const {page,click}=await session(t,null);
  await page.route('**/audio-runtime-manifest.json',r=>r.abort());
  await page.goto(origin+'?read');
  await click(/Begin the investigation/);
  await page.goto(origin+'?chapter=ch02');
  await click(/You may take your time/i);
  await page.unroute('**/audio-runtime-manifest.json');
  await page.route('**/audio-runtime-manifest.json',r=>r.fulfill({contentType:'application/json',body:'{'}));
  await page.evaluate(([key,initial])=>localStorage.setItem(key,JSON.stringify(initial)),[engine.SAVE_KEY,seed]);
  await page.goto(origin+route);
  await click('Continue to the house');
  await click(/stay with you/i);
  assert.equal(await page.locator('.audio-playback-control').count(),0);
});

test('the poker record appears only after the event, even with a legacy premature clue', async t=>{
  const position=structuredClone(seed);
  position.activeChapterId='ch02';
  position.chapters.ch02={sceneId:'ch02.s03.unwelcome-visitor',clues:['helen-wrist-marks','bent-poker'],choices:{}};
  const {page,click}=await session(t,position);
  await page.goto(origin+'?chapter=ch02');
  await page.locator('#caseBtn').click();
  assert.doesNotMatch(await page.locator('#evidenceList').innerText(),/bent poker/i);
  await page.locator('#closeDialog').click();
  await click(/made your warning clear/i);
  await page.reload();
  await page.locator('#caseBtn').click();
  const text=await page.locator('#evidenceList').innerText();
  assert.equal(text.match(/The bent poker/g)?.length,1);
  assert.doesNotMatch(text,/ch0[12]\./);
});

test('switching audio resets both the old label and its accessible name',async t=>{
  const {page,enter}=await session(t);
  await page.addInitScript(()=>{ window.Audio=class {
    dataset={}; paused=true;
    async play(){this.paused=false;}
    pause(){this.paused=true;}
    removeAttribute(){} load(){}
  }; });
  await enter();
  const controls=page.locator('.audio-playback-control');
  await controls.nth(0).click();
  await controls.nth(1).click();
  assert.equal(await controls.nth(0).innerText(),'Play audio');
  assert.match(await controls.nth(0).getAttribute('aria-label'),/^Play audio:/);
  assert.match(await controls.nth(1).getAttribute('aria-label'),/^Pause audio:/);
  await controls.nth(1).click();
  assert.equal(await page.getByRole('button',{name:/^Pause audio:/}).count(),0);
});

test('both dialogue branches, reloads, room phases, revision and restart preserve exactly the visible story', async t=>{
  const {page,save,click,enter}=await session(t);
  const seen=new Set();
  const ids=async()=>{
    await page.locator('.audio-playback-control').first().waitFor();
    const pairs=await page.locator('[data-content-id]').evaluateAll(nodes=>nodes.map(el=>[
      el.dataset.contentId,el.querySelector('.audio-playback-control')?.dataset.audioMomentId
    ]));
    const content=pairs.map(([id])=>id);
    assert.deepEqual(pairs.map(([,audio])=>audio),content);
    assert.equal(new Set(content).size,content.length);
    content.forEach(id=>seen.add(id));
    return content;
  };
  const reload=async()=>{
    const before=await ids(), stored=await save();
    await page.reload();
    assert.deepEqual(await ids(),before);
    assert.deepEqual(await save(),stored);
  };
  const restart=async()=>{
    page.once('dialog',d=>d.accept());
    await click('Restart Chapter III');
    assert.equal((await ids()).length,6);
    assert.equal(await page.locator('.board-evidence').count(),0);
  };
  await enter();
  assert.equal((await ids()).length,6);
  await click('Continue to the house');
  await click(/We will listen/i);
  assert.ok((await ids()).some(id=>id.endsWith('listen.helen-reply')));
  await reload();
  await restart();
  await click('Continue to the house');
  await click(/stay with you/i);
  assert.ok((await ids()).some(id=>id.endsWith('stay-near.helen-reply')));
  assert.notEqual(await page.evaluate(()=>document.activeElement.tagName),'BODY');
  await reload();
  await click(/repairs were certainly/i);
  await click(/repairs were certainly/i);
  assert.equal(await page.getByText(/We do not know that/i).count(),1);
  await click(/I can see scaffolding/i);
  await click('Continue');
  await click('Case File 2 this chapter');
  assert.equal(await page.locator('#evidenceList [data-record-id="julia-room-shutters"]').count(),0);
  await click('Close ×');
  await click('Continue to the shutter test');
  await click('Case File 3 this chapter');
  await page.getByRole('tab',{name:'Evidence Board'}).click();
  assert.equal(await page.locator('[data-evidence-id="julia-room-shutters"]').count(),1);
  await click('Close ×');
  for(const i of [1,2,0])await page.locator('.field-pin').nth(i).click();
  await click('Check my map');
  await click('Return to the story');
  assert.equal((await ids()).length,9);
  await reload();
  await click('Continue');
  await click('Skip activity');
  await reload();
  await click('Continue');
  for(const step of ['saucer','chair','lash']){
    await click('Continue to the '+step);
    assert.equal(await page.locator('.field-notes').isVisible(),step==='lash');
    await reload();
  }
  for(const label of ['Helen told me','I can see it','Still a question','I can see it','Return to the story'])await click(label);
  await reload();
  await click('Continue');
  await click(/How will we know/i);
  await click('Choose another question');
  await click(/What should I remember/i);
  await click('Continue');
  await reload();
  assert.equal(await page.getByText(/Chapter III ends before/i).count(),1);
  assert.equal((await save()).chapters.ch03.clues.length,7);
  assert.deepEqual(seen,new Set(manifest.items.filter(i=>i.chapterId==='ch03').map(i=>i.audioMomentId)));
  await click('Case File 7 this chapter');
  await page.keyboard.press('Escape');
  await restart();
  assert.equal(await page.locator('#badge').textContent(),'0');
});

test('teacher help, wider view and voluntary reflection never grant evidence or reset exploration', async t=>{
  const {page,save,click,enter}=await session(t,{...seed,teacherMode:false});
  await page.setViewportSize({width:1366,height:850});
  await enter();
  const notes=page.locator('.teacher');
  assert.equal(await notes.isVisible(),false);
  await click('Teacher Mode: OFF');
  assert.match(await notes.innerText(),/stile/i);
  assert.doesNotMatch(await notes.innerText(),/safe is|ventilator|lash is/i);
  await page.reload();
  await page.getByRole('button',{name:'Teacher Mode: ON'}).waitFor();
  await click('Continue to the house');
  await click(/stay with you/i);
  await click('Skip activity');
  await click('Continue');
  await click('Continue to the shutter test');
  await page.locator('.field-pin').first().click();
  const before=await save();
  const image=page.locator('.field-frame img');
  const width=(await image.boundingBox()).width;
  await click('Enlarge investigation view');
  assert.ok((await image.boundingBox()).width>width);
  await page.getByText('Compare your notes',{exact:true}).click();
  await click('Return to the standard view');
  assert.equal((await image.boundingBox()).width,width);
  assert.deepEqual(await save(),before);
  assert.equal(await page.locator('.field-pin').first().innerText(),'Julia');
  await click('Skip activity');
  await click('Continue');
  await click('Near the pillow');
  await click('High on the right wall');
  assert.doesNotMatch(await page.locator('.field-actions [data-choice-id]').first().innerText(),/As Helen.s belief/i);
  for (const width of [320,390,768,930,931,1280]) {
    await page.setViewportSize({width,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'width '+width);
  }
});

test('field drafts reject impossible progress and cannot unlock later scenes or grant evidence',async()=>{
  const {normalizeFieldDraft}=await import('../src/content/ch03-field-notes.js');
  const rooms={kind:'windows', rooms:['Julia','Julia','invalid'], selected:44, hint:65, checked:true};
  assert.deepEqual(normalizeFieldDraft(rooms,'ch03.s03.three-windows',1),{
    kind:'windows',rooms:['Julia',null,null],selected:'Helen',hint:0,checked:false
  });
  assert.equal(normalizeFieldDraft(rooms,'ch03.s04.unusual-details',0),undefined);
  assert.equal(normalizeFieldDraft(rooms,'ch03.s03.three-windows',0),undefined);
  const old=engine.createChapterThreeCheckpoint();
  old.resume.explorationState.field={kind:'notebook',step:4,checked:true};
  assert.deepEqual(engine.validateChapterThreeCheckpoint(old),engine.createChapterThreeCheckpoint());
  const draft=normalizeFieldDraft({kind:'bedroom',step:4,checked:true},'ch03.s04.unusual-details',0);
  assert.deepEqual(draft,{kind:'bedroom',step:0,hint:0,checked:false});
  assert.equal(normalizeFieldDraft({kind:'notebook',step:4},'ch03.s05.roylott-room',2),undefined);
});

test('missing investigation pictures allow text-only solving and skipping without losing progress',async t=>{
  const {page,save,click,enter}=await session(t);
  await page.route('**/masters/locations/stoke-moran/**',route=>route.abort());
  await enter();
  await click('Continue to the house');
  await click(/stay with you/i);
  await click('Skip activity');
  await click('Continue');
  await click('Continue to the shutter test');
  const buttons=page.locator('.field-scene details button');
  await buttons.first().waitFor();
  assert.equal(await page.locator('.field-frame').isVisible(),false);
  for (const index of [1,2,0]) {
    await buttons.nth(index).focus();
    await page.keyboard.press('Enter');
  }
  await click('Check my map');
  await page.reload();
  await click('Return to the story');
  await click('Continue');
  await buttons.nth(2).click();
  await buttons.nth(3).click();
  await click('Skip activity');
  await click('Continue');
  for(const name of ['saucer','chair','lash'])await click('Continue to the '+name);
  await page.locator('.field-scene details[open]').waitFor();
  await click('Skip activity');
  await click('Continue');
  const final=(await save()).chapters.ch03;
  assert.equal(final.sceneId,'ch03.s06.before-nightfall');
  assert.equal(final.clues.length,7);
  assert.equal(final.activityState['ch03.activity.map-windows'].status,'accepted');
  assert.equal(final.activityState['ch03.activity.rope-provenance'].status,'skipped');
  assert.equal(final.activityState['ch03.activity.record-objects'].status,'skipped');
});
