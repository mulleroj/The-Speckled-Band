import { chapterThree } from '../content/ch03.js';
import { roomReading as task } from '../content/room-reading.js';
import { evidenceRegistry } from '../content/evidence.js';
import { limit } from '../engine/notebook.js';
import { attachAudioControl, stopSceneAudio } from '../audio/audio-player.js';

function add(parent, tag, value, css) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (css) node.className = css;
  parent.append(node);
  return node;
}
function button(parent, label, action, css) {
  const control = add(parent,'button',label,css);
  control.type = 'button';
  control.addEventListener('click',action);
  return control;
}
const segment = id => task.segments.find(item => item.id === id);
const source = id => task.blocks.find(block => block.id === id);
const speaker = block => block.speaker || 'Watson’s account';
const cap = (parent,value) => add(parent,'p',value,'ink-label');

export function openReading({ root, book, stage, teacherMode, clues, trigger, onClose, start }) {
  const complete = stage === 2;
  const page = book.page;
  const dialog = add(root,'dialog',null,'reading-book');
  dialog.setAttribute('aria-labelledby','reading-title');
  const top = add(dialog,'div',null,'ink-head');
  const name = add(top,'div');
  cap(name,'Stoke Moran   /   III · 4');
  add(name,'h2','Watson’s notebook').id = 'reading-title';
  button(top,'Close',()=>dialog.close(),'ink-close');
  const nav = add(dialog,'nav');
  nav.setAttribute('aria-label','Notebook pages');
  const main = add(dialog,'div',null,'ink-paper');
  main.tabIndex = -1;
  const bottom = add(dialog,'div',null,'ink-foot');
  const status = add(bottom,'span');
  status.setAttribute('role','status');
  const retry = button(bottom,'Try saving again',save);
  function message(warning) {
    status.textContent = warning || 'Saved in this browser';
    retry.hidden = !warning || !!book.warning;
    bottom.classList.toggle('ink-warning',!!warning);
  }
  function save() { message(book.write()); }
  if (book.warning || book.dirty) message(book.warning || 'There are unsaved changes.');
  else {
    status.textContent = 'Your notes save in this browser.';
    retry.hidden = true;
  }
  const tabs = complete ? ['Find a line','My notes','My board'] : ['My notes'];
  if (teacherMode && complete) tabs.push('Teacher guide');
  const controls = tabs.map(label=>button(nav,label,()=>show(label)));
  function show(label, focusId) {
    stopSceneAudio();
    main.replaceChildren();
    controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(tabs[i] === label)));
    if (label === 'Find a line') read(focusId);
    if (label === 'My notes') notes();
    if (label === 'My board') board();
    if (label === 'Teacher guide') teacher();
    main.scrollTop = 0;
    const target = focusId && [...main.querySelectorAll('[data-quote]')].find(el=>el.dataset.quote === focusId);
    (target || main).focus({preventScroll:true});
    target?.scrollIntoView({block:'center'});
  }
  function read(focusId) {
    const spread = add(main,'div',null,'ink-spread');
    const left = add(spread,'section');
    const side = add(spread,'aside',null,'ink-slip');
    cap(left,'Find the evidence');
    add(left,'h3',task.question);
    add(left,'p','Choose an underlined line. You can listen again.','ink-help');
    const buttons = [];
    if (focusId && page.kept.includes(focusId) && page.selected !== focusId) {
      page.selected = focusId;
      save();
    }
    // Reuse the complete story blocks and recording IDs without dispatching story events.
    for (const block of task.blocks) {
      const item = segment(block.id);
      const paragraph = add(left,'div',null,'ink-passage');
      paragraph.dataset.contentId = block.id;
      if (item) {
        cap(paragraph,speaker(block));
        const at = block.text.indexOf(item.quote);
        if (at < 0 || block.text.lastIndexOf(item.quote) !== at) {
          add(paragraph,'span',block.text);
          continue;
        }
        paragraph.append(block.text.slice(0,at));
        const b = button(paragraph,item.quote,()=>{
          page.selected = page.selected === item.id ? '' : item.id;
          save();
          update();
          if (page.selected && matchMedia('(max-width: 720px)').matches) {
            paragraph.after(side);
            side.scrollIntoView({block:'nearest'});
            side.focus({preventScroll:true});
          }
        },'ink-quote');
        b.dataset.quote = item.id;
        buttons.push(b);
        paragraph.append(block.text.slice(at+item.quote.length));
      } else {
        if (block.speaker) cap(paragraph,speaker(block));
        add(paragraph,'span',block.text);
      }
      attachAudioControl(paragraph,block.text);
    }
    side.tabIndex = -1;
    const reply = add(side,'div');
    reply.setAttribute('aria-live','polite');
    const keep = button(side,'Keep this line',()=>{
      if (!page.selected || page.kept.includes(page.selected)) return;
      page.kept.push(page.selected);
      save();
      update();
      toNotes.focus();
    },'ink-primary');
    const toNotes = button(side,'Go to my notes',()=>show('My notes'));
    const back = button(side,'Back to the line',()=>show('Find a line',page.selected));
    const hint = add(side,'p',null,'ink-help');
    hint.setAttribute('role','status');
    const help = button(side,'Give me a hint',()=>{
      page.hint = Math.min(page.hint+1,task.hints.length);
      save();
      update();
    });
    const photo = add(side,'figure',null,'ink-photo');
    const picture = add(photo,'img');
    picture.alt = '';
    picture.onerror = ()=>photo.remove();
    picture.src = '/'+chapterThree.sceneArt.find(scene=>scene.sceneId===task.scene).source;
    add(photo,'figcaption','Julia’s room · Stoke Moran');
    function update() {
      for (const b of buttons) {
        b.setAttribute('aria-pressed',String(b.dataset.quote === page.selected));
        b.classList.toggle('ink-kept',page.kept.includes(b.dataset.quote));
      }
      photo.hidden = !!page.selected || !!page.hint;
      const item = segment(page.selected);
      const kept = page.kept.includes(page.selected);
      reply.replaceChildren();
      cap(reply,kept ? '✓ In my notes' : item ? 'Selected line' : 'My question');
      if (item) {
        add(reply,'blockquote',item.quote);
        add(reply,'p',item.reply);
      } else add(reply,'p','Which words tell me what happened during the test?');
      keep.hidden = !item || kept;
      back.hidden = !item;
      toNotes.hidden = !page.kept.length;
      hint.textContent = task.hints[page.hint-1] || '';
      help.hidden = page.hint === task.hints.length;
      help.textContent = page.hint ? 'Next hint · '+(page.hint+1)+'/4' : 'Give me a hint';
    }
    update();

  }

  function field(parent,key) {
    const label = add(parent,'label',task.fields[key]);
    const input = add(label,'textarea');
    input.maxLength = limit;
    input.rows = 2;
    input.value = page.notes[key];
    let last = input.value;
    input.addEventListener('input',()=>{
      page.notes[key] = input.value;
      save();
    });
    input.addEventListener('change',()=>{
      if (key === 'idea' && last.trim() && last !== input.value) {
        page.history = [...page.history,last].slice(-20);
        renderHistory();
      }
      if (key === 'idea' && !input.value.trim()) page.links = {};
      last = input.value;
      save();
    });
    return input;
  }
  let historyBox;
  function renderHistory() {
    historyBox.replaceChildren();
    historyBox.hidden = !page.history.length;
    add(historyBox,'summary','Earlier ideas · '+page.history.length);
    for (const previous of [...page.history].reverse()) {
      add(historyBox,'p',previous);
      button(historyBox,'Use this idea',()=>{
        if (page.notes.idea.trim() && page.notes.idea !== previous)
          page.history = [...page.history,page.notes.idea].slice(-20);
        page.notes.idea = previous;
        save();
        show('My notes');
      });
    }
  }
  function notes() {
    cap(main,'Julia’s bedroom   /   Unusual Details');
    if (!complete) {
      add(main,'h3','Where might the rope lead?');
      add(main,'p','Write your first idea, or write “I’m not sure yet.”');
      field(main,'first');
      return;
    }
    const spread = add(main,'div',null,'ink-spread');
    const left = add(spread,'section');
    const right = add(spread,'section');
    add(left,'h3','My evidence');
    for (const id of task.evidence.filter(id=>clues.includes(id))) {
      const item = evidenceRegistry[id];
      cap(left,item.playerLabel);
      add(left,'p',item.description);
    }
    cap(left,'Lines I kept');
    if (!page.kept.length) add(left,'p','Choose a line to support your idea.');
    for (const id of page.kept) {
      const item = segment(id);
      const slip = add(left,'div',null,'ink-cutting');
      cap(slip,speaker(source(id))+' · '+item.kind);
      add(slip,'blockquote',item.quote);
      button(slip,'Read in context',()=>show('Find a line',id));
      button(slip,'Unpin',()=>{
        if (page.links[id] && !confirm('Unpin this line and its link? The story stays the same.')) return;
        delete page.links[id];
        page.kept = page.kept.filter(key=>key!==id);
        if (page.selected === id) page.selected = '';
        save();
        show('My notes');
      });
    }
    button(left,page.kept.length ? 'Find another line' : 'Find a line in the story',()=>show('Find a line'));
    add(right,'h3','My deduction');
    for (const key of Object.keys(task.fields)) field(right,key);
    button(right,'Link my evidence',()=>show('My board'),'ink-primary');
    historyBox = add(right,'details');
    renderHistory();
  }
  function board() {
    cap(main,'Investigation board   /   III · 4');
    add(main,'h3','How does each line change my idea?');
    if (!page.notes.idea.trim() || !page.kept.length) {
      if (!page.kept.length) button(main,'Find a line in the story',()=>show('Find a line'));
      if (!page.notes.idea.trim()) button(main,'Write an idea in My notes',()=>show('My notes'));
      return;
    }
    const pinboard = add(main,'div',null,'ink-board');
    const card = add(pinboard,'article',null,'ink-cutting');
    cap(card,'My working idea');
    add(card,'blockquote',page.notes.idea);
    button(card,'Edit my idea',()=>show('My notes'));
    for (const id of page.kept) {
      const row = add(pinboard,'article',null,'ink-cutting');
      const item = segment(id);
      cap(row,speaker(source(id))+' · '+item.kind);
      add(row,'blockquote',item.quote);
      const label = add(row,'label','This line …');
      const select = add(label,'select');
      select.setAttribute('aria-label','This line … '+item.quote);
      for (const value of ['',...task.relations]) {
        add(select,'option',value || 'Choose a link').value = value;
      }
      select.value = page.links[id] || '';
      const response = add(row,'p',null,'ink-help');
      response.setAttribute('role','status');
      function refresh() {
        row.classList.toggle('ink-linked',!!select.value);
        response.textContent = select.value ? 'This line '+select.value+'. '+[
          'Which word helps you explain why?', 'What would you change in your idea?', 'What do you still need to check?'
        ][select.selectedIndex-1] : '';
      }
      select.onchange = ()=>{
        if (select.value) page.links[id] = select.value;
        else delete page.links[id];
        save();
        refresh();
      };
      refresh();
      button(row,'Read in context',()=>show('Find a line',id));
    }
    if (page.notes.reason) add(main,'p','My reason · '+page.notes.reason);
    if (page.notes.question) add(main,'p','Still open · '+page.notes.question);
  }
  function teacher() {
    cap(main,'Teacher Mode   /   3–4 minutes');
    add(main,'h3','From a belief to a test');
    add(main,'p','Reading for detail and speaking. Can learners show why they changed their minds?');
    add(main,'p','Give everyone one minute to choose a line. In pairs, ask “What makes you think so?” and “Can you show me the line?” Swap roles and compare the two lines as a class.');
    add(main,'p','Support · Replay the lines. Start with “I heard …”.');
    add(main,'p','Challenge · Could a broken bell explain this? Which line makes you less sure?');
    const key = add(main,'div');
    key.setAttribute('aria-live','polite');
    const reveal = button(main,'Show answer key',()=>{
      if (key.childElementCount) {
        key.replaceChildren();
        reveal.textContent = 'Show answer key';
      } else {
        add(key,'h3','Accept either line');
        for (const item of task.segments.filter(s=>s.accepted)) {
          add(key,'blockquote',item.quote);
          add(key,'p',item.kind+'. '+(source(item.id).speaker === 'WATSON'
            ? 'The bell did not ring on this try.' : 'The missing wire explains why the rope may not work.'));
        }
        add(key,'p','Helen gives her belief. Pulling the rope is the action. Neither tells us the result. The test does not tell us the purpose of the rope.');
        reveal.textContent = 'Hide answer key';
      }
      reveal.setAttribute('aria-expanded',String(!!key.childElementCount));
    });
    reveal.setAttribute('aria-expanded','false');
  }
  dialog.onclose = ()=>{
    stopSceneAudio();
    dialog.remove();
    onClose();
    trigger.focus({preventScroll:true});
  };
  dialog.showModal();
  show(tabs.includes(start) ? start : tabs[0]);
}
