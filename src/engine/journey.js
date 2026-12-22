import { loadGame, loadChapterThreeCheckpoint } from './state.js';
import { nightKey, restoreWatch } from './ch04.js';

export const lastKey = 'baker-street.case01.last-chapter.v1';

function read(storage,key) {
  try { return storage.getItem(key); } catch { return null; }
}

export function rememberChapter(storage,id) {
  // The legacy envelope only knows how to restore I and II.
  // Leave it intact when the reader moves on to an independent chapter.
  try {
    if (id==='ch01' || id==='ch02') {
      if (read(storage,lastKey) || loadChapterThreeCheckpoint(storage)) storage.setItem(lastKey,id);
    } else storage.setItem(lastKey,id);
  } catch { /* The chapter reports unavailable storage. */ }
}

export function journey(storage, stored=loadGame(storage)) {
  const available=new Set(['ch01','ch02']);
  const third=loadChapterThreeCheckpoint(storage);
  if(stored.chapters?.ch02?.completed === true || (stored.chapterId==='ch02' && stored.completed)) available.add('ch03');
  if(available.has('ch03') && third?.completed)available.add('ch04');
  let watch;
  if(available.has('ch04')){
    try { watch=JSON.parse(read(storage,nightKey(false))); } catch {}
    if(restoreWatch(watch).index===7)available.add('ch05');
  }
  const last=read(storage,lastKey);
  let resume=stored.chapterId;
  if(available.has(last))resume=last;
  else if(!last && third && stored.chapterId==='ch02' && available.has('ch03')){
    // Before the bookmark existed, the main save stayed on II through the finale.
    resume='ch03';
    if(available.has('ch04') && watch?.version===1)resume='ch04';
    if(available.has('ch05') && read(storage,'baker-street.case01.ch05.v1.linked'))resume='ch05';
  }
  return {available,resume};
}
