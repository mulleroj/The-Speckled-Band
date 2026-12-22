import test from 'node:test';
import assert from 'node:assert/strict';
import { classroomBook } from '../src/engine/classroom.js';
import { config, inspect, complete, valid } from '../src/content/classroom-case.js';
import { sampleCase } from '../tools/preview-case-journal.mjs';
import { chapterKey } from '../src/engine/case-journal.js';
import { finalKey } from '../src/engine/ch05.js';
import { nightKey } from '../src/engine/ch04.js';
import { SAVE_KEY } from '../src/engine/state.js';
import { work } from './fixtures/school-work.mjs';

const locks={request:(key,run)=>Promise.resolve().then(run)};
function example(required=[1,2,3,4]){
  const m=new Map();
  const base={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
  const book=classroomBook(base,config);
  const settings=book.create('ST-21',required);
  const school=book.open(settings.id);
  const set=(k,v)=>school.storage.setItem(k,JSON.stringify(v));
  const get=k=>JSON.parse(school.storage.getItem(k));
  for(const [k,v] of Object.entries(work()))set(k,v);
  return {m,base,book,settings,school,set,get,build:()=>inspect(school)};
}
test('Classroom · v3 reading progress cannot fill either of two new attempts',()=>{
  const {m,book,settings,build}=example();
  const old=sampleCase(5)[SAVE_KEY];
  m.set(SAVE_KEY,JSON.stringify(old));
  const fresh=book.create('',[]);
  assert.notEqual(fresh.id,settings.id);
  const attempt=book.open(fresh.id);
  assert.equal(attempt.storage.getItem(SAVE_KEY),null);
  assert.deepEqual(inspect(attempt).rows.map(r=>r.status),['Not assigned','Not assigned','Not assigned','Not assigned','Incomplete']);
  assert.ok(complete(build()));
  assert.deepEqual(JSON.parse(m.get(SAVE_KEY)),old);
});
test('Classroom · all 36 hypotheses require a sourced report, links and a question',()=>{
  const {build,set,get,settings}=example();
  const final=get(finalKey(false)),report=get(chapterKey(5));
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    set(finalKey(false),{...final,answers:[i,j,k]});
    assert.ok(valid(build(),settings));
    set(chapterKey(5),{...report,page:{}});
    assert.ok(!complete(build()));
    set(chapterKey(5),report);
  }
  for(const key of ['who','support','question']){
    const v=structuredClone(report);v.page.report[key]='  \n\t\u200b ';
    set(chapterKey(5),v);assert.ok(!complete(build()));
  }
  for(const change of [{attached:['mud','mud']},{attached:['mud','ghost']},{links:{}}]){
    set(chapterKey(5),{...report,page:{...report.page,...change}});assert.ok(!complete(build()));
  }
});
test('Classroom · check actual journal work, skipped ordering and transcript recovery',()=>{
  const {school,get,set,build}=example();
  assert.ok(complete(build()));
  for(const n of [1,2,3,4]){
    const prev=get(chapterKey(n));
    const page=structuredClone(prev.page);page.kept=[];
    set(chapterKey(n),{...prev,page});
    school.storage.setItem('skip.'+n,'yes');
    assert.equal(build().rows[n-1].status,'Skipped');
    assert.ok(!complete(build()));set(chapterKey(n),prev);
  }
  const watch=get(nightKey(false));watch.answers['ch04.s05']='skip';set(nightKey(false),watch);
  assert.equal(complete(build()),false);
  const notes=get(chapterKey(4));notes.page.classOrder=[0,0,2];set(chapterKey(4),notes);
  assert.ok(!complete(build()));
  notes.page.classOrder=[0,1,2];set(chapterKey(4),notes);
  assert.ok(complete(build()));
  const custom=example([2]);custom.set(chapterKey(1),{chapter:1,version:1,archive:[],page:{}});
  assert.equal(custom.build().rows[0].status,'Not assigned');assert.ok(complete(custom.build()));
});
test('Classroom · a write that is dropped or unreadable cannot open the door',async()=>{
  for(const mode of ['drop','quota','bad']){
    const {school,base,build}=example();
    const write=base.setItem;
    base.setItem=(key,val)=>{
      if(!key.endsWith('.original'))return write(key,val);
      if(mode==='quota')throw Error('quota');
      if(mode==='bad')write(key,'{}');
    };
    await assert.rejects(school.seal(locks,build));
    if(mode!=='bad'){
      base.setItem=write;
      assert.deepEqual((await school.seal(locks,build)).answers,[0,1,2]);
    }
  }
});
test('Classroom · two writers, draft edits and reflection leave one read-only original',async()=>{
  const {school,book,settings,build}=example();
  const other=book.open(settings.id);
  const results=await Promise.allSettled([school.seal(locks,build),other.seal(locks,()=>inspect(other))]);
  assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
  const next=book.open(settings.id);
  const first=structuredClone(next.original);
  next.storage.setItem('reflection','I now have another idea.');
  next.storage.setItem(chapterKey(5),'{}');
  assert.throws(()=>other.storage.setItem(chapterKey(1),'{}'));
  assert.deepEqual(book.open(settings.id).original,first);
  await assert.rejects(next.seal(locks,build));
});
