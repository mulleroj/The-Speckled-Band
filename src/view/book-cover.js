import { binding, divider, glass, logo } from './binding-art.js';
import { readingInfo, resetReading, beginReading } from '../engine/book-cover.js';
import { mountMode } from './classroom-entry.js';

const markup=`
<header class="binding-bar">
  <div class="binding-brand">${logo}<div>The Speckled Band<small>A Sherlock Holmes mystery</small></div></div>
  <nav aria-label="Book tools">
    <button id="teacherToggle" aria-pressed="false">Teacher Mode<span aria-hidden="true"></span></button>
  </nav>
</header>
<main class="binding-boards">
  <section class="binding-front" aria-labelledby="bookTitle">
    ${binding}
    <p class="binding-series">The Baker Street Cases · No. 01</p>
    ${glass}
    <h1 id="bookTitle"><span>The</span> Speckled <em>Band</em></h1>
    <p class="binding-motto">Every detail matters.</p>
    ${divider}
    <p class="binding-hook"><span>A strange whistle.</span> <span>A locked room.</span> <span>A deadly secret.</span></p>
    <p class="binding-intro">Step into Victorian London as Dr Watson. Join Sherlock Holmes, examine the evidence and uncover the truth before it is too late.</p>
    <div class="binding-actions">
      <button id="openBook">Open the book <span aria-hidden="true">→</span></button>
      <button id="newCase" hidden>Start a new case</button>
    </div>
    <p class="binding-credit">Based on the original story by Sir Arthur Conan Doyle</p>
    <p class="binding-message" role="status"></p>
  </section>
  <section class="binding-back" aria-labelledby="backTitle">
    ${binding}
    <h2 id="backTitle">London, April 1883.</h2>
    <p>An unexpected visitor arrives at 221B Baker Street early one morning. Her name is Helen Stoner, and she is afraid for her life.</p>
    <p>Two years ago, her twin sister died under mysterious circumstances. Now Helen has begun to hear the same strange whistle that her sister heard before her death.</p>
    <p>A locked room. A terrible cry. And three mysterious words.</p>
    <blockquote>“The speckled band!”</blockquote>
    <p>As Dr Watson, you will follow Sherlock Holmes, collect evidence, question witnesses and form your own deductions.</p>
    <p>Can you solve the mystery before Holmes reveals the truth?</p>
    ${divider}
    <p class="binding-topics">Interactive English reading · B1 · Listening · Critical thinking · Detective work</p>
  </section>
</main>
<dialog class="binding-confirm" aria-labelledby="resetTitle" aria-describedby="resetNote">
  <h2 id="resetTitle">Start a new case?</h2>
  <p id="resetNote">This will clear your Reading Mode progress, notes and evidence for all five chapters on this device. Your school attempts will stay safe.</p>
  <form method="dialog">
    <button value="cancel" autofocus>Cancel</button>
    <button value="reset">Start a new case</button>
  </form>
</dialog>`;

export function showCover(storage,returnId){
  document.body.className='book-cover';
  document.body.innerHTML=markup;
  const find=s=>document.querySelector(s);
  const bar=find('.binding-bar');
  mountMode(bar);
  bar.querySelector('nav').append(find('#classroomBtn'));
  find('.school-bar').remove();
  const teacher=find('#teacherToggle'),open=find('#openBook'),reset=find('#newCase');
  const dialog=find('.binding-confirm'),note=find('.binding-message');
  const front=find('.binding-front');
  const attempt=/^[a-f0-9]{32}$/.test(returnId)?returnId:null;
  let opening=false;
  function refresh(){
    opening=false;
    front.classList.remove('opening');
    const {hasSave,teacher:on}=readingInfo(storage);
    teacher.setAttribute('aria-pressed',String(on));
    open.firstChild.nodeValue=attempt||hasSave?'Continue the investigation ':'Open the book ';
    reset.hidden=!hasSave||!!attempt;
    if(attempt)note.textContent='Classroom Mode · Continue your school attempt';
  }
  function enter(url){
    if(opening)return;
    opening=true;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){location.assign(url);return;}
    front.classList.add('opening');
    setTimeout(()=>location.assign(url),510);
  }
  function startReading(){
    if(attempt){enter('?attempt='+attempt);return;}
    const info=readingInfo(storage);
    const on=teacher.getAttribute('aria-pressed')==='true';
    if(!info.hasSave||on!==info.teacher){
      try{beginReading(storage,on);}
      catch{/* Reading must remain available when storage is blocked. */}
    }
    enter('?chapter='+info.resume);
  }
  open.onclick=startReading;
  reset.onclick=()=>{dialog.returnValue='';dialog.showModal();};
  dialog.onclose=()=>{
    if(dialog.returnValue!=='reset')return;
    try{
      resetReading(storage);
      startReading();
    }
    catch{note.textContent='Could not start a new case. Check your browser storage and try again.';}
  };
  teacher.onclick=()=>{
    const on=teacher.getAttribute('aria-pressed')!=='true';
    teacher.setAttribute('aria-pressed',String(on));
    // Creating an assignment alone must never start or modify a personal case.
  };
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh();});
  window.addEventListener('storage',event=>{
    if(!opening&&!event.key?.startsWith('baker-street.school.'))refresh();
  });
  refresh();
}
