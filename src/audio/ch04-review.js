import { nightWatch } from '../content/ch04.js';

// Listening suggestions only. Choices belong to the author and start empty.
const suggestions = {
  'ch04.s01.narrator.02':'B',
  'ch04.s01.holmes.05':'B',
  'ch04.s02.holmes.01':'A',
  'ch04.s02.watson.02':'A',
  'ch04.s02.holmes.03':'A',
  'ch04.s02.narrator.04':'B',
  'ch04.s03.narrator.01':'A',
  'ch04.s03.holmes.02':'B',
  'ch04.s03.narrator.03':'A',
  'ch04.s03.holmes.04':'B',
  'ch04.s03.narrator.05':'B',
  'ch04.s03.narrator.06':'A',
  'ch04.s04.holmes.01':'B',
  'ch04.s04.narrator.02':'A',
  'ch04.s04.narrator.03':'B',
  'ch04.s04.narrator.04':'B',
  'ch04.s05.narrator.01':'B',
  'ch04.s05.narrator.02':'A',
  'ch04.s05.narrator.03':'B',
  'ch04.s06.narrator.01':'B',
  'ch04.s06.holmes.02':'A',
  'ch04.s06.narrator.03':'B',
  'ch04.s06.narrator.04':'B',
  'ch04.s07.narrator.01':'B',
  'ch04.s07.narrator.02':'A',
  'ch04.s07.narrator.03':'B',
  'ch04.s07.narrator.04':'A'
};
const folder = 'artifacts/m17-3-ch04-voices/';
export const choiceKey = id => 'm17-3-review-' + id;

async function json(url) {
  const response = await fetch(url);
  if (!response.ok) throw Error('Cannot read ' + url);
  return response.json();
}

export async function loadReview(storage) {
  const [takes, runtime] = await Promise.all([
    json('/' + folder + 'manifest.json'),
    json('/assets/audio/case01/audio-runtime-manifest.json')
  ]);
  let number = 0;
  return nightWatch.map(scene => ({
    ...scene,
    lines: scene.blocks.map(block => {
      const {id, text} = block;
      const recommended = suggestions[id];
      const chosen = runtime.items.find(item => item.audioMomentId === id && item.text === text);
      if (!recommended) {
        if (!chosen?.audioPath) throw Error(id);
        return {...block, fixed:chosen.audioPath};
      }
      const paths = {};
      for (const variant of ['A','B']) {
        const file = folder + id + '__' + variant + '.mp3';
        const take = takes.find(t => t.id === id && t.variant === variant);
        if (take?.sourceText !== text || take.file !== file) throw Error(id);
        paths[variant] = '/' + file;
      }
      const saved = storage?.getItem(choiceKey(id));
      const choice = ['A','B','X'].includes(saved) ? saved : '';
      return {...block, number:++number, recommended, paths, choice, confirmed:chosen?.audioPath};
    })
  }));
}

export function previewPath(line) {
  return line.fixed || line.paths[line.choice || line.recommended];
}

export async function reviewIndex(storage, message) {
  const scenes = await loadReview(storage);
  const byId = new Map();
  for (const line of scenes.flatMap(scene => scene.lines)) {
    const audioPath = previewPath(line);
    if (audioPath) byId.set(line.id, {audioMomentId:line.id, text:line.text, audioPath});
  }
  message.textContent = 'Your choices and suggested takes · Progress is not saved.';
  return {byId};
}
