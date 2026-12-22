// This book's five assignments. Only the reader's own work and public sources
// cross the boundary into a printable report. No guide or answer key is exported.
import { activities, reportFields, relationNames } from './case-reading.js';
import { nightWatch } from './ch04.js';
import { prompts } from './ch05.js';
import { collect, readPage } from '../engine/case-journal.js';
import { loadGame, saveEnvelope } from '../engine/state.js';
import { restoreWatch, nightKey } from '../engine/ch04.js';
import { finalKey, restoreFinal, accountReady } from '../engine/ch05.js';
import { journey } from '../engine/journey.js';
import { sourceTitles } from './source-titles.js';
import { evidenceRegistry } from './evidence.js';

export const tasks=[
  {n:1,title:activities[1].title,goal:'Match all three lines to a person and time. Keep all three lines.'},
  {n:2,title:activities[2].title,goal:'Keep the line with the condition and the amount. Explain what this suggests and what it cannot prove.'},
  {n:3,title:activities[3].title,goal:'Keep the words that date the memory. Compare it with what you see now. Say what you still need to check.'},
  {n:4,title:activities[4].title,goal:'Put the night events in order. Keep two lines about the match. Give a possible cause for the sound. You can read or listen.'},
  {n:5,title:'My investigation report',goal:'Choose three ideas in the story. Give your own idea or explain your doubt. Attach two different clues, mark a link, explain it and ask a question.'}
];
export const writing={
  2:'What does the money suggest, and what does it not prove?',
  3:'Compare Helen’s memory with what Watson can see now.',
  4:'What might have caused the sound? This is a guess.'
};
export const labels={...reportFields,who:'My idea, or why I am still unsure',support:'How does one attached clue support or challenge my idea?',question:'What do I still need to find out?'};
export const nightOrder=nightWatch[4].order;
export const sorted=order=>Array.isArray(order)&&order.length===nightOrder.length&&order.every((v,i)=>v===i);
const written=value=>typeof value==='string'&&/[\p{L}\p{N}]/u.test(value);
export const title='The Speckled Band';
const value=(storage,key)=>JSON.parse(storage.getItem(key)||'null');
export function context(storage){
  const game=loadGame(storage);
  const histories=saveEnvelope(game).chapters;
  const watch=restoreWatch(value(storage,nightKey(false)));
  const current=restoreFinal(value(storage,finalKey(false)));
  return {storage,histories,current,watch,n:5,available:journey(storage,game).available};
}

function sources(view,page){
  const cards=view.cards.map(c=>({id:c.id,text:c.text,source:(sourceTitles[c.source]||c.source)+' · '+c.title,
    identity:evidenceRegistry[c.id]?.dialogueId||c.id}));
  const quotes=view.clips.map(c=>({id:c.id,identity:c.id,text:c.n===1?c.block.text:c.fragment,
    source:c.origin+' · '+(c.block.speaker||'Watson'),sourceId:c.id}));
  const attached=new Set(page.attached);
  return [...cards,...quotes].filter(c=>attached.has(c.id)).map(c=>({...c,relation:page.links[c.id]||''}));
}

export function inspect(school){
  const {storage,settings}=school;
  const ctx=context(storage);
  const books=tasks.map(t=>readPage(storage,t.n));
  if(books.some(b=>b.warning))throw Error('Some notes could not be read. Reload or check browser storage.');
  const page=books[4].page;
  const view=collect(ctx,books[4]);
  const clues=sources(view,page);
  const finalReady=ctx.available.has('ch05')&&ctx.current.index>=1;
  const choices=prompts.map(([label,options],i)=>({label,value:options[ctx.current.answers[i]]||''}));
  const orderDone=ctx.watch.answers[nightWatch[4].id]==='ordered'||sorted(books[3].page.classOrder);
  const rows=tasks.map(({n,title,goal})=>{
    const assigned=settings.required.includes(n);
    const p=books[n-1].page;
    const missing=[],details=[];
    const need=(ok,text)=>{if(!ok)missing.push(text);};
    const detail=(label,value)=>{if(value)details.push({label,value});};
    let reached=n===5?finalReady:view.stages[n];
    if(n===5){
      need(finalReady&&accountReady(ctx.current),'Make the three choices in My account.');
      need(written(p.report.who),'Write your own idea or explain why you are unsure.');
      need(new Set(clues.map(c=>c.identity)).size>=2,'Attach two different clues with sources.');
      need(clues.some(c=>relationNames.includes(c.relation)),'Choose a link for at least one attached clue.');
      need(written(p.report.support),'Explain the link in your own words.');
      need(written(p.report.question),'Add an open question.');
    }else{
      const a=activities[n];
      if(n===1){
        need(a.lines.every(l=>p.kept.includes(l.id)&&p.answers[l.id]===l.label),'Match and keep all three lines.');
      }else{
        need(a.lines.filter(l=>l.label===true).every(l=>p.kept.includes(l.id)),
          ['','','Keep the condition and the amount.','Keep the words about when Helen looked.','Keep both lines at the match.'][n]);
        need(written(p.notes.idea),writing[n]);
        if(n===3)need(written(p.notes.question),'Say what still needs to be checked.');
        if(n===4){
          need(orderDone,'Put the three night events in order.');
          if(orderDone)detail('Order',nightOrder.join(' → '));
        }
      }
      if(reached){
        for(const l of a.lines)if(p.kept.includes(l.id)||p.answers[l.id])
          detail(a.origin+' · '+(p.answers[l.id]||l.block.speaker||'Watson'),n===1?l.block.text:l.fragment);
        for(const [k,label] of Object.entries({observation:'I noticed',idea:writing[n]||'My idea',reason:'My reason',question:'My question',counter:'Another idea'}))
          detail(label,p.notes[k]);
      }
    }
    if(!reached)missing.unshift('Read up to this activity first.');
    const skipped=storage.getItem('skip.'+n)==='yes'||(n===4&&!orderDone&&ctx.watch.answers[nightWatch[4].id]==='skip');
    const status=!assigned?'Not assigned':!missing.length?'Complete':skipped?'Skipped':'Incomplete';
    return {n,title,goal,reached,assigned,status,details,missing:assigned?missing:[]};
  });
  const report=Object.entries(labels).map(([k,label])=>({label,value:page.report[k]}));
  return {version:1,title,settings,rows,choices,answers:ctx.current.answers,report,clues};
}

export const complete=data=>data.rows.every(row=>!row.assigned||row.status==='Complete');
export function valid(data,settings){
  if(data?.version!==1||JSON.stringify(data.settings)!==JSON.stringify(settings)||data.title!==title||
    !Array.isArray(data.answers)||data.answers.length!==3||!accountReady(data)||
    data.rows?.length!==tasks.length||data.report?.length!==Object.keys(labels).length||
    data.choices?.length!==prompts.length||!Array.isArray(data.clues))return false;
  return tasks.every(({n,title},i)=>{
    const row=data.rows[i],assigned=settings.required.includes(n);
    return row.n===n&&row.title===title&&row.assigned===assigned&&Array.isArray(row.details)&&
      (assigned?row.status==='Complete'&&row.reached&&row.missing.length===0:row.status==='Not assigned');
  })&&prompts.every(([label,options],i)=>data.choices[i].value===options[data.answers[i]]&&data.choices[i].label===label)
    &&['who','support','question'].every(k=>data.report.some(r=>r.label===labels[k]&&written(r.value)))
    &&data.clues.every(c=>written(c.text)&&written(c.source)&&c.identity&&c.id)
    &&new Set(data.clues.map(c=>c.identity)).size>=2&&new Set(data.clues.map(c=>c.id)).size>=2
    &&data.clues.some(c=>relationNames.includes(c.relation));
}
export const config={id:'speckled-band',tasks,final:5,valid};
