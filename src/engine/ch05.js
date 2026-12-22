import { timeline, prompts } from '../content/ch05.js';

export const finalKey = rehearsal=>'baker-street.case01.ch05.v1.'+(rehearsal?'rehearsal':'linked');
export const inOrder = order=>order.length===timeline.length && order.every((n,i)=>n===i);
export function accountReady(state){
  return prompts.every(([,options],i)=>Number.isInteger(state.answers[i]) && !!options[state.answers[i]]);
}
export function restoreFinal(raw,teacher=false){
  if(raw?.version!==1)raw={};
  const order=Array.isArray(raw.order) && raw.order.length<=timeline.length &&
    new Set(raw.order).size===raw.order.length && raw.order.every(i=>Number.isInteger(i) && !!timeline[i]) ? [...raw.order] : [];
  const ready=inOrder(order) || raw.skipped===true;
  const answers=prompts.map(([,options],i)=>{
    const value=raw.answers?.[i];
    return ready && Number.isInteger(value) && options[value] ? value : null;
  });
  const submitted=raw.submitted===true && ready && accountReady({answers});
  const max=submitted?4:ready?1:0;
  const index=Number.isInteger(raw.index) && raw.index>=0 && raw.index<=max?raw.index:0;
  const language=[0,1,2].map(i=>[0,1,2].includes(raw.language?.[i]) ? raw.language[i] : null);
  return {version:1,index,order,skipped:raw.skipped===true,answers,submitted,language,
    teacher:typeof raw.teacher==='boolean'?raw.teacher:teacher};
}
