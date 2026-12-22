// The link itself identifies the attempt, so another tab can stay in Reading Mode.
let active,bar;
export function mountMode(header){
  if(bar)header.after(bar);
}
export function chapterUrl(id){
  return '?chapter='+id+(active?'&attempt='+active.settings.id:'');
}
export function schoolStorage(){return active?.storage;}

export async function chooseStorage(base,query){
  bar=document.createElement('div');
  bar.className='school-bar';
  const button=document.createElement('button');
  button.type='button';
  button.className='mini-btn';
  button.id='classroomBtn';
  button.setAttribute('aria-haspopup','dialog');
  const label=document.createElement('span');
  label.textContent=query.has('attempt')?'Classroom Mode · My work':'Reading Mode';
  bar.append(label,button);
  const load=()=>import('./classroom.js');
  const style=document.createElement('link');
  style.rel='stylesheet';style.href='/src/view/classroom.css';document.head.append(style);
  if(query.has('assignment')){
    const main=document.createElement('main');
    main.className='school-landing school-body';
    document.body.replaceChildren(main);
    try{
      const {landing}=await import('./student-assignment.js');
      landing(base,main);
    }catch{
      main.textContent='Could not open this assignment. Reload the page or ask your teacher for help.';
    }
    return null;
  }
  if(!query.has('attempt')){
    button.textContent='Classroom Mode';
    button.title='Start or continue a school case';
    button.onclick=async()=>{
      try{(await load()).setup(base,button);}
      catch{button.textContent='Classroom unavailable · Retry';}
    };
    return base;
  }
  try{
    const ui=await load();
    active=ui.start(base,query.get('attempt'),button);
    return active.storage;
  }catch{
    const main=document.createElement('main');
    main.className='school-unavailable';
    const title=document.createElement('h1');
    title.textContent='Classroom Mode';
    const back=document.createElement('a');
    back.href='./';back.textContent='Return to Reading Mode';
    main.append(title,'This attempt could not be read. Check your browser profile and storage, then reload. ',back);
    document.body.replaceChildren(main);
    return null;
  }
}
