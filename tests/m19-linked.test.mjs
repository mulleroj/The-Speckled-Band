import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
import { createRequestHandler } from '../tools/serve.mjs';
import { SAVE_KEY,validateChapterThreeCheckpoint } from '../src/engine/state.js';
import { chapterThree } from '../src/content/ch03.js';
import { chapterOne } from '../src/content/ch01.js';
import { nightWatch } from '../src/content/ch04.js';
import { nightKey } from '../src/engine/ch04.js';
import { finalKey } from '../src/engine/ch05.js';
import { storyBlocks } from '../src/audio/ch01.js';
import { evidenceRegistry } from '../src/content/evidence.js';

const server=createServer(createRequestHandler(process.cwd()));
let browser,base;
before(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  base='http://127.0.0.1:'+server.address().port+'/';
  browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'chrome'}:{})});
});
after(async()=>{await browser?.close();server.closeAllConnections();server.close();});
async function open(t){
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  page.setDefaultTimeout(8500);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  t.after(async()=>{await page.close();assert.deepEqual(errors,[]);});
  return page;
}

test('I has both alternative observations, complete A/B pairs and a traceable account before V',()=>{
  const takes=JSON.parse(readFileSync('artifacts/m19-ch01-voices/manifest.json'));
  const {items}=JSON.parse(readFileSync('assets/audio/case01/ch01/audio-runtime-manifest.json'));
  const blocks=Object.keys(chapterOne.copy).flatMap(k=>storyBlocks(k,'both'));
  const hash=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
  assert.equal(blocks.length,23);
  assert.equal(takes.length,46);
  assert.equal(new Set(takes.map(t=>t.sha256)).size,46);
  assert.equal(items.length,blocks.length);
  for(const block of blocks){
    const item=items.find(r=>r.audioMomentId===block.id);
    assert.equal(item.text,block.text);
    for(const variant of ['A','B']){
      const take=takes.find(t=>t.id===block.id&&t.variant===variant);
      assert.equal(take.sourceText,block.text);
      assert.equal(hash(take.file),take.sha256);
      if(variant===item.variant)assert.equal(hash(item.audioPath.slice(1)),take.sha256);
    }
  }
  assert.notEqual(storyBlocks('observations','ready').at(-1).id,storyBlocks('observations','questions').at(-1).id);
  assert.ok(chapterOne.copy.closing.some(b=>b.speaker==='HELEN STONER'&&b.text.includes('metal falling')));
  assert.match(evidenceRegistry.lastwords.description,/Helen heard a whistle and a noise like metal/);
  assert.notEqual(nightWatch[0].art.src,nightWatch[1].art.src);
});

test('I review keeps B and X on reload and plays B without touching progress',async t=>{
  const p=await open(t);
  await p.goto(base+'previews/dabing-I.html');
  await p.locator('[data-pick="B"]').first().click();
  await p.locator('[data-pick="X"]').nth(1).click();
  await p.reload();
  await p.waitForSelector('article');
  assert.match(await p.inputValue('#code'),/^I BX --- ----- --- ---- ------$/);
  await p.click('header a');
  await p.waitForSelector('.audio-playback-control');
  assert.equal(await p.locator('.audio-playback-control').count(),1);
  const req=p.waitForResponse(r=>r.url().endsWith('ch01.entry.story.01__B.mp3'));
  await p.click('.audio-playback-control');
  assert.ok((await req).ok());
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),SAVE_KEY),null);
});

test('Ordinary menu gates III, restores old linked saves and keeps answers after rereading',async t=>{
  const p=await open(t);
  await p.goto(base+'?read');
  await p.click('#chapterBtn');
  assert.equal(await p.locator('#chapterList button:enabled').count(),2);
  await p.keyboard.press('Escape');
  const raw = JSON.parse(readFileSync('previews/m14.8-ch03-production/author-save-v3.json','utf8'));
  const sceneId = chapterThree.sceneIds.at(-1);
  const group = 'ch03.s02.choice-group.helen-response';
  raw.chapters.ch03 = validateChapterThreeCheckpoint({
    sceneId,completed:true,clues:Object.keys(chapterThree.evidenceContracts),
    resume:{sceneId,phaseIndex:0,lastCompletedStoryBlockId:'ch03.s06.narration.crown'},
    choices:{[group]:chapterThree.dialogueChoiceGroups[group].choices[0].id},
    activityState:Object.fromEntries(Object.values(chapterThree.activities).map(a=>
      [a.id,{status:'accepted',choiceId:a.choices.find(c=>c.accepted && (c.continues || a.sceneId===sceneId)).id}]))
  });

  const answers=Object.fromEntries(nightWatch.map(s=>[s.id,s.question?'skip':'read']));
  const save={
    [SAVE_KEY]:raw,
    [nightKey(false)]:{version:1,index:7,answers},
    [finalKey(false)]:{version:1,index:4,order:[0,1,2,3],answers:[3,1,2],submitted:true,language:[2,0,1]}
  };
  await p.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,JSON.stringify(v));},save);
  await p.goto(base+'?read');
  await p.getByRole('button',{name:/Read the explanation again/}).click();
  await p.reload();
  await p.getByRole('button',{name:'Close the case'}).click();
  await p.waitForSelector('select');
  assert.deepEqual(await p.locator('select').evaluateAll(fields=>fields.map(f=>f.value)),['2','0','1']);
  await p.getByRole('button',{name:'Chapters'}).click();
  assert.equal(await p.locator('#chapterList button:enabled').count(),5);
  await p.getByRole('button',{name:/Chapter 4 ·/}).click();
  await p.waitForSelector('.night-task a');
  assert.equal(new URL(p.url()).search,'?chapter=ch04');
  await p.goto(base+'?read');
  await p.getByRole('link',{name:/Continue to Chapter V/}).click();
  await p.waitForSelector('select');
  assert.equal(new URL(p.url()).search,'?chapter=ch05');
  assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),SAVE_KEY),raw);
});
