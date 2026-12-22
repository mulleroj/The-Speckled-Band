import { activities, wordHelp, reportFields, signalPlan, signalSeen, classes, relationNames } from '../content/case-reading.js';
import { collect, readPage } from '../engine/case-journal.js';
import { attachAudioControl, stopSceneAudio } from '../audio/audio-player.js';
import { storyIndex } from '../audio/ch01.js';
import { createWatchPlayer } from '../audio/night-watch.js';
import { sourceTitles } from './evidence-board.js';
import { prompts } from '../content/ch05.js';
export {readPage};

function add(parent,tag,text='',css='') {
  const node=document.createElement(tag);
  node.className=css;
  node.textContent=text;
  parent.append(node);
  return node;
}
function button(parent,label,fn,css) {
  const b=add(parent,'button',label,css);
  b.type='button';
  b.onclick=fn;
  return b;
}
const cap=(p,text)=>add(p,'p',text,'ink-label');
const heading=(p,text)=>add(p,'h3',text);
const slip=p=>add(p,'article','','ink-cutting');
const roman=['','I','II','III','IV','V'];
function group(parent,title) {
  const el=add(parent,'details');
  add(el,'summary',title);
  return el;
}
function select(parent,title,choices,value,change) {
  const label=add(parent,'label',title);
  const el=add(label,'select');
  for(const name of ['',...choices])add(el,'option',name||'Choose …').value=name;
  el.value=value||'';
  const source=parent.querySelector(':scope > blockquote,:scope > p:not(.ink-label)');
  if(source){
    source.id ||= 'journal-source-'+document.querySelectorAll('.case-pages select').length;
    el.setAttribute('aria-describedby',source.id);
  }
  el.onchange=()=>change(el.value);
  return el;
}

export function showJournal(ctx,book,tab,trigger,close) {
  const {n,current,teacher}=ctx;
  const school=ctx.storage?.school;
  const {page}=book;
  const {notes}=page;
  const dialog=add(document.body,'dialog','','reading-book case-pages');
  dialog.setAttribute('aria-labelledby','folio-title');
  for(const file of ['room-reading','case-journal']){
    const href='/src/view/'+file+'.css';
    if(!document.querySelector('link[href="'+href+'"]')) {
      const css=add(document.head,'link');
      css.rel='stylesheet';css.href=href;
    }
  }
  const top=add(dialog,'div','','ink-head');
  const title=add(top,'div');
  cap(title,'The Speckled Band   /   '+roman[n]);
  add(title,'h2','My case notebook').id='folio-title';
  button(top,'Close notebook',()=>dialog.close());
  const nav=add(dialog,'nav');
  nav.setAttribute('aria-label','Notebook sections');
  const paper=add(dialog,'div','','ink-paper');
  paper.tabIndex=-1;
  const bottom=add(dialog,'div','','ink-foot');
  const status=add(bottom,'span');
  status.setAttribute('role','status');
  const retry=button(bottom,'Try saving again',save);
  function message(text) {
    if(status.textContent!==text)status.textContent=text;
    retry.hidden=!book.dirty||!!book.warning;
    bottom.classList.toggle('ink-warning',book.dirty||!!book.warning);
  }
  function save() {message(book.save()||'Saved in this browser');}
  message(book.warning||(book.dirty?'Not saved. Try again.':'Notes stay in this browser.'));
  let player,voiceIndex;
  function stop(){player?.stop();stopSceneAudio();}
  function audio(parent,block) {
    const row=add(parent,'div');
    row.dataset.contentId=block.id;
    let index;
    if(block.audio) index=Promise.resolve({byId:new Map([[block.id,{audioMomentId:block.id,text:block.text,audioPath:block.audio}]])});
    else if(block.id.startsWith('ch01.')) index=voiceIndex??=storyIndex();
    attachAudioControl(row,block.text,()=>player?.stop(),index);
  }
  function field(parent,key,label,obj=notes,beforeChange) {
    const node=add(parent,'label',label);
    const input=add(node,'textarea');
    input.rows=2;input.maxLength=400;input.value=obj[key]||'';
    input.oninput=()=>{beforeChange?.(obj[key],input.value);obj[key]=input.value;save();};
    return input;
  }
  let view;
  const activity=activities[n];
  const initial=collect(ctx,book);
  const tabs=new Map([['Index',index]]);
  if(initial.stages[n]&&activity)tabs.set('Investigate',investigate);
  if(n===3&&initial.reachedPlan||n===4&&initial.seen)tabs.set('Signal',signal);
  if(initial.stages[n]&&n<5)tabs.set('Board',board);
  if(n===5&&initial.stages[5])tabs.set('Report',report);
  if(teacher&&tabs.size>1)tabs.set('Teacher guide',guide);
  const controls=[...tabs.keys()].map(name=>button(nav,name,()=>show(name)));
  function show(name) {
    stop();
    view=view ? collect(ctx,book) : initial;
    if(!tabs.has(name))name='Index';
    controls.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===name)));
    paper.replaceChildren();
    tabs.get(name)();
    paper.scrollTop=0;paper.focus({preventScroll:true});
  }
  function context(parent,entry) {
    const details=group(parent,'Read in context');
    cap(details,entry.origin+' · '+(entry.block.speaker||'Watson'));
    const p=add(details,'p');
    const [before,after]=entry.block.text.split(entry.fragment);
    p.append(before);add(p,'mark',entry.fragment);p.append(after||'');
    let loaded=false;
    details.ontoggle=()=>{
      if(!details.open)stop();
      else if(!loaded){loaded=true;audio(details,entry.block);}
    };
  }
  function records() {
    return [...view.clips.map(item=>({...item,text:item.n===1?item.block.text:item.fragment,title:item.origin})),...view.cards];
  }
  function record(parent,item) {
    const entry=slip(parent);
    cap(entry,item.block ? item.origin+' · '+(item.block.speaker||'Watson') : roman[item.n]+' · '+item.type);
    if(!item.block)add(entry,'strong',item.title);
    add(entry,item.block?'blockquote':'p',item.text);
    if(item.block)context(entry,item);
    else add(entry,'small',sourceTitles[item.source]||item.source);
    return entry;
  }
  function index() {
    heading(paper,'The case so far');
    const list=records();
    const evidence=group(paper,'Evidence · '+list.length);
    for(const entry of list)record(evidence,entry);
    if(!list.length)add(evidence,'p','Your discoveries will appear here.');
    const pages=Object.entries(view.pages).filter(([i])=>view.stages[i]);
    function entries(title,key) {
      const section=group(paper,title);
      function row(label,value){
        if(!value?.trim())return;
        cap(section,label);add(section,'p',value);
      }
      for(const [i,p] of pages){
        row(roman[i],p.notes[key]);
        if(key==='idea'&&p.disproved)row('Why I changed my mind',p.notes.counter);
      }
      if(view.pilot)row('III · Unusual Details',view.pilot.notes[key==='observation'?'observed':key]);
      if(key==='question')for(const s of view.sounds)if(s.sceneId==='ch04.s07')row('IV · At the door',s.text);
      if(section.children.length===1&&!(key==='observation'&&view.sounds.length)
        &&!(key==='reason'&&view.explained&&notes.reflection))add(section,'p','No entries yet.');
      return section;
    }
    const observed=entries('Observations','observation');
    for(const s of view.sounds.filter(s=>s.sceneId!=='ch04.s07')){
      cap(observed,'IV · '+s.title);add(observed,'p',s.text);
    }
    const ideas=entries('Hypotheses','idea');
    const showLinks=(label,p)=>{
      if(!p?.notes?.idea)return;
      const linked=list.filter(item=>p.links[item.id]);
      if(!linked.length)return;
      const card=slip(ideas);
      cap(card,label);
      add(card,'blockquote',p.notes.idea);
      for(const item of linked){
        add(card,'p',item.text);
        add(card,'small',(item.origin||item.title)+' · '+p.links[item.id]+(p.labels?.[item.id]?' · '+p.labels[item.id]:''));
      }
    };
    for(const [i,p] of pages)showLinks(roman[i]+' · Evidence links',p);
    showLinks('III · Unusual Details',view.pilot);
    const suspects=entries('Suspects','person');
    add(suspects,'p','A name is a question, not proof.','ink-help');
    const witnesses=group(paper,'Witnesses');
    const reported=list.filter(item=>item.type==='testimony'||item.type==='Testimony'||item.type==='research'||item.block?.speaker?.toLowerCase().startsWith('helen'));
    for(const entry of reported)record(witnesses,entry);
    if(!reported.length)add(witnesses,'p','No accounts recorded yet.');
    const places=group(paper,'Locations');
    const london=[1,2].filter(chapter=>chapter===n||list.some(x=>x.n===chapter));
    if(london.length)add(places,'p',london.map(i=>roman[i]).join('–')+' · Baker Street, London');
    if(n>=3)add(places,'p','III · Leatherhead');
    if(n>3||n===3&&!current.sceneId.includes('leatherhead'))add(places,'p','III · Stoke Moran');
    if(n>=4)add(places,'p','IV · The Crown Inn');
    const timeline=group(paper,'Timeline');
    if(view.stages[1])for(const i of [1,2,0]){
      const item=activities[1].lines[i];
      if(view.pages[1].kept.includes(item.id)){
        cap(timeline,'I · '+item.label);add(timeline,'p',item.block.text);
      }
    }
    // Keep the plan before the signal, even before the reader records it.
    // The final question belongs with questions, not observed events.
    for(const id of ['ch04.s01','ch04.s02','ch04.s03','ch04.s04','ch04.s05','ch04.s06']){
      const text=id==='ch04.s03'&&view.seen ? signalSeen.text : view.sounds.find(s=>s.sceneId===id)?.text;
      if(text)add(timeline,'p',text);
    }
    if(timeline.children.length===1)add(timeline,'p','Keep dated lines or notes to build a timeline.');
    entries('Unanswered questions','question');
    const conclusions=entries('Conclusions','reason');
    if(view.explained&&notes.reflection)add(conclusions,'p',notes.reflection);
    if(view.stages[n]&&n<5)button(paper,'Open this investigation',()=>show('Investigate'),'ink-primary');
  }

  function investigate() {
    const spread=add(paper,'div','','ink-spread');
    const left=add(spread,'section','','case-part-'+n);
    cap(left,activity.origin);
    heading(left,activity.title);
    add(left,'p',activity.intro);
    add(group(left,'Word help'),'p',wordHelp[n]);
    if(n===2)cap(left,'Watson’s copy · Holmes’s figures');
    if(n===3)cap(left,'One memory · One observation');
    if(n===4){
      const sounds=add(left,'div');
      const output=add(sounds,'p','','ink-help');
      output.setAttribute('role','status');
      player=createWatchPlayer(text=>output.textContent=text);
      for(const [key,label] of [['soft','Earlier sound'],['whistle','Sound at the match']])
        button(sounds,label,()=>{stopSceneAudio();player.play(key,label);});
      button(sounds,'Stop sound',stop);
    }
    const hint=add(left,'p','','ink-help');
    hint.setAttribute('role','status');
    const help=button(left,'Give me a hint',()=>{page.hint++;save();renderHint();});
    function renderHint(){
      hint.textContent=activity.hint[page.hint-1]||'';
      help.hidden=page.hint>=4;
      help.textContent=page.hint?'Next hint · '+(page.hint+1)+'/4':'Give me a hint';
    }
    renderHint();
    const refresh=[];
    const count=add(left,'p','','ink-help');
    count.setAttribute('role','status');
    function update() {
      refresh.forEach(fn=>fn());
      const kept=activity.lines.filter(line=>page.kept.includes(line.id));
      const strong=kept.filter(line=>line.label===true||activity.options&&page.answers[line.id]===line.label);
      const enough=strong.length>=(n===4?2:n===1?3:1);
      count.textContent='Lines kept · '+kept.length+(enough?'  ✓  Ready to explain.':'');
    }
    for(const item of activity.lines){
      const {id,block}=item;
      const row=add(left,'div','','ink-passage');
      if(n===4)cap(row,item===activity.lines[0]?'Before the match':'At the match');
      cap(row,block.speaker||'Watson');
      const p=add(row,'p');
      const [before,after]=block.text.split(item.fragment);
      p.append(before);
      const quote=button(p,item.fragment,()=>{
        page.selected=page.selected===id?'':id;save();update();
      },'ink-quote');
      quote.dataset.span=id;
      p.append(after||'');
      audio(row,block);
      if(activity.options)select(row,'Who and when?',activity.options,page.answers[id],value=>{
        if(page.kept.includes(id)&&value!==item.label){
          page.kept=page.kept.filter(key=>key!==id);
          delete page.links[id];delete page.labels[id];
        }
        page.answers[id]=value;page.selected=id;save();update();
      });
      const reply=add(row,'p','','ink-help');
      reply.setAttribute('role','status');
      const pin=button(row,'Keep this line',()=>{
        if(page.kept.includes(id)){
          page.kept=page.kept.filter(x=>x!==id);delete page.links[id];delete page.labels[id];
        } else page.kept.push(id);
        save();update();
      },'ink-primary');
      refresh.push(()=>{
        const active=page.selected===id,kept=page.kept.includes(id);
        quote.setAttribute('aria-pressed',String(active));quote.classList.toggle('ink-kept',kept);
        const ok=!activity.options||page.answers[id]===item.label;
        reply.textContent=active||kept ? ok?item.feedback:'Check who heard it and look for the time words.':'';
        pin.hidden=!kept&&(!active||!ok);
        pin.textContent=kept?'Unpin this line':'Keep this line';
      });
    }
    update();
    const right=add(spread,'section');
    if(school&&n===4)school.order(right,page,save);
    if(school&&n===3)add(right,'p','Compare past and present. Include one thing you need to check in My question.','ink-help');
    heading(right,'My working idea');
    field(right,'observation','I noticed …');
    // Save the previous version once per edit, in the same write as the
    // first keystroke. A reload before blur must not revive obsolete links.
    let editing=false;
    const input=field(right,'idea',school?.writing[n]||activity.idea,notes,(old,value)=>{
      if(editing||old===value)return;
      editing=true;
      if(old.trim()){
        const previous=notes.counter.trim()?old+' · Against it: '+notes.counter:old;
        page.history=[...page.history,previous].slice(-20);
        earlier();
      }
      page.disproved=false;page.links={};notes.counter='';
    });
    input.onblur=()=>{editing=false;};
    field(right,'reason','I think so because …');
    field(right,'question',school&&n===3?'My question · What do I need to check?':activity.question);
    field(right,'person','Someone I want to ask about (optional)');
    button(right,'Connect my evidence',()=>show('Board'),'ink-primary');
    const history=group(right,'Earlier ideas');
    function earlier(){
      history.querySelectorAll('p').forEach(p=>p.remove());
      for(const value of page.history.slice().reverse())add(history,'p',value);
      history.hidden=!page.history.length;
    }
    earlier();
  }

  function board() {
    heading(paper,'Investigation board');
    const stack=add(paper,'div','','ink-board');
    const idea=slip(stack);
    cap(idea,'My working idea · '+roman[n]);
    add(idea,'blockquote',notes.idea||'What might have happened?');
    button(idea,notes.idea?'Edit my idea':'Write an idea',()=>show('Investigate'));
    if(!notes.idea.trim())return;
    const entries=records();
    const update=()=>{
      const count=entries.filter(item=>page.links[item.id]).length;
      response.textContent=count>1?'You have '+count+' links. Which one is strongest?':count?'One link. Can you explain it?':'Choose a line or an observation. How does it change your idea?';
    };
    const response=add(idea,'p','','ink-help');
    response.setAttribute('role','status');
    update();
    const sorted=entries.sort((a,b)=>Number(!!page.links[b.id])-Number(!!page.links[a.id])||b.n-a.n);
    for(const entry of sorted){
      const row=record(stack,entry);
      row.classList.toggle('ink-linked',!!page.links[entry.id]);
      select(row,'This detail …',relationNames,page.links[entry.id],value=>{
        page.links[entry.id]=value;
        row.classList.toggle('ink-linked',!!value);
        save();update();
      });
      select(row,'For this question',classes,page.labels[entry.id],value=>{
        page.labels[entry.id]=value;save();
      });
    }
    const fieldset=group(paper,'Reconsider this idea');
    field(fieldset,'counter','What evidence goes against it?');
    const mark=button(fieldset,'',()=>{
      if(!page.disproved&&!notes.counter.trim()){
        feedback.textContent='Give a reason first.';return;
      }
      page.disproved=!page.disproved;save();refresh();
    });
    const feedback=add(fieldset,'p');
    feedback.setAttribute('role','status');
    function refresh(){
      mark.textContent=page.disproved?'Reopen this idea':'Mark as disproved';
      feedback.textContent=page.disproved?'Disproved hypothesis · '+notes.counter:'';
    }
    refresh();
  }

  function signal() {
    cap(paper,'III · Before Nightfall');
    if(n===3){
      heading(paper,'A letter to my future self');
      add(paper,'p',signalPlan.text);
      audio(paper,signalPlan);
      if(!page.sealed){
        field(paper,'signal','Which light will tell me to leave the inn?');
        field(paper,'challenge','Which idea will I test tonight?');
        field(paper,'challengeQuestion','What do I still need to find out?');
        button(paper,'Seal my letter',()=>{
          if(!notes.signal.trim()){reply.textContent='Describe the signal first.';return;}
          page.sealed=true;save();show('Signal');
        },'ink-primary');
        const reply=add(paper,'p');
        reply.setAttribute('role','status');
      }else{
        add(paper,'p','Letter sealed · I’ll check it when the signal comes.','case-seal');
        button(paper,'Revise my letter',()=>{page.sealed=false;save();show('Signal');});
      }
    }else{
      heading(paper,'Was this our signal?');
      const earlier=view.pages[3];
      if(earlier?.sealed){
        const note=slip(paper);
        cap(note,'My letter · before nightfall');
        add(note,'blockquote',earlier.notes.signal);
        add(note,'p',earlier.notes.challenge);
        add(note,'p',earlier.notes.challengeQuestion);
      }else add(paper,'p',signalPlan.text);
      cap(paper,'IV · The middle window');
      add(paper,'p',signalSeen.text);audio(paper,signalSeen);
      field(paper,'signal','How was this different from the first light?');
    }
  }

  function report() {
    if(school?.original){
      school.showOriginal(paper);
      button(paper,'My reflection',()=>{dialog.close();school.overview(trigger);});
      return;
    }
    const locked=current.submitted;
    const submitted=locked&&page.submission||page;
    cap(paper,locked?'Watson’s account · submitted':'Watson’s account · draft');
    heading(paper,view.explained?'What changed my mind?':'My investigation report');
    add(paper,'p',school?'Write your idea, explain one link and ask a question. Attach two clues below. You can be unsure if you explain why.':
      locked?'This is the latest account saved in Reading Mode. It may have changed after the door opened.':'Optional. Use the details you found. “I don’t know yet” is a fair answer. Submit with the three choices in the story.');
    if(locked)prompts.forEach(([label,options],i)=>add(paper,'p',label+' '+options[current.answers[i]],'ink-help'));
    if(!locked){
      if(view.pilot?.notes.idea)add(paper,'blockquote','III · '+view.pilot.notes.idea);
      for(const row of view.sounds.filter(x=>x.sceneId==='ch04.s07'))add(paper,'blockquote',row.text);
      if(view.pages[4]?.notes.question)add(paper,'blockquote',view.pages[4].notes.question);
    }
    for(const [k,label] of Object.entries(school?.labels||reportFields)){
      if(!locked)field(paper,k,school?label+(['who','support','question'].includes(k)?' · required':' · optional'):label,page.report);
      else if(submitted.report[k]){cap(paper,label);add(paper,'p',submitted.report[k]);}
    }
    const count=add(paper,'p');
    count.setAttribute('role','status');
    const list=records();
    function total(){count.textContent='Attached evidence · '+list.filter(item=>submitted.attached.includes(item.id)).length;}
    total();
    const items=locked?paper:group(paper,'Attach evidence from my notebook');
    for(const item of list){
      if(locked&&!submitted.attached.includes(item.id))continue;
      const row=record(items,item);
      row.dataset.reportSource=item.id;
      if(!locked){
        const relation=school?select(row,'This clue …',relationNames,page.links[item.id],v=>{page.links[item.id]=v;save();}):null;
        const choose=button(row,'',()=>{
          page.attached=page.attached.includes(item.id)?page.attached.filter(x=>x!==item.id):[...page.attached,item.id];
          save();refresh();total();
        });
        function refresh(){
          if(relation)relation.parentElement.hidden=!page.attached.includes(item.id);
          choose.setAttribute('aria-pressed',String(page.attached.includes(item.id)));
          choose.textContent=page.attached.includes(item.id)?'✓ Attached · remove':'Attach';
        }
        refresh();
      }
    }
    if(view.explained&&ctx.explanation){
      heading(paper,'Holmes’s explanation');
      for(const block of ctx.explanation.blocks.filter(b=>b.speaker==='Holmes')){
        const row=slip(paper);add(row,'p',block.text);audio(row,block);
      }
      field(paper,'reflection','What would I change now, and why?');
      cap(paper,'Check my reasoning');
      for(const [i,text] of ['I named my source.','I explained the link.','I considered another idea.','I said what I did not know.'].entries()){
        const label=add(paper,'label');
        const box=add(label,'input');box.type='checkbox';box.checked=page.review.includes(i);
        label.append(' '+text);
        box.onchange=()=>{page.review=box.checked?[...page.review,i]:page.review.filter(k=>k!==i);save();};
      }
    }
  }
  function guide() {
    cap(paper,'Teacher Mode');
    const guides=[];
    if(activity&&view.stages[n])guides.push([activity.title,activity.guide,activity.key]);
    if(tabs.has('Signal'))guides.push(['The signal','Prediction · 1 minute. Ask a partner which detail matters. Support: point to the window. Challenge: why might the first light mislead you?',
      'The plan specifies the lamp in the middle window. Accept a description of its position. A light elsewhere is insufficient.']);
    if(n===5)guides.push(['Defend your account','Speaking · 4 minutes. In pairs, ask “Which line supports that?” Offer “I think … because …”. Ask confident readers to consider a competing idea.',
      'Give one point each for a source, a reasoned link, a counterexample and an honest limit. A wrong prediction can still earn all four. Keep the final explanation closed until the story reaches it.']);
    for(const [title,guide,key] of guides){
      heading(paper,title);add(paper,'p',guide);
      const reveal=button(paper,'Show answer key',()=>{
        const hide=!!answer.textContent;
        answer.textContent=hide?'':key;
        reveal.textContent=hide?'Show answer key':'Hide answer key';
        reveal.setAttribute('aria-expanded',String(!hide));
      });
      reveal.setAttribute('aria-expanded','false');
      const answer=add(paper,'p');
      answer.setAttribute('role','status');
    }
  }
  dialog.onclose=()=>{stop();dialog.remove();close();trigger.focus({preventScroll:true});};
  try { dialog.showModal();show(tab); }
  catch(error){dialog.remove();throw error;}
}
