// Author-only listening. Load the ending only on the dedicated review page.
const suggestions = {
  'ch05.s01.narrator.01':'B',
  'ch05.s01.narrator.02':'A',
  'ch05.s02.narrator.01':'B',
  'ch05.s02.narrator.02':'A',
  'ch05.s03.narrator.01':'B',
  'ch05.s03.narrator.02':'A',
  'ch05.s03.holmes.03':'B',
  'ch05.s03.narrator.04':'B',
  'ch05.s03.holmes.05':'A',
  'ch05.s03.narrator.06':'A',
  'ch05.s04.narrator.01':'B',
  'ch05.s04.holmes.02':'A',
  'ch05.s04.watson.03':'A',
  'ch05.s04.holmes.04':'B',
  'ch05.s04.watson.05':'B',
  'ch05.s04.holmes.06':'B',
  'ch05.s04.holmes.07':'A',
  'ch05.s04.watson.08':'A',
  'ch05.s04.holmes.09':'B',
  'ch05.s04.watson.010':'B',
  'ch05.s04.holmes.011':'A',
  'ch05.s05.narrator.01':'B',
  'ch05.s05.narrator.02':'A'
};
const folder = 'artifacts/m18-1-ch05-voices/';
export const choiceKey = id => 'm18-1-review-' + id;
export const previewPath = line => line.fixed || line.paths[line.choice || line.recommended];

async function loadTakes() {
  const response = await fetch('/' + folder + 'manifest.json');
  if (!response.ok) throw Error('Could not load takes');
  const takes = await response.json();
  if (takes.length !== 2 * Object.keys(suggestions).length) throw Error('Incomplete recording set');
  return new Map(takes.map(take => [take.id + take.variant, take]));
}

function readLine(takes, storage, block) {
  const { id, text } = block;
  const paths = {};
  if (!suggestions[id]) throw Error(id);
  for (const variant of ['A','B']) {
    const file = folder + id + '__' + variant + '.mp3';
    const take = takes.get(id + variant);
    if (take?.sourceText !== text || take.file !== file) throw Error(id);
    paths[variant] = '/' + file;
  }
  const saved = storage?.getItem(choiceKey(id));
  const choice = ['A','B','X'].includes(saved) ? saved : '';
  return { ...block, paths, recommended:suggestions[id], choice };
}

async function confirmedTakes() {
  const paths = ['', 'ch05/'];
  const manifests = await Promise.all(paths.map(async path => {
    const response = await fetch('/assets/audio/case01/' + path + 'audio-runtime-manifest.json');
    if (!response.ok) throw Error('Could not load approved recordings');
    return response.json();
  }));
  return new Map(manifests.flatMap(m => m.items).filter(r => r.chapterId === 'ch05')
    .map(r => [r.audioMomentId, r]));
}

export async function loadReview(storage) {
  const [{ firstScenes }, { lastScenes }, takes, confirmed] = await Promise.all([
    import('../content/ch05.js'), import('../content/ch05-ending.js'), loadTakes(),
    confirmedTakes().catch(() => new Map())
  ]);
  let number = 0;
  return [...firstScenes,...lastScenes].map(scene => ({
    ...scene,
    lines:scene.blocks.map(block => {
      const row = confirmed.get(block.id);
      const path = row?.text === block.text ? row.audioPath : undefined;
      return {...readLine(takes,storage,block), number:++number, confirmed:path};
    })
  }));
}

export async function reviewIndex(storage, message) {
  const takes = await loadTakes();
  const byId = new Map();
  for (const id of Object.keys(suggestions)) {
    const text = takes.get(id+'A')?.sourceText;
    if (!text) throw Error(id);
    const audioPath = previewPath(readLine(takes,storage,{id,text}));
    if (audioPath) byId.set(id,{audioMomentId:id,text,audioPath});
  }
  message.textContent = 'Your choices and suggested takes · Progress is not saved.';
  return {byId};
}
