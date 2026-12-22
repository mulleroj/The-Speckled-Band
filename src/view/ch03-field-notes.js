import { normalizeFieldDraft, fieldTasks, windowNames, windowOrder, notes, noteGroups } from '../content/ch03-field-notes.js';

function add(parent, tag, text, className) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  parent.append(element);
  return element;
}

function button(parent, text, handle, className) {
  const control = add(parent, 'button', text, className);
  control.type = 'button';
  control.addEventListener('click', handle);
  return control;
}

function position(control, x, y, width, height) {
  Object.assign(control.style, { left:x+'%', top:y+'%', width:width+'%', height:height+'%' });
}

function focusText(element) {
  element.tabIndex = -1;
  element.focus({preventScroll:true});
  element.scrollIntoView({block:'nearest'});
}

// This view owns only the draft. The host resolves the existing story activity
// and appends the next approved blocks, exactly as for the other scenes.
export function mountFieldNotes(root, { sceneId, phase, image, activity, initial, save, finish }) {
  const task = fieldTasks[sceneId];
  const fresh = () => normalizeFieldDraft({kind:task.kind}, sceneId, phase);
  const draft = normalizeFieldDraft(initial, sceneId, phase) || fresh();
  const heading = add(root, 'div', '', 'field-heading');
  const label = add(heading, 'div');
  add(label, 'span', 'Watson’s field notes', 'overline');
  const title = add(label, 'h2', task.title);
  title.id = 'field-title';
  title.tabIndex = -1;
  root.setAttribute('aria-labelledby',title.id);
  const brief = add(heading, 'p', task.instruction);

  const grid = add(root, 'div', '', 'field-grid');
  const scene = add(grid, 'div', '', 'field-scene');
  const frame = add(scene, 'div', '', 'field-frame');
  const picture = add(frame, 'img');
  picture.alt = task.title + '. A text description is available below.';
  const tools = add(scene, 'div', '', 'field-tools');
  const help = button(tools, 'Give me a hint', () => {
    draft.hint = Math.min(2,draft.hint+1);
    showHint();
    save(draft);
  });
  button(tools, 'Try again', () => {
    save(fresh());
    root.replaceChildren();
    mountFieldNotes(root, {sceneId,phase,image,activity,initial:fresh(),save,finish});
    focusText(root.querySelector('h2'));
  });
  const hint = add(scene, 'p', '', 'field-hint');
  hint.setAttribute('role','status');
  const access = add(scene,'details');
  add(access,'summary','Use a text description');
  add(access,'p',task.description);
  const alternatives = add(access,'div','','field-tools');
  picture.onerror = () => {
    frame.hidden = true;
    access.open = true;
  };
  picture.src = image;

  const paper = add(grid,'div','','field-paper');
  const tag = add(paper,'div','','overline');
  const prompt = add(paper,'h3');
  const instruction = add(paper,'p');
  const source = add(paper,'blockquote');
  const actions = add(paper,'div','','field-actions');
  const feedback = add(paper,'p','','field-feedback');
  feedback.setAttribute('role','status');
  const record = add(paper,'div','','field-record');
  const next = button(paper,'Return to the story',()=>{
    const choice = activity.choices.find(option=>option.accepted && option.continues);
    finish({status:'accepted',choiceId:choice.id});
  },'field-primary');
  next.hidden = true;
  const skip = button(paper,'Skip activity',()=>finish({status:'skipped'}),'field-skip');
  skip.hidden = !activity.skipAllowed;
  function explain(text, good=false) {
    feedback.textContent = text;
    feedback.classList.toggle('good',good);
  }
  function ask(stage, question, body, quote='') {
    tag.textContent = stage;
    prompt.textContent = question;
    instruction.textContent = body;
    source.textContent = quote;
    source.hidden = !quote;
  }
  function ready(ok) {
    next.hidden = !ok;
    help.hidden = ok;
    skip.hidden = ok || !activity.skipAllowed;
    if (ok) hint.textContent = '';
  }
  let showHint;
  const shared = { brief, frame, alternatives, actions, draft, ask, explain, save, hint, ready, prompt, record, next, activity };
  if (task.kind === 'windows') showHint = mapWindows(shared);
  if (task.kind === 'bedroom') showHint = findDetails(shared);
  if (task.kind === 'notebook') showHint = sortNotes(shared);
  if (draft.hint && !help.hidden) showHint();
}

function mapWindows({brief,frame,alternatives,actions,draft,ask,explain,save,hint,ready,next}) {
  const places = ['Left','Middle','Right'];
  const labels = ['Julia’s room','Helen’s former room','Dr Roylott’s room'];
  ask('01  /  Map the rooms','Who slept where?',
    'Choose a name, then select a window. You can move a name at any time.',
    'Helen confirms that her former room is farthest from the main house. Julia had the middle room. Helen sleeps there now.');
  function place(i) {
    if (!draft.selected) return explain('Choose a name before you move it.');
    const previous = draft.rooms.indexOf(draft.selected);
    if (previous !== -1) draft.rooms[previous] = null;
    draft.rooms[i] = draft.selected;
    draft.selected = windowNames.find(name=>!draft.rooms.includes(name)) ?? null;
    draft.checked = false;
    sync();
    explain(draft.selected ? places[i]+' window marked. Now place '+labels[windowNames.indexOf(draft.selected)]+'.' : 'All three rooms are marked. Check your map.');
    save(draft);
  }
  const pins = places.map((name,i)=>{
    const pin = button(frame,'',()=>place(i),'field-pin');
    position(pin,[37,51.8,67.1][i],55,14,26);
    add(pin,'span');
    return pin;
  });
  const alts = places.map((name,i)=>button(alternatives,name,()=>place(i)));
  const cards = labels.map((text,i)=>button(actions,text,()=>{
    draft.selected = windowNames[i];
    draft.checked = false;
    sync();
    explain('Select a window for '+text+'.');
    save(draft);
  }));
  const check = button(actions,'Check my map',()=>{
    if (draft.rooms.includes(null)) return explain('Place a name at each of the three windows.');
    if (draft.rooms[1] !== windowOrder[1]) return explain('Which room did Helen move into? Read her account again.');
    if (draft.rooms[2] !== windowOrder[2]) return explain('Look for the tall part of the house. Which window is farthest away from it?');
    draft.checked = true;
    sync();
    save(draft);
    next.focus();
  },'field-primary');
  function sync() {
    if (draft.checked) brief.textContent = 'Your map matches Helen’s account.';
    else if (draft.selected) brief.textContent = 'Select the window for '+labels[windowNames.indexOf(draft.selected)]+'. You can choose a different name.';
    else brief.textContent = 'Check your map. You can still move a name.';
    cards.forEach((card,i)=>{
      const index = draft.rooms.indexOf(windowNames[i]);
      card.textContent = labels[i] + (index < 0 ? '' : ' · '+places[index]);
      card.setAttribute('aria-pressed',String(draft.selected===windowNames[i]));
    });
    pins.forEach((pin,i)=>{
      const name = draft.rooms[i];
      pin.querySelector('span').textContent = name || String(i+1);
      pin.classList.toggle('filled',Boolean(name));
      pin.setAttribute('aria-label',places[i]+' window, '+(name || 'no name'));
      alts[i].textContent = places[i]+(name?' · '+name:'');
    });
    ready(draft.checked);
    check.hidden = draft.checked;
    if (draft.checked) explain('Your map matches Helen’s account. The picture shows the windows. Helen told us whose rooms they were.',true);
  }
  sync();
  return ()=>{hint.textContent = draft.hint===1 ? 'The taller part of the house on the left is the main house.' : 'Start with Julia. Helen now sleeps in the room Julia used.';};
}

function findDetails({frame,alternatives,actions,draft,ask,explain,save,hint,ready,prompt,activity,next}) {
  const zones = [
    ['By the window',32,40,28,58], ['At the fireplace',61,46,26,39],
    ['Near the pillow',87,41,20,35], ['High on the right wall',90,12,19,23]
  ];
  function pick(index) {
    if (draft.step===2) return;
    if (index!==draft.step+2) {
      explain(index===2 ? 'You have found that one. Now look higher.' :
        draft.step ? 'Look towards the ceiling above the bed.' : 'Start with the white pillow. What touches it?');
      return;
    }
    draft.step++;
    draft.hint = 0;
    hint.textContent = '';
    save(draft);
    refresh();
    explain(draft.step===1 ? 'You found the bell rope. Now look above it.' : 'You found both details.',true);
    if (draft.step===2) focusText(prompt);
  }
  const targets = zones.map(([label,x,y,w,h],i)=>{
    const target = button(frame,'',()=>pick(i),'field-area');
    position(target,x,y,w,h);
    return target;
  });
  const alts = zones.map(([label],i)=>button(alternatives,label,()=>pick(i)));
  frame.addEventListener('click',event=>{ if (!event.target.closest('button')) pick(-1); });
  function refresh() {
    targets.forEach((target,i)=>{
      const found = i>=2 && i<draft.step+2;
      target.replaceChildren();
      target.classList.remove('hint');
      if (found) add(target,'span','✓ '+(i-1));
      target.setAttribute('aria-label',zones[i][0]+(found?', found':''));
      alts[i].textContent=zones[i][0]+(found?' ✓':'');
    });
    if (draft.step===0) ask('02  /  Clue 1 of 2','Start at the bed','Find something that hangs down and ends on the pillow.');
    if (draft.step===1) ask('02  /  Clue 2 of 2','Follow the line up','Look above the first detail. Find a small dark opening near the ceiling.','The bell rope rests on the pillow.');
    if (draft.step===2) {
      ask('02  /  Two details found','What can we say?',activity.prompt);
      for (const index of [2,1,0]) {
        const option = activity.choices[index];
        const control = button(actions,option.text,()=>{
          explain(option.feedback,option.accepted);
          if (!option.accepted) return;
          draft.checked = true;
          save(draft);
          complete();
          next.focus();
        });
        control.dataset.choiceId = option.id;
      }
      if (draft.checked) complete();
    }
  }
  function complete() {
    actions.hidden = true;
    explain('We can see the rope. Helen told us where she thinks it leads. How could Holmes check?',true);
    ready(true);
  }
  refresh();
  return ()=>{
    if (draft.step===2) hint.textContent='Which words show that Helen is not sure?';
    else if (draft.hint===1) hint.textContent=draft.step ? 'Look above the bed, near the top of the wall.' : 'A pillow is the soft part where you rest your head. Look at the bed on the right.';
    else {
      targets[draft.step+2].classList.add('hint');
      hint.textContent='Look inside the gold border.';
    }
  };
}

function sortNotes({actions,draft,ask,explain,save,hint,ready,prompt,record,next}) {
  function refresh() {
    record.replaceChildren();
    for (const note of notes.slice(0,draft.step)) {
      const row = add(record,'p');
      add(row,'b',noteGroups[note.group]);
      row.append(note.text);
    }
    if (draft.step===notes.length) {
      ask('03  /  Watson’s notebook','Ready for Holmes','Your notes keep what you saw separate from what you heard.');
      actions.hidden = true;
      explain('The safe is closed. Helen saw papers years ago. We still do not know what is inside today.',true);
      ready(true);
    } else {
      ask('03  /  Note '+(draft.step+1)+' of '+notes.length,notes[draft.step].text,'Where does this note belong?',
        'Helen on the safe — “Only once, years ago. It was full of papers.”');
    }
  }
  noteGroups.forEach((label,i)=>button(actions,label,()=>{
    const note = notes[draft.step];
    if (i!==note.group) {
      explain(['Look at the bed and the safe. Can you see this detail?', 'Can you see through a closed door? Who remembers the papers?', 'The shape is visible. Does it tell us why someone tied it?'][note.group]);
      return;
    }
    draft.step++;
    draft.hint = 0;
    hint.textContent = '';
    save(draft);
    explain(note.why,true);
    refresh();
    if (draft.step===notes.length) next.focus();
    else focusText(prompt);
  }));
  refresh();
  return ()=>{hint.textContent=notes[draft.step].hint;};
}
