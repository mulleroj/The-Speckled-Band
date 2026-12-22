import { SAVE_KEY, M01_STORAGE_KEY, freshState, saveEnvelope, migrateSave } from './state.js';
import { lastKey, journey } from './journey.js';
import { nightKey } from './ch04.js';
import { finalKey } from './ch05.js';
import { chapterKey } from './case-journal.js';
import { notebookKey } from './notebook.js';

// Deliberately exclude school attempts, recordings, rehearsal and unrelated sites' data.
const readingKeys=[SAVE_KEY,M01_STORAGE_KEY,lastKey,nightKey(false),finalKey(false),
  notebookKey,...[1,2,3,4,5].map(chapterKey)];
function apply(storage,changes){
  const before=changes.map(([key])=>[key,storage.getItem(key)]);
  const set=(key,value)=>{
    if(value===null)storage.removeItem(key);
    else storage.setItem(key,value);
    if(storage.getItem(key)!==value)throw Error('Storage unavailable');
  };
  let i=0;
  try{
    for(;i<changes.length;i++)set(...changes[i]);
  }catch(error){
    for(;i>=0;i--){
      try{set(...before[i]);}catch{/* Keep trying the remaining keys. */}
    }
    throw error;
  }
}
export function resetReading(storage){
  apply(storage,readingKeys.map(key=>[key,null]));
}
export function readingInfo(storage){
  try{
    // Preview the bookmark without running a write-on-load migration on the cover.
    const current=storage.getItem(SAVE_KEY);
    const raw=JSON.parse(current||storage.getItem(M01_STORAGE_KEY)||'null');
    const saved=migrateSave(raw,!current);
    const {resume}=journey(storage,saved);
    const hasSave=readingKeys.some(key=>storage.getItem(key)!==null);
    let teacher=saved.teacher;
    for(const n of [4,5]){
      if(resume!=='ch0'+n&&!(n===4&&resume==='ch05'))continue;
      const value=JSON.parse(storage.getItem(n===4?nightKey(false):finalKey(false))||'null');
      teacher=value?.teacher??teacher;
    }
    return {hasSave,resume,teacher};
  }catch{return {hasSave:true,resume:'ch01',teacher:false};}
}
export function beginReading(storage,on){
  // Change only the preference. Keep every existing chapter snapshot intact.
  const current=storage.getItem(SAVE_KEY);
  const legacy=current?null:storage.getItem(M01_STORAGE_KEY);
  const main=current?JSON.parse(current):saveEnvelope(legacy?migrateSave(JSON.parse(legacy),true):freshState());
  main.teacherMode=on;
  const changes=[[SAVE_KEY,JSON.stringify(main)]];
  for(const key of [nightKey(false),finalKey(false)]){
    const value=JSON.parse(storage.getItem(key)||'null');
    if(value)changes.push([key,JSON.stringify({...value,teacher:on})]);
  }
  apply(storage,changes);
}
