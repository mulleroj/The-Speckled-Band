import { readAssignment, studentCode } from '../engine/assignment.js';
import { classroomBook } from '../engine/classroom.js';
import { tasks, config } from '../content/classroom-case.js';
import { add, error, link, warning } from './classroom-ui.js';

export function studentForm(body,store,item,resume=false){
  const required=item?.required??tasks.map(t=>t.n);
  if(item){
    add(body,'h3',item.title);
    add(body,'p','Assignment ID · '+item.id,'school-id');
    add(body,'p','Your teacher has set these activities. You cannot change them here.');
  }else{
    add(body,'h3','Independent practice');
    add(body,'p','All five activities are required. For a teacher assignment, open the link your teacher sent you.');
  }
  const form=add(body,'form');
  const field=add(form,'label','Student code · no name needed');
  const code=add(field,'input');
  code.placeholder=item?'Enter your code':'Leave blank for a new code';
  code.required=!!item;code.maxLength=40;code.autocomplete='off';
  const list=add(form,'ul','','school-prescribed');
  for(const t of tasks.filter(t=>required.includes(t.n))){
    const li=add(list,'li');
    add(li,'strong',t.n+' · '+t.title);
    add(li,'span',t.goal,'school-hint');
  }
  if(!item){
    const label=add(form,'label','','school-display');
    const toggle=add(label,'input');toggle.type='checkbox';toggle.checked=true;
    add(label,'span','Show activity descriptions');
    toggle.onchange=()=>list.classList.toggle('school-compact',!toggle.checked);
    list.before(label);
  }
  if(resume)add(form,'p','Use the same code in this browser to continue your latest attempt.','school-hint');
  const problem=error(form);
  const start=add(form,'button',item?'Start assignment':'Start a new school attempt','action');
  start.type='submit';
  form.onsubmit=e=>{
    e.preventDefault();
    if(start.disabled)return;
    let value=code.value;
    if(item){
      try{value=studentCode(value);}
      catch(err){problem.textContent=err.message;code.focus();return;}
    }
    start.disabled=true;
    try{
      const prior=resume&&store.list().find(row=>row.assignment?.id===item.id&&row.code===value);
      const meta=prior||store.create(value,required,item);
      location.assign('?attempt='+meta.id+(prior?'':'&chapter=ch01'));
      // BFCache retains this exact form, including its in-flight submit lock.
      // A fresh history load builds a new form with an enabled button.
      window.addEventListener('pageshow',function restore(event){
        if(!event.persisted)return;
        window.removeEventListener('pageshow',restore);
        start.disabled=false;
      });
    }catch{
      start.disabled=false;
      problem.textContent='Could not start. Check browser storage, then try again. Your reading progress has not changed.';
    }
  };
}

export function landing(base,main){
  add(main,'div','The Baker Street Cases   /   01','school-series');
  add(main,'h1','The Speckled Band');
  let item;
  try{item=readAssignment(new URL(location.href));}
  catch{
    add(main,'h2','Invalid assignment link');
    add(main,'p','This link is incomplete or damaged. Ask your teacher for a fresh link. Your saved work has not changed.','school-error');
    link(main,'Return to Reading Mode','./');
    return;
  }
  add(main,'h2','Teacher assignment');
  studentForm(main,classroomBook(base,config),item,true);
  add(main,'p',warning,'school-hint');
}
