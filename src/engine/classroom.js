import { validAssignment, studentCode } from './assignment.js';

// A classroom attempt has its own key space. The original is never a draft key.
// Reading Mode continues to use the browser's unmodified storage.
const idPattern=/^[a-f0-9]{32}$/;
export function classroomBook(base,config) {
  const root='baker-street.school.v1.'+config.id+'.';
  const prefix=id=>root+id+'.';
  function metadata(id) {
    if(!idPattern.test(id))throw Error('Invalid attempt');
    const data=JSON.parse(base.getItem(prefix(id)+'settings'));
    if(data?.id!==id || data.version!==1 || typeof data.code!=='string' ||
      !Array.isArray(data.required)||!data.required.every(n=>config.tasks.some(t=>t.n===n))||
      !data.required.includes(config.final))throw Error('Attempt unavailable');
    if('assignment' in data && (!validAssignment(data.assignment) ||
      JSON.stringify(data.required)!==JSON.stringify(data.assignment.required) ||
      studentCode(data.code)!==data.code))throw Error('Invalid assignment settings');
    return data;
  }
  function create(code,required,assignment) {
    if(assignment!==undefined){
      if(!validAssignment(assignment))throw Error('Invalid assignment');
      code=studentCode(code);
      required=assignment.required;
    }
    const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
    const key=prefix(id)+'settings';
    if(base.getItem(key)!==null)throw Error('Duplicate attempt');
    const data={version:1,id,started:Date.now(),code:code.trim().slice(0,40)||'Student-'+id.slice(0,6),
      required:config.tasks.filter(t=>required.includes(t.n)||t.n===config.final).map(t=>t.n)};
    if(assignment)data.assignment=structuredClone(assignment);
    write(key,JSON.stringify(data));
    return data;
  }
  function write(key,value){
    base.setItem(key,value);
    if(base.getItem(key)!==value)throw Error('Cannot verify save');
  }
  function list(){
    const items=[];
    for(let i=0;i<base.length;i++){
      const key=base.key(i);
      if(key?.startsWith(root)&&key.endsWith('.settings')){
        try{items.push(metadata(key.slice(root.length,-9)));}catch{/* Keep unreadable attempts intact. */}
      }
    }
    return items.sort((a,b)=>b.started-a.started);
  }
  function open(id){
    const settings=metadata(id), initial=JSON.stringify(settings);
    const space=prefix(id), sealKey=space+'original', pending=new Map(), seen=new Map();
    const key=k=>space+'work.'+k;
    function original(){
      const raw=base.getItem(sealKey);
      if(raw===null)return null;
      const saved=JSON.parse(raw);
      if(!config.valid(saved,settings))throw Error('Unreadable original');
      return saved;
    }
    const opened=original();
    function current(){
      if(base.getItem(space+'settings')!==initial||base.getItem(sealKey)!==(opened?JSON.stringify(opened):null))
        throw Error('This attempt changed. Reload this page.');
    }
    function getItem(k){
      if(pending.has(k))return pending.get(k);
      // A late browser permission change must not take away the rescue copy.
      // flush() always reads the real store before permitting the reveal.
      let value;
      try{value=base.getItem(key(k));}
      catch(error){if(seen.has(k))return seen.get(k);throw error;}
      if(!seen.has(k))seen.set(k,value);
      return value;
    }
    function setItem(k,value){
      const path=key(k);
      pending.set(k,String(value));
      if(!seen.has(k))seen.set(k,base.getItem(path));
      current();
      const last=base.getItem(path);
      if(last!==seen.get(k)&&last!==String(value))throw Error('This page is out of date.');
      write(path,String(value));
      seen.set(k,String(value));pending.delete(k);
    }
    function removeItem(k){
      current();
      if(seen.has(k)&&seen.get(k)!==base.getItem(key(k)))throw Error('Another tab changed this page.');
      base.removeItem(key(k));pending.delete(k);seen.set(k,null);
    }
    function flush(){
      current();
      for(const [k,v] of pending)setItem(k,v);
      for(const [k,v] of seen)if(base.getItem(key(k))!==v)throw Error('Another tab changed this page.');
    }
    // A cross-tab lock covers the final fresh validation, write and read-back.
    // No unsafe fallback if the browser lacks a lock manager.
    async function seal(lockManager,build){
      if(!lockManager?.request)throw Error('Use HTTPS or localhost in a recent browser.');
      return lockManager.request(sealKey,()=>{
        if(base.getItem(sealKey)!==null)throw Error('An original already exists. Reload to read it.');
        flush();
        const snapshot=build();
        if(!config.valid(snapshot,settings))throw Error('Check the required activities.');
        flush();
        write(sealKey,JSON.stringify(snapshot));
        const result=original();
        if(!result||JSON.stringify(result)!==JSON.stringify(snapshot))throw Error('Cannot read original');
        return result;
      });
    }
    const storage={getItem,setItem,removeItem};
    const school={settings,original:opened,storage,seal,get dirty(){return pending.size>0;},
      changed:()=>base.getItem(sealKey)!==(opened?JSON.stringify(opened):null)};
    storage.school=school;
    return school;
  }
  return {list,open,create};
}
