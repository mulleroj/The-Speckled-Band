import { storyBlocks } from '../audio/ch01.js';
import { chapterTwo, chapterTwoDialogueIds } from './ch02.js';
import { chapterThree } from './ch03.js';
import { nightWatch } from './ch04.js';

import { whistleAnswer } from './whistle-answer.js';

const speech = (group,id) => chapterThree.story[group].find(line=>line.id===id);
const money = chapterTwo.story.s05Opening[3];
const line = (block, fragment, label, feedback) => ({
  block, fragment, label, feedback, id:block.id
});
const account = {id:'ch01.testimony.whistle',speaker:'Helen',text:whistleAnswer.transcript,audio:whistleAnswer.audio};
const moneyBlock = {...money,id:chapterTwoDialogueIds[money.text]};
export const wordHelp = {
  1:'An account is what someone tells us about an event. Earlier means before that time.',
  2:'Income is money you get. A will is a paper that says who gets money or property after someone dies.',
  3:'A safe is a strong box with a lock. A saucer is a small plate for a cup.',
  4:'A steady sound stays the same. A match is a small stick used to start a fire.'
};
export const activities = {
  1:{
    title:'Who heard the whistle?', origin:'I · Helen’s account',
    intro:'Who heard the sound and when? Match each line, then keep the lines you need.',
    options:['Julia on earlier nights','Helen on the night Julia died','Helen last night'],
    lines:[
      line(storyBlocks('testimony')[2],'Last night,','Helen last night','Helen says she was in Julia’s old room last night.'),
      line(account,'Julia told me','Julia on earlier nights','Helen tells us what Julia heard. We hear Helen’s voice.'),
      line(storyBlocks('closing')[1],'On the night Julia died,','Helen on the night Julia died','Helen says she heard two sounds that night. What could she be sure of?')
    ],
    hint:['Who is speaking?', 'Read the first words of each line.', 'Who does “I” mean?', 'Look for “Julia told me” and the two different nights.'],
    idea:'What might I hear at the house?', question:'What should I ask Helen?',
    guide:'Listening and comparing · 3 minutes. In pairs, one reader names the listener and one finds the time. Support: circle “I”. Challenge: does the same sound mean the same cause?',
    key:'Helen last night, Julia on earlier nights, then Helen on the night Julia died. The second account comes through Helen. Match all three for this task. In Doyle’s story Helen says the storm made it hard to be sure of the sounds.'
  },
  2:{
    title:'The blue sheet', origin:'II · The Price of Marriage',
    intro:'What might change if a daughter marries? Mark the words that give the condition and the amount.',
    lines:[
      line({...chapterTwo.story.s05Opening[1],id:chapterTwoDialogueIds[chapterTwo.story.s05Opening[1].text]},
        'I have seen the will of Helen’s mother.',null,'This tells us how Holmes got his information. Which line gives a number?'),
      line(moneyBlock,'If a daughter marries, she may receive two hundred and fifty pounds a year.',true,'Yes. The payment depends on a marriage. Does that prove a crime?'),
      line({...chapterTwo.story.s05AfterAttempt[0],id:chapterTwoDialogueIds[chapterTwo.story.s05AfterAttempt[0].text]},
        'Either marriage would reduce what he controls.',null,'That is the effect. Which words tell us the amount?')
    ],
    hint:['What has Holmes checked?', 'Find the two amounts.', 'Look for the condition.', 'Read the sentence starting with “If”.'],
    idea:'Why might Roylott want to stop a marriage?', question:'What do the figures fail to prove?',
    guide:'Scanning and inference · 2 minutes. Give the sheet a title. Ask a partner to find the condition. Support: look for “if”. Challenge: what evidence is still missing?',
    key:'Holmes puts the yearly income at about £750. A daughter may receive £250 a year if she marries. Accept “He could lose money”. This is reported research and a possible motive. It cannot prove who caused Julia’s death.'
  },
  3:{
    title:'Then and now', origin:'III · Dr Roylott’s room',
    intro:'Helen remembers the safe. Which underlined words limit what she can tell us about it today?',
    lines:[
      line(speech('s05Opening','ch03.s05.helen.safe-report'),"My stepfather's business papers.",null,'This is her answer. When did she last look?'),
      line(speech('s05Opening','ch03.s05.helen.safe-memory'),'Only once, years ago.',true,'Yes. Her memory tells us about the past. The safe is closed today.'),
      line(speech('s05Opening','ch03.s05.narration.milk'),'a small saucer of milk',null,'Watson can see what is on top. Can he see inside?')
    ],
    hint:['Can Watson see inside?', 'Read Helen’s second answer.', 'Look for a time word.', 'How often did she look, and how long ago?'],
    idea:'What could have changed since then?', question:'What would I need to check?',
    guide:'Critical reading · 2 minutes. Compare a memory with an observation. Support: draw a line from then to now. Challenge: can a true memory lead to a bad guess?',
    key:'“Only once, years ago” limits frequency and time. Papers were there then. The saucer is on top now. Accept “We cannot tell what is inside.”'
  },
  4:{
    title:'In the dark', origin:'IV · The match',
    intro:'Listen again or read. Choose two underlined lines. What did Watson hear? What could he not see?',
    lines:[
      line(nightWatch[4].blocks[2],'a very soft, steady sound',null,'That is an earlier sound. Return to the moment of the match.'),
      line(nightWatch[5].blocks[0],'As he struck a match, I heard a low, clear whistle.',true,'Yes. These events happened together.'),
      line(nightWatch[5].blocks[2],'I could not see what he was hitting.',true,'Yes. Seeing the cane is different from seeing its target.')
    ],
    hint:['What changed in the dark?', 'Read the first and third lines about the match.', 'Find “as” and “but”.', 'One line names a sound. Another says what I could not see.'],
    idea:'What might explain the sound?', question:'What must I check before I decide?',
    guide:'Listening and sequencing · 3 minutes. In pairs, finish “I heard … but I couldn’t see …”. Support: replay or read. Challenge: does “as” tell us a cause?',
    key:'The whistle and the match came together. Watson saw Holmes and the cane, but could not see the target. Accept a cautious account that keeps the earlier sound separate.'
  }
};
export const signalPlan = speech('s06Opening','ch03.s06.holmes.plan');
export const signalSeen = nightWatch[2].blocks[0];
export const sourceLines = Object.values(activities).flatMap(a=>a.lines);
export const relationNames = ['supports my idea','makes me doubt my idea','leaves a question'];
export const classes = ['Confirmed evidence','Possible evidence','Unverified information','Irrelevant information'];
export const reportFields = {
  who:'Who might be responsible?',why:'What might the motive be? (Why do it?)',how:'How could it have happened?',
  support:'Which details support my idea?',misleading:'Which clue may have led me the wrong way?',question:'What is still uncertain?'
};
