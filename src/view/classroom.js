import { classroomBook } from '../engine/classroom.js';
import { config, tasks, context, inspect, complete, writing, labels, nightOrder, sorted } from '../content/classroom-case.js';
import { showJournal, readPage } from './case-journal.js';
import { chapterUrl } from './classroom-entry.js';
import { stopSceneAudio } from '../audio/audio-player.js';
import { deduction, installPrint, printReport } from './classroom-print.js';

function add(node,tag,text='',css=''){
  const child=document.createElement(tag);
  child.textContent=text;
  child.className=css;
  node.append(child);
  return child;
}
function action(node,text,run,css='mini-btn'){
  const btn=add(node,'button',text,css);
  btn.type='button';btn.onclick=run;
  return btn;
}
function link(node,text,url){
  const a=add(node,'a',text,'mini-btn');a.href=url;
}
function modal(title,trigger){
  stopSceneAudio();
  const dialog=add(document.body,'dialog','','school-window');
  const top=add(dialog,'div','','school-top');
  add(top,'h2',title);
  action(top,'Close',()=>dialog.close());
  dialog.setAttribute('aria-label',title);
  const body=add(dialog,'div','','school-body');
  dialog.onclose=()=>{dialog.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true});};
  dialog.showModal();
  return {body,dialog};
}
function error(node){
  const note=add(node,'p','','school-error');
  note.setAttribute('role','alert');
  return note;
}
const warning='On a shared device, other people using this browser profile can see your work. Use separate profiles. Save a PDF before you leave.';
export function setup(base,trigger,previous){
  const store=classroomBook(base,config);
  const {body}=modal(previous?'New attempt':'Classroom Mode',trigger);
  if(previous){
    add(body,'p','Start again with a new ID. Your old work stays in this browser.');
    action(body,'Export this attempt first',e=>previous.preview(e.currentTarget));
  }else{
    add(body,'p','Reading Mode is on. Read at your own pace or start a separate school case.');
  }
  add(body,'p',warning,'school-hint');
  const alert=error(body);
  try{
    const list=store.list();
    if(list.length&&!previous){
      add(body,'h3','Continue a school case');
      for(const row of list)link(body,row.code+' · '+row.id.slice(0,8)+' · '+new Date(row.started).toLocaleDateString('en-GB'),'?attempt='+row.id);
    }
  }catch{alert.textContent='Local storage is unavailable. Allow storage and try again.';}
  add(body,'h3','Teacher setup');
  const field=add(body,'label','Student code · no name needed');
  const code=add(field,'input');code.placeholder='Leave blank for a new code';code.maxLength=40;
  code.autocomplete='off';
  add(body,'p','Choose the required activities before you start. The final report is always required.');
  const checks=tasks.map(t=>{
    const row=add(body,'label','','school-check');
    const check=add(row,'input');check.type='checkbox';check.checked=previous?previous.settings.required.includes(t.n):true;
    check.disabled=t.n===config.final;
    const desc=add(row,'span');
    add(desc,'strong',t.n+' · '+t.title);
    add(desc,'span',t.goal);
    return check;
  });
  const result=error(body);
  const start=action(body,'Start a new school attempt',()=>{
    start.disabled=true;
    try{
      const meta=store.create(code.value,tasks.filter((t,i)=>checks[i].checked).map(t=>t.n));
      location.assign('?attempt='+meta.id+'&chapter=ch01');
    }catch{
      start.disabled=false;
      result.textContent='Could not start. Check browser storage, then try again. Your reading progress has not changed.';
    }
  },'action');
}

function replayOrder(parent,page,save){
  const box=add(parent,'section','','school-order');
  page.classOrder??=[];
  function render(){
    box.replaceChildren();
    add(box,'h3','Put the night events in order');
    const list=add(box,'ol');
    for(const i of page.classOrder)add(list,'li',nightOrder[i]);
    if(sorted(page.classOrder))add(box,'p','Complete · You put the events in order.');
    else{
      for(const i of [2,0,1]){
        action(box,nightOrder[i],()=>{
          page.classOrder.push(i);save();render();
        },'').disabled=page.classOrder.includes(i);
      }
      if(page.classOrder.length===3)add(box,'p','Check the first light and the sound. Try again.');
    }
    if(page.classOrder.length)action(box,'Try again',()=>{page.classOrder=[];save();render();},'');
  }
  render();
}

export function start(base,id,trigger){
  const school=classroomBook(base,config).open(id);
  const {storage,settings,original}=school;
  const changed='This attempt changed in another tab. Reload to see the saved work.';
  const build=()=>original||inspect(school);
  const sheet=()=>printReport(build(),original?storage.getItem('reflection')||'':'',!!original);
  installPrint(sheet);
  trigger.textContent='Classroom · '+settings.code;
  trigger.classList.add('school-active');
  trigger.setAttribute('aria-label','Classroom Mode · '+settings.code);
  trigger.onclick=()=>overview(trigger);
  document.getElementById('restartBtn').addEventListener('click',e=>{
    e.stopImmediatePropagation();
    setup(base,e.currentTarget,school);
  },true);
  window.addEventListener('beforeunload',event=>{
    if(school.dirty){event.preventDefault();event.returnValue=true;}
  });
  const check=()=>{
    try{
      if(!school.changed())return;
      trigger.textContent='Classroom · Reload';
      trigger.onclick=()=>location.reload();
      if(!document.querySelector('.school-stale')){
        const box=add(document.body,'div',changed,'school-stale');
        box.setAttribute('role','alert');
        action(box,'Reload',()=>location.reload());
      }
    }catch{/* A blocked browser will also refuse the final read-back. */}
  };
  window.addEventListener('storage',check);
  window.addEventListener('pageshow',check);

  function preview(source){
    const {body}=modal(original?'My investigation report':'Draft preview',source);
    try{
      const page=sheet();
      if(school.dirty)add(body,'p','Some changes are only in this tab. Save a PDF now.','school-error');
      add(body,'p','Choose Save as PDF. Use A4 and turn off browser headers and footers. Upload the PDF to Teams yourself.');
      action(body,'Print / Save as PDF',()=>window.print(),'action');
      body.append(page);
    }catch{add(body,'p','The report could not be read. Check your browser storage.');}
  }

  function reflection(parent){
    add(parent,'h3','My reflection');
    const label=add(parent,'label','Which detail changed your mind, or confirmed your idea? Why?');
    const input=add(label,'textarea');input.rows=4;
    input.value=storage.getItem('reflection')||'';
    const note=add(parent,'p');note.setAttribute('role','status');
    function update(){
      try{
        storage.setItem('reflection',input.value);
        retry.hidden=true;note.textContent='Reflection saved in this browser.';
      }catch{retry.hidden=false;note.textContent='Not saved. Copy your words or save a PDF before leaving.';}
    }
    const retry=action(parent,'Try saving again',update);retry.hidden=true;
    input.oninput=update;
  }

  function openTask(n,source,after){
    const ctx=context(storage);
    const current=n===5?ctx.current:n===4?ctx.watch:ctx.histories['ch0'+n];
    const book=readPage(storage,n);
    showJournal({...ctx,n,current},book,n===5?'Report':'Investigate',source,after);
  }

  function overview(source){
    const {body,dialog}=modal('Classroom Mode',source);
    dialog.addEventListener('close',()=>school.refresh?.());
    function draw(focus){
      body.replaceChildren();
      add(body,'p',settings.code+' · Attempt '+id,'school-id');
      add(body,'p',warning,'school-hint');
      const alert=error(body);
      let data;
      try{data=build();}catch(e){alert.textContent=e.message;action(body,'Reload',()=>location.reload());return;}
      if(school.dirty)alert.textContent='Work is not saved. Keep this tab open and export your draft.';
      if(original){
        deduction(body,original,true);
        const explanation=add(body,'details');
        add(explanation,'summary','Holmes’s explanation');
        add(explanation,'p','Read the explanation on the next story page.');
        explanation.ontoggle=async()=>{
          if(!explanation.open||explanation.dataset.loaded)return;
          try{
            const {lastScenes}=await import('../content/ch05-ending.js');
            explanation.querySelector('p')?.remove();
            for(const line of lastScenes[1].blocks)add(explanation,'p',line.speaker+' · '+line.text);
            explanation.dataset.loaded='1';
          }catch{explanation.querySelector('p').textContent='Could not load. Close and try again.';}
        };
        reflection(body);
      }
      add(body,'h3',original?'Activities at the door':'My required work');
      for(const row of data.rows){
        const card=add(body,'section','','school-task');
        add(card,'small',row.status);
        add(card,'h4',row.n+' · '+row.title);
        add(card,'p',row.goal);
        if(!original&&row.assigned){
          for(const need of row.missing)add(card,'p',need,'school-missing');
          if(row.reached){
            const go=action(card,'Open task '+row.n,()=>openTask(row.n,go,()=>draw(row.n)));
            if(focus===row.n)go.focus();
            if(row.n<5&&row.status==='Incomplete')action(card,'Skip for now',()=>{
              try{storage.setItem('skip.'+row.n,'yes');draw(row.n);}catch{alert.textContent='Not saved.';}
            });
          }else if(context(storage).available.has('ch0'+row.n))link(card,'Read chapter '+row.n,chapterUrl('ch0'+row.n));
        }
      }
      action(body,original?'Preview my PDF':'Export draft',e=>preview(e.currentTarget),'action');
      action(body,'Return to story',()=>dialog.close());
      link(body,'Reading Mode','./');
    }
    draw();
  }

  function finalTask(task,nav,save){
    add(task,'p','Check your choices and your report. When you open the door, your original work cannot change. You can write a reflection later.');
    const summary=add(task,'div','','school-gate');
    const note=error(task);
    const recovery=action(task,'Export draft',e=>preview(e.currentTarget));
    let busy=false;
    function refresh(){
      note.textContent='';
      summary.replaceChildren();
      try{
        const data=build();
        for(const row of data.rows.filter(r=>r.missing.length)){
          const item=add(summary,'section','','school-task');
          add(item,'h4',row.n+' · '+row.title);
          for(const text of row.missing)add(item,'p',text);
          if(row.reached){
            const go=action(item,'Open task '+row.n,()=>openTask(row.n,go,refresh));
          }else link(item,'Read chapter '+row.n,chapterUrl('ch0'+row.n));
        }
        if(complete(data))add(summary,'p','All required work is ready. Check your report before you open the door.');
      }catch(e){note.textContent=e.message;}
    }
    refresh();
    task.onchange=refresh;
    const submit=action(nav,'Save my original account and open the door',async()=>{
      if(busy)return;
      note.textContent='';
      busy=true;submit.disabled=true;
      try{
        if(!save())throw Error('Could not save your choices. Check your storage or reload if another tab changed this attempt.');
        const data=build();
        if(!complete(data))throw Error('Finish the missing work above.');
        await school.seal(navigator.locks,build);
        location.reload();
      }catch(e){
        busy=false;submit.disabled=false;refresh();
        note.textContent='Door closed. We could not confirm your work. '+e.message+' Retry or export your draft.';
        recovery.focus();
      }
    },'action');
    school.refresh=refresh;
    return submit;
  }

  Object.assign(school,{overview,preview,writing,labels,reflection,finalTask,
    order(parent,page,save){
      if(context(storage).watch.answers['ch04.s05']!=='ordered')replayOrder(parent,page,save);
    },
    showOriginal(parent){deduction(parent,original,true);}
  });
  return school;
}
