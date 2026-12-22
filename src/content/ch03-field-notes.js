// Optional, scene-local work in progress. A draft can never complete an
// activity or grant evidence. The story still owns those two transitions.
export const windowNames = ['Julia', 'Helen', 'Roylott'];
export const windowOrder = ['Roylott', 'Julia', 'Helen'];
export const noteGroups = ['I can see it', 'Helen told me', 'Still a question'];
export const notes = [
  { text:'The safe held papers years ago.', group:1, why:'Helen remembers looking inside once.', hint:'Think about the words “years ago”.' },
  { text:'The end of the lash forms a loop.', group:0, why:'You can see the loop beside the bed.', hint:'Look at the leather strap beside the bed.' },
  { text:'Why is the lash tied like this?', group:2, why:'Watson can see the shape. He does not know its purpose.', hint:'A shape does not tell us why someone made it.' },
  { text:'A small dish is on the safe.', group:0, why:'The dish is visible on top of the safe.', hint:'Look at the top of the safe.' }
];

export const fieldTasks = {
  'ch03.s03.three-windows': {
    kind:'windows', phase:1, title:'The three windows',
    instruction:'Match each bedroom to a window. Start from the main house.',
    description:'Three ground-floor windows face the lawn. The main house is on the left. The middle window has closed shutters. The scaffolding is on the right.'
  },
  'ch03.s04.unusual-details': {
    kind:'bedroom', phase:0, title:'Julia’s bedroom',
    instruction:'Follow two short clues. Select the matching places in the room.',
    description:'The door is on the left. The window is near a chair. The fireplace is in the centre. On the right, a cord hangs down to the pillow. A small opening is high on the wall above it.'
  },
  'ch03.s05.roylott-room': {
    kind:'notebook', phase:3, title:'Dr Roylott’s bedroom',
    instruction:'Sort Watson’s notes. What can he see, and what did he learn from Helen?',
    description:'A chair stands by the window. A small dish sits on a closed iron safe. A leather lash hangs by the bed. The end forms a loop.'
  }
};

export function normalizeFieldDraft(value, sceneId, phase) {
  const task = fieldTasks[sceneId];
  if (!task || task.phase !== phase || value?.kind !== task.kind) return;
  const { kind } = task;
  const hint = [1,2].includes(value.hint) ? value.hint : 0;
  if (kind === 'windows') {
    const input = Array.isArray(value.rooms) ? value.rooms : [];
    const rooms = [0,1,2].map(i => windowNames.includes(input[i]) && input.indexOf(input[i]) === i ? input[i] : null);
    const selected = windowNames.includes(value.selected) ? value.selected : windowNames.find(name => !rooms.includes(name)) ?? null;
    const checked = value.checked === true && rooms.every((name,i) => name === windowOrder[i]);
    return { kind, hint, rooms, selected, checked };
  }
  const last = kind === 'bedroom' ? 2 : notes.length;
  const step = Number.isInteger(value.step) && value.step >= 0 && value.step <= last ? value.step : 0;
  return { kind, hint, step, checked:kind === 'bedroom' && step === 2 && value.checked === true };
}
