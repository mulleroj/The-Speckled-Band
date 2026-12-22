import { chapterOne } from '../content/ch01.js';

export const choiceKey = id => 'm19-review-' + id;
export const previewPath = line => line.paths[line.choice || line.recommended];
const folder = '/artifacts/m19-ch01-voices/';

export function storyBlocks(key, approach) {
  const blocks = [...chapterOne.copy[key]];
  if (key === 'observations') {
    for (const [branch,text] of Object.entries(chapterOne.observationReplies)) {
      blocks.push({type:'p',text,branch});
    }
  }
  return blocks.map((block,i)=>({
    ...block, speaker:block.speaker || 'Narrator', id:'ch01.'+key+'.story.0'+(i+1)
  })).filter(block=>!block.branch || approach==='both' || block.branch===(approach==='questions'?'questions':'ready'));
}

function readChoice(storage,id) {
  try {
    const value = storage?.getItem(choiceKey(id));
    return ['A','B','X'].includes(value) ? value : '';
  } catch { return ''; }
}

export async function storyIndex() {
  try {
    const response = await fetch('/assets/audio/case01/ch01/audio-runtime-manifest.json');
    if (!response.ok) return null;
    const {items} = await response.json();
    const byId = new Map();
    const local = ['127.0.0.1','localhost','[::1]'].includes(location.hostname);
    let storage;
    if(local)try { storage=window.localStorage; } catch {}
    for(const item of items) {
      const id=item.audioMomentId;
      const choice=readChoice(storage,id);
      if(choice==='X')continue;
      const audioPath = choice && choice!==item.variant ? folder+id+'__'+choice+'.mp3' : item.audioPath;
      byId.set(id,{...item,audioPath});
    }
    return {byId};
  } catch { return null; }
}

export async function loadReview(storage) {
  const {caseManifest}=await import('../content/case.js');
  const response=await fetch(folder+'manifest.json');
  if(!response.ok)throw Error('Missing audio');
  const takes=new Map((await response.json()).map(t=>[t.id+t.variant,t]));
  const titles=['An Early Visitor','Watson’s Bedroom','A Woman in Black','What Can You Conclude?','A Terrible Family Secret','The Words She Cannot Forget'];
  let number=0;
  return Object.keys(chapterOne.copy).map((key,i)=>{
    const lines=storyBlocks(key,'both').map(block=>{
      const paths={};
      for(const variant of ['A','B']){
        const take=takes.get(block.id+variant);
        if(take?.sourceText!==block.text || '/'+take.file!==folder+block.id+'__'+variant+'.mp3')throw Error(block.id);
        paths[variant]='/'+take.file;
      }
      return {...block,number:++number,paths,choice:readChoice(storage,block.id),recommended:'A'};
    });
    const art={src:'/'+caseManifest.media['art.case01.ch01.entry'].source};
    return {title:titles[i],art,lines};
  });
}
