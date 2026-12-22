const scenes = [
  {
    place:'The Crown Inn', time:'Dusk', title:'A light in the trees',
    text:[
      'I stood at our upstairs window. Across the road, Dr Roylott was shouting at the boy who drove his carriage. The boy could hardly open the heavy gate.',
      'The carriage went on. A few minutes later, a light came on among the trees. It was in the sitting room.',
      ['Holmes','“Watson, there is real danger tonight. I have doubts about taking you with me.”'],
      ['Watson','“Can I help?”'],
      ['Holmes','“You can.”']
    ],
    kind:'Decide', question:'I want to go with Holmes. Is it time to leave?',
    choices:[
      ['Cross the road now.','Look at the room. Where did Helen agree to put her lamp?'],
      ['Wait for the light in the middle window.','Yes. Helen will put her lamp there when Dr Roylott goes to his room.',true]
    ],
    note:'Plan · Wait for Helen’s lamp in the middle window.'
  },
  {
    place:'The Crown Inn', time:'Later that evening', title:'The bed and the rope',
    text:[
      ['Holmes','“Helen told me that Julia could smell the doctor’s cigar in her room. So I expected to find a small opening between the rooms.”'],
      ['Watson','“And we found one. But why put a bell rope beside it?”'],
      ['Holmes','“Did you notice the bed? It was fixed to the floor. Julia could never move it away from the rope and the opening.”'],
      'I tried to picture the room again.'
    ],
    kind:'Check the source', question:'How do I know about the smell of the cigar?',
    choices:[
      ['Holmes repeated what Helen had told him.','Yes. Helen told Holmes about Julia. He used that story to form an idea.',true],
      ['I noticed it in the room this afternoon.','What did Helen tell Holmes?']
    ],
    note:'Helen’s account · Julia could smell the cigar. Holmes says the bed was fixed to the floor.'
  },
  {
    place:'Stoke Moran', time:'Eleven o’clock', title:'The middle window',
    text:[
      'At about nine the lights went out. At eleven a bright light appeared in the middle window.',
      ['Holmes','“That is our signal.”'],
      'We crossed the road and went through a gap in the park wall. On the lawn, something rushed out of the bushes. I nearly cried out. Holmes took my wrist.',
      ['Holmes','“The baboon!”'],
      'We took off our shoes and climbed through the open window. Holmes closed the shutters and put the lamp on the table.'
    ],
    kind:'The watch', info:'Holmes sat on the edge of the bed with his cane. He had some matches and a short candle. I sat in a chair and put my revolver on the corner of the table.',
    note:'I saw · The lamp in the middle window at eleven.'
  },
  {
    place:'The middle room', time:'Midnight to three', title:'In the dark',
    text:[
      ['Holmes','“Stay awake. Make no sound. They could see a light through the opening.”'],
      'He put out the lamp. I could not even see the bed.',
      'A bird called outside. Later I heard a noise like a cat near the window. Far away, the church clock rang every fifteen minutes.',
      'Midnight. One. Two. Three. I sat with my eyes open in the dark.'
    ],
    cues:[['night','Bird and distant clock'],['bell','Church bell']],
    kind:'Decide', question:'I want to check on Holmes. What can I do safely?',
    choices:[
      ['Whisper his name.','A whisper might travel through the opening.'],
      ['Light the candle for a moment.','Think about what someone in the next room could see.'],
      ['Stay still and listen.','I stayed awake. I could hear the clock even when I could see nothing.',true]
    ],
    note:'I heard · A bird, a sound like a cat and the church clock.'
  },
  {
    place:'The middle room', time:'After three', title:'A line of light',
    text:[
      'For a second, I saw light at the small opening. Then it was dark again. I could smell burning oil and hot metal. Something moved softly in the next room.',
      'For half an hour I heard nothing more. The smell grew stronger.',
      'Then came a very soft, steady sound. It was like steam coming out of a kettle.'
    ],
    cues:[['soft','Soft, steady sound']],
    kind:'Record the order', question:'Which came first? Choose all three in order.',
    order:['A brief light','A smell of oil and hot metal','A soft, steady sound'],
    note:'First light, then a smell. Much later I heard a soft, steady sound.'
  },
  {
    place:'The middle room', time:'A moment later', title:'The match',
    text:[
      'Holmes sprang up. As he struck a match, I heard a low, clear whistle. He hit at the bell rope with his cane again and again.',
      ['Holmes','“Did you see it, Watson?”'],
      'The sudden light hurt my eyes. I could see Holmes and his cane, but I could not see what he was hitting.',
      'He stopped. He was watching the small opening. Then a terrible cry came from the next room. After that, silence.'
    ],
    cues:[['soft','Earlier sound'],['whistle','Whistle as the match lit']],
    kind:'Check my account', question:'Which sentence can I write with confidence?',
    choices:[
      ['The whistle came after the cry.','Think about the moment Holmes lit the match.'],
      ['I heard a whistle as the match lit.','Yes. I heard it. I still did not know what made it.',true],
      ['I saw exactly what the cane hit.','Remember what the sudden light did to my eyes.']
    ],
    note:'I heard · A whistle as the match lit. Later, a cry. I could not see what the cane hit.'
  },
  {
    place:'The corridor', time:'Before dawn', title:'Two knocks',
    text:[
      'Holmes lit the lamp. I took my revolver and followed him into the corridor.',
      'He knocked twice on Dr Roylott’s door.',
      'No one answered.'
    ],
    cues:[['knocks','Two knocks']],
    kind:'A working idea', question:'Which question should I keep in my notebook?',
    ideas:['Could the opening explain more than the smell?', 'Why did the bed have to stay near the rope?', 'What made the whistle?'],
    info:'I had a question. I did not yet have proof.'
  }
];

const pictures = {
  inn:['01','A light in the tall part of the house beyond the gate at dusk.'],
  memory:['02','I remember the bell rope beside the small opening. Its end rests on the pillow.'],
  wing:['03','One lamp shines in the middle window of the low wing.'],
  room:['05','A thin line of light at the opening high above the bed.'],
  match:['06','A single match lights up the darkness.'],
  door:['07','Lamplight falls on a closed wooden door.']
};
const settings = [
  ['inn','Ask learners to recall the plan. What can Watson see from here?'],
  ['memory','Who first noticed the smell? Ask learners to explain how the news reached Watson.'],
  ['wing','A shutter is a cover for a window. Ask learners to trace the journey in three steps.'],
  [null,'Have learners read the time words slowly. How does the writer make each hour feel long?'],
  ['room','Use first, then and much later. A comparison tells us what something is like. Does it tell us its cause?'],
  ['match','A cane is a walking stick. Ask what Watson can report with his eyes and with his ears.'],
  ['door','Invite one question and a possible way to check it. Keep the answer open.']
];

// Spoken lines only. Controls, notebook entries and teacher prompts stay silent.
export const nightWatch = scenes.map((scene, index) => {
  const id = 'ch04.s0' + (index + 1);
  const [key, teacher] = settings[index];
  const art = key && {
    src:'/assets/visual/variants/scenes/night-watch/' + pictures[key][0] + '-v01.png',
    alt:pictures[key][1]
  };
  const lines = [...scene.text];
  if(scene.info)lines.push(scene.info);
  const blocks = lines.map((line,i) => {
    const [speaker,text] = Array.isArray(line) ? line : ['Narrator',line];
    return { id:id+'.'+speaker.toLowerCase()+'.0'+(i+1),speaker,text };
  });
  return { ...scene, id, teacher, art, blocks };
});
