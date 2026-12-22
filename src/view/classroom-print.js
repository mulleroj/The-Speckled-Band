// A positive list of student-facing fields. Never copy story HTML or teacher notes.
function line(parent,tag,text,css=''){
  const el=document.createElement(tag);
  el.textContent=text;
  el.className=css;
  parent.append(el);
  return el;
}
function pair(parent,{label,value}){
  if(!value)return;
  const item=line(parent,'div','','school-answer');
  line(item,'strong',label);
  line(item,'p',value);
}
export function deduction(parent,data,locked){
  line(parent,'h3',locked?'My original deduction':'My investigation report · Draft','school-deduction');
  for(const field of [...data.choices,...data.report])pair(parent,field);
  line(parent,'h3','My evidence');
  if(!data.clues.length)line(parent,'p','No evidence attached.');
  for(const clue of data.clues){
    const row=line(parent,'article','','school-citation');
    line(row,'strong',clue.source);
    line(row,'blockquote',clue.text);
    if(clue.relation)line(row,'p','This detail '+clue.relation+'.');
  }
}

export function printReport(data,reflection,locked){
  const doc=document.createElement('article');
  doc.className='school-sheet';
  line(doc,'small','The Baker Street Cases   /   Classroom Mode');
  line(doc,'h2',data.title);
  line(doc,'p',locked?'My investigation report · Original saved':'Draft · The door is still closed','school-stamp');
  line(doc,'p','Student code · '+data.settings.code+'    /    Attempt · '+data.settings.id);
  const {assignment,required}=data.settings;
  line(doc,'strong',assignment?'Teacher assignment · '+assignment.title:'Independent practice · No teacher assignment');
  if(assignment)line(doc,'div','Assignment ID · '+assignment.id);
  const done=data.rows.filter(row=>row.assigned&&row.status==='Complete').map(row=>row.n);
  line(doc,'div','Required activities · '+required.join(', ')+'    /    Complete · '+(done.join(', ')||'None yet'));
  line(doc,'h3','My activities');
  for(const row of data.rows){
    const section=line(doc,'section','');
    line(section,'h4',row.n+' · '+row.title+' — '+row.status);
    if(row.n===5)line(section,'p','See the investigation report on the next page.');
    for(const entry of row.details)pair(section,entry);
  }
  deduction(doc,data,locked);
  line(doc,'h3','My reflection');
  line(doc,'p',locked?(reflection||'Not written yet.'):'Available after I open the door.');
  const rubric=line(doc,'section','','school-rubric');
  line(rubric,'h3','Teacher review    /    ____ out of 4');
  line(rubric,'p','One point for each item. A different idea can earn all four points.');
  for(const item of ['Named a source','Explained a link','Considered another idea or evidence against the idea','Said what the evidence cannot prove']){
    line(rubric,'div',item);
  }
  return doc;
}

export function installPrint(build){
  let copy,title;
  const clear=()=>{
    if(copy){copy.remove();copy=null;document.title=title;}
  };
  window.addEventListener('beforeprint',()=>{
    clear();
    try{
      copy=build();
    }catch{
      copy=document.createElement('p');
      copy.textContent='Report unavailable. Check your saved work before printing.';
    }
    copy.classList.add('school-print');
    document.body.append(copy);
    title=document.title;
    document.title=copy.querySelector('h2')?.textContent+' - '+(copy.querySelector('.school-stamp')?.textContent||'Draft').split(' · ')[0];
  });
  window.addEventListener('afterprint',clear);
}
