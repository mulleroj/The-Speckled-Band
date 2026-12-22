import { activities, sourceLines, classes, relationNames, reportFields } from '../content/case-reading.js';
import { roomReading, readingStage } from '../content/room-reading.js';
import { openNotebook } from './notebook.js';
import { evidenceRegistry } from '../content/evidence.js';
import { chapterTwo } from '../content/ch02.js';
import { chapterThree } from '../content/ch03.js';
import { watchNotes } from './ch04.js';

export const chapterKey = n=>'baker-street.case01.journal.v1.ch0'+n;
const clean = value=>typeof value==='string'?value.slice(0,400):'';
const map = (keys,read)=>Object.fromEntries(keys.map(k=>[k,read(k)]));
const subset = (value,all)=>Array.isArray(value)?[...new Set(value.filter(id=>all.includes(id)))]:[];
export const fields = ['observation','idea','reason','question','person','signal','challenge','challengeQuestion','reflection','counter'];
export function normalize(raw,n) {
  const activity=activities[n];
  const ids=(activity?.lines||[]).map(l=>l.id);
  const known=[...sourceLines.map(l=>l.id),...roomReading.segments.map(l=>l.id),...Object.keys(evidenceRegistry)];
  const answers=map(ids,id=>activity?.options?.includes(raw?.answers?.[id])?raw.answers[id]:'');
  const kept=subset(raw?.kept,ids).filter(id=>!activity.options||
    activity.lines.some(line=>line.id===id&&answers[id]===line.label));
  const choices=(values,options)=>map(known.filter(id=>options.includes(values?.[id])),id=>values[id]);
  return {
    notes:map(fields,k=>clean(raw?.notes?.[k])),
    kept, answers,
    ...(n===4 && Array.isArray(raw?.classOrder) && raw.classOrder.length<=3 &&
      new Set(raw.classOrder).size===raw.classOrder.length && raw.classOrder.every(i=>[0,1,2].includes(i))?{classOrder:[...raw.classOrder]}:{}),
    hint:[1,2,3,4].includes(raw?.hint)?raw.hint:0,
    selected:ids.includes(raw?.selected)?raw.selected:'',
    history:Array.isArray(raw?.history)?raw.history.map(v=>typeof v==='string'?v.slice(0,820):'').filter(Boolean).slice(-20):[],
    links:choices(raw?.links,relationNames),
    labels:choices(raw?.labels,classes),
    disproved:raw?.disproved===true,
    sealed:raw?.sealed===true,
    report:map(Object.keys(reportFields),k=>clean(raw?.report?.[k])),
    attached:subset(raw?.attached,known),
    submission:n===5&&raw?.submission?{
      report:map(Object.keys(reportFields),k=>clean(raw.submission.report?.[k])),
      attached:subset(raw.submission.attached,known)
    }:null,
    review:subset(raw?.review,[0,1,2,3])
  };
}

export function readPage(storage,n) {
  const key=chapterKey(n);
  let base,parsed,warning='',dirty=false;
  try {
    base=storage.getItem(key);
    if(base!==null) {
      const row=JSON.parse(base);
      if(row?.version!==1||row.chapter!==n||!row.page||Array.isArray(row.page)
         ||typeof row.page!=='object'||!Array.isArray(row.archive))throw Error();
      parsed=row;
    }
  } catch {warning='The notebook could not be read. Changes stay on this page only.';}
  const page=normalize(parsed?.page,n);
  function save() {
    dirty=true;
    if(warning)return warning;
    try {
      if(storage.getItem(key)!==base)return 'Another tab changed these notes. Copy your words before reloading.';
      const next=JSON.stringify({version:1,chapter:n,archive:parsed?.archive||[],page});
      storage.setItem(key,next);
      base=next;
      dirty=false;
      return '';
    } catch {
      // A school draft may still be recoverable in the tab while writes are blocked.
      if(storage.school)try { base=storage.getItem(key); } catch {}
      return 'Not saved. Copy your words before leaving or try again.';
    }
  }
  return {page,save,warning,get dirty(){return dirty;}};
}

// All boundaries are derived from already validated story progress. A journal entry
// never grants a clue, opens a chapter or moves a reader to a later scene.
export function collect(ctx,book) {
  const {n,storage,histories,current,watch}=ctx;
  const progress=i=>n===i?current:histories?.['ch0'+i];
  const one=progress(1),two=progress(2),three=progress(3);
  const night=n===4?current:watch;
  const atThree=n>=3&&three?chapterThree.sceneIds.indexOf(three.sceneId):-1;
  const stages={
    1:n>=1&&one?.sceneId==='ch01.closing'&&one.clues.includes('whistle')&&one.clues.includes('lastwords'),
    2:n>=2&&two?.clues?.includes('marriage-income')&&
      (two.sceneId===chapterTwo.sceneIds[5]||two.sceneId===chapterTwo.sceneIds[4]&&two.answer==='correct'),
    3:atThree>4||atThree===4&&three.resume.phaseIndex>=1,
    4:n>=4&&night?.index>=5,
    5:n===5&&current.index>=1
  };
  const reachedPlan=atThree===5;
  const seen=n>=4&&night?.index>=2;
  const explained=n===5&&current.index>=3&&current.submitted;
  const pages={},cards=[],clips=[];
  for(let i=1;i<=n;i++){
    if(i<=3)for(const id of progress(i)?.clues||[]){
      const clue=evidenceRegistry[id];
      if(clue?.chapterId==='ch0'+i)cards.push({n:i,id,text:clue.description,title:clue.title,source:clue.sourceSceneId,type:clue.playerLabel||clue.boardType});
    }
    if(!stages[i]&&!(i===4&&seen))continue;
    const page=(i===n?book:readPage(storage,i)).page;
    pages[i]=page;
    if(!stages[i])continue;
    for(const entry of activities[i]?.lines||[])if(page.kept.includes(entry.id))
      clips.push({...entry,n:i,origin:activities[i].origin});
  }
  let pilot;
  if(atThree>=3&&readingStage(three)===2) {
    pilot=openNotebook(storage).page;
    for(const item of roomReading.segments)if(pilot.kept.includes(item.id))
      clips.push({n:3,id:item.id,origin:'III · Unusual Details',fragment:item.quote,block:roomReading.blocks.find(b=>b.id===item.id)});
  }
  const sounds=n>=4&&night?watchNotes(night):[];
  return {pages,stages,cards,clips,pilot,reachedPlan,seen,explained,sounds};
}
