// The text after Watson submits his account is in a separate module.
export function scene(n,title,place,alt,teacher,lines) {
  const id = 'ch05.s0'+n;
  const blocks = lines.map((row,i)=>{
    const [speaker,text] = Array.isArray(row) ? row : ['Narrator',row];
    return {id:id+'.'+speaker.toLowerCase()+'.0'+(i+1),speaker,text};
  });
  const art = {src:'/assets/visual/variants/scenes/final-deduction/0'+n+'-v01.png',alt};
  return {id,title,place,art,teacher,blocks};
}
export const firstScenes = [
  scene(1,'Before we go in','Stoke Moran · The corridor',
    'Holmes listens with one hand on the brass handle of the closed door.',
    'Use first, next and finally. Ask who heard each sound. Give learners time to check the case file.',[
      'No answer. Holmes put his hand on the door handle.',
      'In that moment, the sounds of the night came back to me. I tried to put them in order.'
    ]),
  scene(2,'My account','Watson’s notebook',
    'My drawing shows the bed, the bell rope and the small opening in the wall.',
    'Ask for an idea, one fact and one open question. Being unsure is a valid starting point.',[
      'Julia had tried to tell Helen something. We had her last words, but what did they mean?',
      'I wanted to be sure of one thing. Which parts of my story could I prove?'
    ])
];
export const timeline = [
  'I saw a little light at the opening.',
  'I heard a soft, steady sound.',
  'Holmes struck a match as I heard a whistle.',
  'I heard a cry from the next room.'
];
export const prompts = [
  ['I think …',[
    'the danger came from the next room.',
    'someone came in through the closed shutters.',
    'the sound outside explains everything.',
    'I am still unsure about the danger.'
  ]],
  ['One fact I can use is …',[
    'I saw light at the opening between the rooms.',
    'Holmes could not force the shutters open.',
    'I heard a noise like a cat outside.'
  ]],
  ['I still cannot explain …',[
    'what made the whistle.',
    'what Holmes hit with his cane.',
    'why Julia used the word “band”.'
  ]]
];
export const recap = [
  ['I · Helen’s account','Julia heard a whistle on earlier nights. Helen heard a whistle and a noise like metal on the night Julia died. Julia spoke of a “speckled band”.'],
  ['II · Holmes’s research','Under the will, Roylott would lose income if either sister married.'],
  ['III · Our visit','Holmes could not force the shutters. The rope had no wire. The opening led to the next room. We saw a safe, a saucer of milk and a loop on a lash.'],
  ['IV · Holmes’s report','The bed was fixed to the floor. Helen had told Holmes that Julia could smell the doctor’s cigar.'],
  ['IV · My observations','I saw light at the opening. Much later I heard a soft sound. A whistle came as the match lit. I heard a terrible cry after the blows stopped.']
];
export function compare([idea,fact]) {
  if(idea===3)return 'You kept a fact separate from a guess. Watch what happens when the door opens.';
  if(idea===1)return 'The shutter test makes this idea difficult. We saw no one enter through the window.';
  if(idea===2)return 'I heard a sound outside, but I never saw what made it. That sound alone cannot explain the cry.';
  if(fact===0)return 'The light connects the rooms. It supports your idea, but we still do not know what passed between them.';
  if(fact===1)return 'The test makes one way in less likely. It does not show what happened in the next room.';
  return 'The sound outside is real. It does not tell us what happened between the rooms.';
}
