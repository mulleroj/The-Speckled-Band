import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {createRequestHandler} from '../tools/serve.mjs';
import {sampleCase} from '../tools/preview-case-journal.mjs';
import {SAVE_KEY} from '../src/engine/state.js';
import {activities} from '../src/content/case-reading.js';
import {collect,chapterKey,readPage,normalize} from '../src/engine/case-journal.js';
import {notebookKey} from '../src/engine/notebook.js';
import {nightKey} from '../src/engine/ch04.js';
import {finalKey} from '../src/engine/ch05.js';

const server=createServer(createRequestHandler());
let origin,browser;
before(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  origin='http://127.0.0.1:'+server.address().port+'/';
  browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'chrome'}:{})});
});
after(async()=>{await browser?.close();server.closeAllConnections();server.close();});
const click=(p,name)=>p.getByRole('button',{name,exact:typeof name==='string'}).click();
const get=(p,key)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const entry=['','Compare the three accounts','Examine the blue sheet','Check Helen’s memory','Compare the sounds','Add my investigation report'];
async function session(t,n,config={}){
  const p=await browser.newPage({viewport:{width:config.width||390,height:850},hasTouch:true,reducedMotion:'reduce'});
  const data=sampleCase(n);
  config.change?.(data);
  const errors=[],requests=[];
  p.setDefaultTimeout(7500);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('request',req=>requests.push(req.url()));
  t.after(async()=>{await p.close();assert.deepEqual(errors,[]);});
  await p.addInitScript(seed=>{
    if(!localStorage.getItem('seed')){
      for(const [key,value] of Object.entries(seed))localStorage.setItem(key,JSON.stringify(value));
      localStorage.setItem('seed','done');
    }
  },data);
  if(config.offline)await p.route('**/assets/**',r=>r.abort());
  await p.goto(origin+'?chapter=ch0'+n);
  return {p,d:p.locator('.case-pages'),requests};
}
test('I–V · same case file, keyboard tabs, evidence, notebook return and reading position',async t=>{
  for(const n of [1,2,3,4,5]){
    const {p}=await session(t,n,{width:390});
    const trigger=p.locator('#caseBtn');
    await trigger.waitFor();
    const before=await get(p,SAVE_KEY);
    const dialog=p.locator('#caseDialog');
    const slots=before.chapters;
    const ids=Array.from({length:Math.min(3,n)},(_,i)=>slots['ch0'+(i+1)].clues).flat().sort();
    const count=n<=3?slots['ch0'+n].clues.length:n===4?6:0;
    const nightBefore=await get(p,nightKey(false)),finalBefore=await get(p,finalKey(false));
    assert.deepEqual(await p.locator('header button').evaluateAll(bs=>bs.map(b=>b.id)),['chapterBtn','teacherToggle','caseBtn','restartBtn']);
    assert.equal(await trigger.innerText(),'Case File '+count+' this chapter');
    const tabs=dialog.getByRole('tab');
    await trigger.focus();await p.keyboard.press('Enter');
    assert.deepEqual(await tabs.allTextContents(),['Case File','Evidence Board']);
    assert.equal(await tabs.first().getAttribute('aria-selected'),'true');
    assert.deepEqual(await dialog.locator('[data-record-id]').evaluateAll(rows=>rows.map(r=>r.dataset.recordId).sort()),ids);
    const title=['I · Evidence','II · Evidence','III · Evidence','IV · My night notes','V · My account'][n-1];
    assert.equal(await dialog.locator('#evidenceList h3').first().innerText(),'Chapter '+title);
    const notes=await dialog.locator('#evidenceList [data-note-id]').evaluateAll(rows=>rows.map(r=>r.dataset.noteId).sort());
    assert.equal(notes.length,n===4?6:n===5?7:0);
    const notebook=dialog.getByRole('button',{name:'My case notebook'});
    await notebook.click();await p.locator('.case-pages').waitFor();
    await p.keyboard.press('Escape');
    await p.locator('.case-pages').waitFor({state:'detached'});
    assert.ok(await notebook.evaluate(el=>el===document.activeElement));
    await tabs.first().focus();
    await p.keyboard.press('ArrowRight');
    assert.equal(await tabs.last().getAttribute('aria-selected'),'true');
    assert.deepEqual(await dialog.locator('[data-evidence-id]').evaluateAll(rows=>rows.map(r=>r.dataset.evidenceId).sort()),ids);
    assert.deepEqual(await dialog.locator('#evidenceBoard [data-note-id]').evaluateAll(rows=>rows.map(r=>r.dataset.noteId).sort()),notes);
    assert.equal(await dialog.locator('#caseJournalPanel').isVisible(),false);
    assert.doesNotMatch(await dialog.textContent(),/snake|adder|bitten|Roylott is dead/i);
    for(const [width,height] of [[320,568],[667,375],[820,1180],[1366,768]]){
      await p.setViewportSize({width,height});
      for(const key of ['Home','End']){
        await p.keyboard.press(key);
        const panel=dialog.getByRole('tabpanel');
        const metrics=await panel.evaluate(el=>{
          el.scrollTop=el.scrollHeight;
          const header=document.getElementById('caseTabBoard').getBoundingClientRect();
          return [el.scrollWidth-el.clientWidth,header.top>=0&&header.bottom<=el.getBoundingClientRect().top,el.clientHeight>90];
        });
        assert.deepEqual(metrics,[0,true,true],n+' / '+width+' / '+key);
      }
    }
    await p.keyboard.press('Escape');
    assert.equal(await dialog.isVisible(),false);
    assert.ok(await trigger.evaluate(el=>el===document.activeElement));
    await trigger.tap();
    assert.equal(await tabs.first().getAttribute('aria-selected'),'true');
    await click(dialog,'Close ×');
    assert.deepEqual(await get(p,SAVE_KEY),before);
    assert.deepEqual(await get(p,nightKey(false)),nightBefore);
    assert.deepEqual(await get(p,finalKey(false)),finalBefore);
  }
});

test('I–V · shared story spread, readable subtitles, dialogue and audio at desktop and mobile widths',async t=>{
  const baseline=new Map();
  for(const n of [1,2,3,4,5]){
    const {p}=await session(t,n,{change:data=>{
      if(n===4)delete data[nightKey(false)];
      if(n===5)delete data[finalKey(false)];
    }});
    await p.locator('#storyCopy .audio-playback-control').first().waitFor();
    await p.locator('#visualStage img').evaluate(img=>img.decode());
    for(const width of [320,390,667,820,931,1366,1920]){
      await p.setViewportSize({width,height:width===667?375:860});
      const result=await p.evaluate(()=>{
        const element=s=>document.querySelector(s);
        const box=s=>element(s).getBoundingClientRect();
        const style=(s,keys)=>keys.map(k=>getComputedStyle(element(s))[k]);
        const picture=box('#visualStage img'),paper=box('.story-panel');
        const meta=box('.scene-top'),heading=box('.scene-heading');
        const type=['fontFamily','fontSize','lineHeight','fontWeight','color','letterSpacing'];
        const sizes=['paddingTop','paddingLeft','paddingRight','paddingBottom','backgroundImage','borderLeftWidth'];
        return {
          shared:[
            picture.width, paper.width,
            style('.story-panel',sizes),style('.panel-title',type),style('.body-copy',type),
            style('#stageTitle',type),style('.scene-heading .subtitle',type),
            style('#storyCopy .audio-playback-control',[...type,'minHeight']),
            style('#visualStage',['position','top'])
          ],
          dialogue:element('#storyCopy .dialogue')?[
            style('#storyCopy .dialogue',[...type,...sizes]),
            style('#storyCopy .dialogue :is(b,.speaker)',type)
          ]:null,
          width:document.documentElement.scrollWidth,
          ratio:picture.width/picture.height,
          clear:meta.top>=picture.bottom-1&&meta.bottom<=paper.bottom+1,
          fits:innerWidth>930 ? heading.top>=picture.top&&heading.bottom<=picture.bottom+1&&picture.right<=paper.left+1 :
            heading.top>=picture.bottom&&heading.bottom<=paper.top+1,
          title:element('#stageTitle').textContent.trim(),
          caption:element('#stageSubtitle').textContent.trim()
        };
      });
      const step='chapter '+n+' at '+width;
      assert.equal(result.width,width,step);
      assert.ok(Math.abs(result.ratio-1.5)<.01,step);
      assert.ok(result.clear&&result.fits&&result.title&&result.caption,step);
      if(!baseline.has(width))baseline.set(width,result);
      assert.deepEqual(result.shared,baseline.get(width).shared,step);
      if(n<5)assert.deepEqual(result.dialogue,baseline.get(width).dialogue,step);
    }
  }
});

test('Incorrect attribution cannot reappear in the timeline from an older save',()=>{
  const {id,label}=activities[1].lines[0];
  const wrong=normalize({kept:[id],answers:{[id]:'Julia on earlier nights'}},1);
  assert.deepEqual(wrong.kept,[]);
  assert.deepEqual(wrong.links,{});
  assert.deepEqual(wrong.labels,{});
  assert.deepEqual(normalize({kept:[id],answers:{[id]:label}},1).kept,[id]);
});

test('Editing an idea saves a single revision and clears old links before blur',async t=>{
  const key=chapterKey(2);
  const {p,d}=await session(t,2,{change:data=>{
    data[key]={version:1,chapter:2,archive:[],page:{
      notes:{idea:'An old idea',counter:'A different reason'},disproved:true,
      links:{'marriage-income':'supports my idea'}
    }};
  }});
  await click(p,entry[2]);
  const idea=d.locator('textarea').nth(1);
  await idea.fill('A new idea');
  await idea.press('!');
  const saved=(await get(p,key)).page;
  assert.deepEqual(saved.history,['An old idea · Against it: A different reason']);
  assert.deepEqual(saved.links,{});
  assert.equal(saved.notes.counter,'');
  assert.equal(saved.disproved,false);
  await p.reload();await click(p,entry[2]);
  assert.equal(await idea.inputValue(),'A new idea!');
});

test('IV · timeline records the signal once between the plan and the night sounds',async t=>{
  const {p,d}=await session(t,4);
  await click(p,entry[4]);await click(d,'Index');
  const timeline=d.getByText('Timeline',{exact:true}).locator('..');
  await timeline.locator('summary').click();
  const text=await timeline.innerText();
  assert.match(text,/Plan .*At eleven.*A bird/s);
  assert.doesNotMatch(text,/I saw · The lamp|My question/);
});

const visibleWidth=async d=>assert.equal(await d.locator('.ink-paper').evaluate(el=>el.scrollWidth-el.clientWidth),0);

test('12 source fragments match the canonical B1 blocks, including the recorded interview',()=>{
  const lines=Object.values(activities).flatMap(a=>a.lines);
  assert.equal(new Set(lines.map(l=>l.id)).size,12);
  for(const entry of lines)assert.equal(entry.block.text.split(entry.fragment).length,2);
  assert.equal(activities[4].lines.filter(line=>line.label===true).length,2);
});

test('A later stored page cannot create earlier clues, unlock text or replace malformed data',()=>{
  let raw='{"version":42}';
  const storage={getItem:()=>raw,setItem:(key,v)=>{raw=v;}};
  const book=readPage(storage,1);
  assert.ok(book.save());
  assert.equal(raw,'{"version":42}');
  const current={clues:[],sceneId:'ch01.entry'};
  const view=collect({n:1,current,storage,histories:sampleCase(5)[SAVE_KEY].chapters},book);
  assert.deepEqual(view.clips,[]);assert.deepEqual(view.cards,[]);
  assert.equal(view.reachedPlan,false);assert.equal(view.seen,false);
  assert.deepEqual(normalize({kept:['ch04.s05.narrator.03'],hint:12},1).kept,[]);
  raw=null;
  const a=readPage(storage,2),b=readPage(storage,2);
  assert.equal(a.save(),'');assert.match(b.save(),/Another tab/);
});

test('I · incorrect attribution can be corrected, all three clips play, timeline uses event time',async t=>{
  const {p,d}=await session(t,1,{width:320});
  await click(p,entry[1]);
  const before=await get(p,SAVE_KEY);
  await d.locator('select').first().selectOption('Julia on earlier nights');
  assert.equal(await d.getByRole('button',{name:'Keep this line'}).count(),0);
  assert.equal(await d.locator('.ink-primary').first().isVisible(),false);
  assert.deepEqual((await get(p,chapterKey(1))).page.kept,[]);
  for(const i of [0,1,2]){
    await d.locator('select').nth(i).selectOption(activities[1].lines[i].label);
    await click(d,'Keep this line');
    const sound=d.locator('.audio-playback-control').nth(i);
    await sound.click();
    await p.waitForFunction(i=>document.querySelectorAll('.case-pages .audio-playback-control')[i].innerText==='Pause audio',i);
    await sound.click();
  }
  await visibleWidth(d);
  await click(d,'Index');
  await d.getByText('Timeline',{exact:true}).click();
  const text=await d.innerText();
  assert.ok(text.indexOf('Julia told me')<text.indexOf('On the night Julia died'));
  assert.ok(text.indexOf('On the night Julia died')<text.indexOf('Last night,'));
  assert.deepEqual(await get(p,SAVE_KEY),before);
  await p.keyboard.press('Escape');
  await p.reload();
  assert.equal((await get(p,chapterKey(1))).page.kept.length,3);
  await click(p,entry[1]);await d.locator('.ink-quote').first().waitFor();
  assert.equal(await d.locator('.ink-kept').count(),3);
});

test('II · direct entry, no invented history, support, editable link, teacher key and narrow board',async t=>{
  const {p,d}=await session(t,2,{width:320,change:data=>{delete data[SAVE_KEY].chapters.ch01;}});
  await click(p,entry[2]);
  assert.equal(await d.getByText('Teacher guide').count(),0);
  await click(d,'Index');
  assert.match(await d.innerText(),/Evidence · 4/);
  await click(d,'Investigate');
  for(let i=0;i<4;i++)await click(d,/Give me a hint|Next hint/);
  await d.locator('.ink-quote').nth(1).press('Enter');
  await click(d,'Keep this line');
  await d.locator('textarea').nth(1).fill('He may lose money.');
  await click(d,'Board');
  await d.locator('select').nth(0).selectOption({index:1});
  await d.locator('select').nth(1).selectOption({index:2});
  await visibleWidth(d);
  await click(d,'Close notebook');
  await p.reload();await click(p,entry[2]);
  await click(d,'Board');
  assert.equal(await d.locator('select').first().inputValue(),'supports my idea');
  await click(d,'Close notebook');await click(p,'Teacher Mode: OFF');
  await click(p,entry[2]);await click(d,'Teacher guide');
  assert.equal(await d.getByText(/£750/).count(),0);
  await click(d,'Show answer key');assert.match(await d.innerText(),/£750/);
  await click(d,'Investigate');await click(d,'Teacher guide');
  assert.equal(await d.getByText(/£750/).count(),0);
});

test('III · a failed second archive restores the pilot, journal and chapter together',async t=>{
  const key=chapterKey(3);
  const {p}=await session(t,3,{change:data=>{
    data[notebookKey]={version:1,activity:'ch03.s04.reading',revision:4,archives:[],page:{notes:{idea:'My first guess'}}};
    data[key]={version:1,chapter:3,archive:[],page:{notes:{idea:'Another guess'}}};
  }});
  const readAll=()=>Promise.all([SAVE_KEY,notebookKey,key].map(k=>get(p,k)));
  await p.getByRole('button',{name:'Restart Chapter III'}).waitFor();
  const before=await readAll();
  await p.evaluate(k=>{
    const set=Storage.prototype.setItem;
    Storage.prototype.setItem=function(name,value){
      if(name===k)throw new DOMException('Full','QuotaExceededError');
      return set.call(this,name,value);
    };
  },key);
  const messages=[];
  p.on('dialog',async dialog=>{messages.push(dialog.message());await dialog.accept();});
  await click(p,'Restart Chapter III');
  assert.match(messages[1],/could not be set aside/);
  assert.deepEqual(await readAll(),before);
});

test('III · signalled letter stays sealed before IV/3 and is restored at the correct window',async t=>{
  const {p,d}=await session(t,3);
  await click(p,entry[3]);await d.locator('.ink-quote').nth(1).tap();await click(d,'Keep this line');
  await click(d,'Close notebook');await click(p,'Continue');
  await click(p,'Write a letter to myself');
  await d.locator('textarea').first().fill('MY SECRET SIGNAL');
  await click(d,'Seal my letter');
  assert.doesNotMatch(await d.innerText(),/MY SECRET SIGNAL/);
  await click(d,'Close notebook');
  await click(p,/How will we know when Helen is ready/);await click(p,'Continue');
  await p.getByRole('link',{name:/Continue to Chapter IV/}).click();
  await click(p,'Case File 0 this chapter');await click(p,'My case notebook');
  assert.doesNotMatch(await d.innerText(),/MY SECRET SIGNAL/);
  assert.equal(await d.getByText('Signal',{exact:true}).count(),0);
  await click(d,'Close notebook');await click(p,'Close ×');
  await click(p,'Skip activity');await click(p,'Skip activity');
  await click(p,'Check the signal');
  assert.match(await d.innerText(),/MY SECRET SIGNAL/);
});

test('IV · silent route, two citations, working question and restart keep original history independent',async t=>{
  const {p,d}=await session(t,4,{offline:true});
  await click(p,entry[4]);
  for(const i of [1,2]){
    await d.locator('.ink-quote').nth(i).tap();
    await click(d,'Keep this line');
  }
  assert.match(await d.innerText(),/Ready to explain/);
  await d.locator('textarea').nth(3).fill('Could I see it?');
  await click(d,'Close notebook');
  const before=await get(p,SAVE_KEY);
  p.once('dialog',q=>q.accept());
  await click(p,'Restart Chapter IV');
  const record=await get(p,chapterKey(4));
  assert.deepEqual(record.page,{});
  assert.equal(record.archive[0].notes.question,'Could I see it?');
  assert.deepEqual(await get(p,SAVE_KEY),before);
});

test('IV · case file count follows retries, skipped tasks and earlier scenes',async t=>{
  const {p}=await session(t,4);
  const badge=p.locator('#badge');
  await p.locator('.night-task').waitFor();
  assert.equal(await badge.innerText(),'6');
  await click(p,'Try again');
  assert.equal(await badge.innerText(),'5');
  await click(p,'Skip activity');
  await click(p,'Case File 5 this chapter');
  const dialog=p.locator('#caseDialog');
  assert.equal(await dialog.locator('#evidenceList [data-note-id]').count(),5);
  assert.equal(await dialog.locator('[data-note-id="ch04.s06"]').count(),0);
  assert.equal(await dialog.locator('#evidenceBoard [data-note-id="ch04.s01"] .evidence-type').innerText(),'Plan');
  await click(dialog,'Close ×');
  await click(p,'← Back');await click(p,'← Back');await click(p,'← Back');
  await click(p,'Case File 4 this chapter');
  assert.equal(await dialog.locator('[data-note-id="ch04.s05"]').count(),0);
});

test('V · own answers remain separate from acquired evidence and follow submission and editing',async t=>{
  const {p,requests}=await session(t,5);
  const dialog=p.locator('#caseDialog');
  const slots=p.locator('.night-task select');
  for(const [i,n] of [3,0,2].entries()){
    await slots.nth(i).selectOption(String(n));
    assert.equal(await p.locator('#badge').innerText(),String(i+1));
  }
  for(const status of ['Draft','Submitted','Draft']){
    await click(p,'Case File 3 this chapter');
    assert.equal(await dialog.locator('#evidenceList [data-note-id^="ch05."] .evidence-type').filter({hasText:status}).count(),3);
    await dialog.getByRole('tab',{name:'Evidence Board'}).click();
    assert.equal(await dialog.locator('[data-evidence-id]').count(),18);
    assert.equal(await dialog.locator('#evidenceBoard [data-note-id^="ch05."]').count(),3);
    assert.equal(await dialog.locator('#evidenceBoard [data-note-id="ch04.s07"] .evidence-type').innerText(),'Open question');
    assert.doesNotMatch(await dialog.textContent(),/snake|adder|bitten/i);
    await click(dialog,'Close ×');
    if(status==='Submitted')await click(p,'Edit my account');
    else await click(p,'Submit my account');
  }
  await click(p,'Edit my account');await click(p,'← Back');
  await click(p,'Case File 0 this chapter');
  assert.equal(await dialog.locator('[data-note-id^="ch05."]').count(),0);
  assert.ok(!requests.some(r=>/ch05-ending|final-deduction\/0[345]|ch05\/audio-runtime/.test(r)));
});

test('IV and V · move timeline entries using buttons and dragging without changing the order rules',async t=>{
  const {p}=await session(t,4,{change:data=>{
    const night=data[nightKey(false)];night.index=4;delete night.answers['ch04.s05'];delete night.answers['ch04.s06'];
  }});
  for(const i of [2,1,0])await p.locator('.night-task .choice').nth(i).click();
  await p.getByRole('button',{name:/^Earlier/}).first().press('Enter');
  await p.getByRole('button',{name:'Continue',exact:true}).waitFor();
  assert.equal((await get(p,nightKey(false))).answers['ch04.s05'],'ordered');
  const f=(await session(t,5,{width:1366,change:data=>{delete data[finalKey(false)];}})).p;
  for(const i of [3,1,0,2])await f.locator('.night-task .choice').nth(i).click();
  const items=f.locator('.night-task li');
  await items.nth(1).dragTo(items.first());
  await f.getByRole('button',{name:'Continue',exact:true}).waitFor();
  assert.deepEqual((await get(f,finalKey(false))).order,[0,1,2,3]);
});

test('V · draft survives reload, submit freezes the report and the explanation stays gated',async t=>{
  const {p,d,requests}=await session(t,5);
  await click(p,entry[5]);
  await d.locator('textarea').first().fill('I am unsure.');
  await d.locator('summary').first().click();await d.getByText('Attach',{exact:true}).first().click();
  await click(d,'Close notebook');await p.reload();await click(p,entry[5]);
  assert.equal(await d.locator('textarea').first().inputValue(),'I am unsure.');
  await click(d,'Close notebook');
  for(const [i,n] of [3,1,2].entries())await p.locator('.night-task select').nth(i).selectOption(String(n));
  await click(p,'Submit my account');await click(p,'Read my report');
  assert.equal(await d.locator('textarea').count(),0);
  assert.match(await d.innerText(),/Attached evidence · 1/);
  assert.equal((await get(p,chapterKey(5))).page.submission.report.who,'I am unsure.');
  assert.ok(!requests.some(r=>/ch05-ending|final-deduction\/0[345]|ch05\/audio-runtime/.test(r)));
  await click(d,'Close notebook');await click(p,'Edit my account');await click(p,entry[5]);
  await d.locator('textarea').first().fill('I am unsure about the light.');
  await click(d,'Close notebook');await p.reload();
  await click(p,'Submit my account');await click(p,'Read my report');
  await d.getByText('I am unsure about the light.',{exact:true}).waitFor();
  assert.equal((await get(p,chapterKey(5))).page.submission.report.who,'I am unsure about the light.');
  await click(d,'Close notebook');
  await click(p,'Open the door');await click(p,'Read Holmes’s explanation');
  await click(p,'Compare my report');await visibleWidth(d);
  assert.match(await d.innerText(),/I am unsure/);
  await d.locator('textarea').fill('MY LATER REFLECTION');
  await click(d,'Close notebook');await click(p,'Close the case');await click(p,'Review my account');
  await click(p,'Read my report');
  assert.doesNotMatch(await d.innerText(),/MY LATER REFLECTION/);
});
