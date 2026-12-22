import { createAssignment, assignmentURL, isLoopback } from '../engine/assignment.js';
import { tasks } from '../content/classroom-case.js';
import { add, action, error, link } from './classroom-ui.js';

export const teacherOn=()=>document.getElementById('teacherToggle')?.getAttribute('aria-pressed')==='true';

async function drawQR(panel,url,id){
  try{
    const {qrcode}=await import('../vendor/qrcode-generator.js');
    const code=qrcode(0,'M');
    code.addData(url,'Byte');
    code.make();
    const size=code.getModuleCount(),scale=8;
    const canvas=add(panel,'canvas');
    canvas.width=canvas.height=(size+8)*scale;
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label','QR code for assignment '+id);
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='white';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='black';
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      if(code.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
    }
    const save=add(panel,'a','Save QR code','mini-btn');
    save.download=id+'.png';
    save.href=canvas.toDataURL('image/png');
  }catch{panel.textContent='QR code unavailable. Please use the link.';}
}

function share(body,item){
  const url=assignmentURL(location.href,item);
  const names=tasks.filter(t=>item.required.includes(t.n)).map(t=>t.n+' · '+t.title);
  const message=['The Speckled Band · '+item.title,'Assignment ID · '+item.id,
    'Required activities',...names,'Open this link and enter your student code.',url].join('\n');
  body.replaceChildren();
  const heading=add(body,'h3',item.title);
  heading.tabIndex=-1;heading.focus();
  add(body,'p','Assignment ID · '+item.id,'school-id');
  add(body,'p','Required activities · '+names.join(' / '));
  if(isLoopback(url))add(body,'p','Local preview only. This localhost link and QR code work only on this computer. Create the assignment on a shared HTTPS site before sending it to students.','school-caution');
  else if(location.protocol!=='https:')add(body,'p','Use an HTTPS site so students can save their final report.','school-caution');
  const grid=add(body,'div','','school-share');
  const left=add(grid,'div');
  const box=add(add(left,'label','Link for Teams'),'textarea');
  box.readOnly=true;box.rows=4;box.value=url;
  const note=add(left,'p','','school-hint');
  note.setAttribute('role','status');
  async function copy(value,success){
    try{
      await navigator.clipboard.writeText(value);
      note.textContent=success+' Paste it in Teams.';
    }catch{
      const manual=add(add(left,'label','Select and copy this text'),'textarea');
      manual.readOnly=true;manual.value=value;manual.rows=5;
      manual.focus();manual.select();
      manual.parentElement.onfocusout=()=>manual.parentElement.remove();
      note.textContent='Automatic copy is unavailable. Use the copy command on your device.';
    }
  }
  action(left,'Copy link',()=>copy(url,'Link copied.'));
  action(left,'Copy assignment',()=>copy(message,'Assignment copied.'));
  add(left,'p','Copy assignment includes the title, ID, required activities and link. Keep a copy before closing.','school-hint');
  drawQR(add(grid,'div','','school-qr'),url,item.id);
  link(body,'Open student view',url);
  action(body,'Duplicate assignment',()=>teacherForm(body,item));
  body.closest('dialog').scrollTop=0;
}

export function teacherForm(body,source){
  body.replaceChildren();
  add(body,'h3','Create assignment');
  const form=add(body,'form');
  const title=add(add(form,'label','Assignment title'),'input');
  title.required=true;title.maxLength=80;title.placeholder='e.g. Class 8B · The first clues';
  title.value=source?.title||'';
  add(form,'p','A new ID is created each time. Use a short title with no personal details.','school-hint');
  const group=add(form,'fieldset','','school-options');
  add(group,'legend','Required activities');
  const choices=tasks.map(t=>{
    const row=add(group,'label','','school-check');
    const check=add(row,'input');check.type='checkbox';
    check.disabled=t.n===5;
    check.checked=source?source.required.includes(t.n):true;
    const text=add(row,'span');
    add(text,'strong',t.n+' · '+t.title+(check.disabled?' · Always required':''));
    add(text,'span',t.goal);
    return check;
  });
  add(form,'p','The student view keeps these choices fixed. Anyone can turn on Teacher Mode and make another link. Check the ID and required activities in each PDF against your copy.','school-hint');
  const problem=error(form);
  add(form,'button','Create assignment','action').type='submit';
  form.onsubmit=e=>{
    e.preventDefault();
    if(!teacherOn()){problem.textContent='Turn on Teacher Mode first.';return;}
    try{
      const ids=tasks.filter((t,i)=>t.n===5||choices[i].checked).map(t=>t.n);
      share(body,createAssignment(title.value,ids));
    }catch(err){problem.textContent=err.message;title.focus();}
  };
  if(source){title.focus();body.closest('dialog').scrollTop=0;}
}
