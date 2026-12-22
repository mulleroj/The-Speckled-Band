// The same order array remains authoritative for buttons, keyboard and drag.
export function movableOrder(list,values,labels,move) {
  let drag=-1;
  list.replaceChildren();
  list.style.paddingInlineStart='1.5rem';
  values.forEach((value,i)=>{
    const row=document.createElement('li');
    row.style.cssText='padding:.45rem 0;border-bottom:1px solid #94774570;overflow-wrap:anywhere';
    row.append(labels[value]+' ');
    if(values.length>1){
      row.draggable=true;
      row.ondragstart=e=>{drag=i;e.dataTransfer.setData('text/plain',String(i));};
      row.ondragover=e=>{if(drag>=0)e.preventDefault();};
      row.ondrop=e=>{
        e.preventDefault();
        if(drag>=0&&drag!==i)move(drag,i);
        drag=-1;
      };
      row.ondragend=()=>{drag=-1;};
      for(const [text,step] of [['Earlier',-1],['Later',1]]){
        const index=i+step;
        if(index<0||index>=values.length)continue;
        const b=document.createElement('button');
        b.type='button'; b.className='mini-btn'; b.textContent=text;
        b.setAttribute('aria-label',text+' · '+labels[value]);
        b.onclick=()=>move(i,index);
        row.append(b);
      }
    }
    list.append(row);
  });
}

export function changeOrder(order,from,to) {
  if(![from,to].every(i=>Number.isInteger(i)&&i>=0&&i<order.length))return;
  order.splice(to,0,order.splice(from,1)[0]);
}
