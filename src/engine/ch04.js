import { nightWatch } from '../content/ch04.js';

// Keep the rehearsal and the linked playthrough separate from one another and v3.
export const nightKey = rehearsal => 'baker-street.case01.ch04.v1.' + (rehearsal ? 'rehearsal' : 'linked');

export function newWatch(teacher = false) {
  return { version:1, index:0, teacher, answers:{}, order:[] };
}
export function ordered(scene, order) {
  return order.length === scene.order.length && order.every((n,i)=>n===i);
}
export function validAnswer(scene, value) {
  if(value === 'skip')return !!scene.question;
  if(scene.order)return value === 'ordered';
  if(!scene.question)return value === 'read';
  return Number.isInteger(value) && value >= 0 &&
    (scene.ideas ? value < scene.ideas.length : scene.choices[value]?.[2] === true);
}
export function restoreWatch(raw, teacher = false) {
  if(raw?.version !== 1 || !Number.isInteger(raw.index) || raw.index < 0 ||
    raw.index > nightWatch.length)return newWatch(teacher);
  const state = newWatch(typeof raw.teacher === 'boolean' ? raw.teacher : teacher);
  for(const [i,scene] of nightWatch.entries()){
    if(!validAnswer(scene,raw.answers?.[scene.id]))break;
    state.answers[scene.id] = raw.answers[scene.id];
    state.index = Math.min(raw.index,i+1);
  }
  const scene = nightWatch[state.index];
  const order = raw.order;
  if(scene?.order && !(scene.id in state.answers) && Array.isArray(order) &&
    order.length <= scene.order.length && new Set(order).size === order.length &&
    order.every(n=>Number.isInteger(n) && n>=0 && n<scene.order.length)){
    state.order = [...order];
  }
  return state;
}
export function watchNotes(state) {
  return nightWatch.slice(0,state.index+1).flatMap(scene=>{
    const value = state.answers[scene.id];
    if(value === 'skip' || !validAnswer(scene,value))return [];
    return [{ sceneId:scene.id, title:scene.title, text:scene.note || 'My question · '+scene.ideas[value] }];
  });
}
