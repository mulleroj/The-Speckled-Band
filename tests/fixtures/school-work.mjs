import { sampleCase } from '../../tools/preview-case-journal.mjs';
import { chapterKey } from '../../src/engine/case-journal.js';
import { activities } from '../../src/content/case-reading.js';
import { finalKey } from '../../src/engine/ch05.js';

export function work(){
  const seed=sampleCase(5);
  for(let n=1;n<5;n++){
   const a=activities[n];const page={kept:a.lines.filter(l=>l.label).map(l=>l.id),answers:Object.fromEntries(a.lines.map(l=>[l.id,l.label])),notes:{idea:'My idea',question:'My question?'}};
   seed[chapterKey(n)]={chapter:n,version:1,archive:[],page};
  }
  seed[chapterKey(5)]={chapter:5,version:1,archive:[],page:{report:{who:'I feel unsure.',question:'What is it?',support:'We have two different facts.'},attached:['mud','ticket'],links:{mud:'supports my idea'}}};
  seed[finalKey(false)].answers=[0,1,2];
  return seed;
}
