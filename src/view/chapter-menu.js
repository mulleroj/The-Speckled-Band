import { chapterUrl, schoolStorage, mountMode } from './classroom-entry.js';
import { caseManifest } from '../content/case.js';
import { journey } from '../engine/journey.js';
import { stopSceneAudio } from '../audio/audio-player.js';

// Chapters III–V replace the story, but reuse the original book controls.
const header=globalThis.document?.getElementById('bookHeader');
const dialog=globalThis.document?.getElementById('chapterDialog');

export function chapterMenu(current, stopExtra=()=>{}) {
  stopSceneAudio();
  stopExtra();
  let storage;
  try { storage=schoolStorage()??window.localStorage; } catch {}
  const {available}=journey(storage);
  if(!dialog.isConnected){
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
  }
  const list=dialog.querySelector('ol');
  list.replaceChildren();
  for(const chapter of caseManifest.chapters){
    const row=document.createElement('li');
    const control=document.createElement('button');
    control.type='button';
    control.className='choice';
    control.disabled=!available.has(chapter.id);
    const label='Chapter '+chapter.order+' · '+chapter.title;
    control.textContent=control.disabled ? label+' · Finish the previous chapter first' : label;
    if(chapter.id===current){
      control.setAttribute('aria-current','page');
      control.textContent+=' · Continue my case';
    }
    control.onclick=()=>{
      dialog.close();
      if(chapter.id!==current)location.search=chapterUrl(chapter.id);
    };
    row.append(control);
    list.append(row);
  }
  dialog.querySelector('#closeChapterDialog').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
  dialog.showModal();
  list.querySelector('[aria-current]')?.focus();
}

export function chapterHeader(current, {rehearsal=false, stopExtra}={}) {
  const attempt=schoolStorage()?.school.settings.id;
  header.querySelector('.brand').href=attempt?'?cover='+attempt:'./';
  const chapters=header.querySelector('#chapterBtn');
  if (rehearsal) chapters.remove();
  else chapters.onclick=()=>chapterMenu(current,stopExtra);
  const restart=header.querySelector('#restartBtn');
  const label='Restart Chapter '+['I','II','III','IV','V'][Number(current.slice(2))-1];
  if(schoolStorage())restart.textContent='New attempt';
  restart.title=schoolStorage()?'New attempt':label;
  restart.setAttribute('aria-label',restart.title);
  if (!header.isConnected) document.querySelector('.shell').prepend(header);
  if(!rehearsal)mountMode(header);
  return {
    actions:header.querySelector('.header-actions'),
    teacher:header.querySelector('#teacherToggle'),
    badge:header.querySelector('#badge'),
    restart
  };
}
