export function add(node,tag,text='',css=''){
  const child=document.createElement(tag);
  child.textContent=text;
  child.className=css;
  node.append(child);
  return child;
}
export function action(node,text,run,css='mini-btn'){
  const btn=add(node,'button',text,css);
  btn.type='button';btn.onclick=run;
  return btn;
}
export function link(node,text,url){
  const a=add(node,'a',text,'mini-btn');a.href=url;
}
export function error(node){
  const note=add(node,'p','','school-error');
  note.setAttribute('role','alert');
  return note;
}
export const warning='On a shared device, other people using this browser profile can see your work. Use separate profiles. Save a PDF before you leave.';
