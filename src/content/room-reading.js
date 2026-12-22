import { chapterThree } from './ch03.js';

// The ID names the original recording block. Only the marked span is quoted.
export const roomReading = {
  id: 'ch03.s04.reading',
  scene: 'ch03.s04.unusual-details',
  after: 'ch03.s04.narration.question',
  question: 'What makes you doubt that the rope calls the housekeeper?',
  evidence: ['julia-room-bell-rope', 'julia-room-ventilator'],
  hints: [
    'What changed my mind?',
    'I’ll read the lines just after Holmes pulled the rope.',
    'What did I hear? What did Holmes check?',
    'I’ll compare Helen’s idea with the result. I can choose a line about the sound or the wire.'
  ],
  segments: [
    { id:'ch03.s04.helen.rope-belief', quote:"I thought it went to the housekeeper's room.",
      kind:'Helen’s idea', reply:'That was Helen’s idea. What happened when Holmes tried it?' },
    { id:'ch03.s04.narration.rope-test', quote:'Holmes took the rope and pulled it firmly.',
      kind:'The action', reply:'You found the test. What happened next?' },
    { id:'ch03.s04.watson.no-bell', quote:'No bell rang.', accepted:true,
      kind:'What Watson heard', reply:'Yes. What did Holmes do just before this?' },
    { id:'ch03.s04.holmes.no-wire', quote:'It is not attached to any wire.', accepted:true,
      kind:'What Holmes checked', reply:'Yes. Does that tell us what the rope is for?' }
  ],
  relations: ['supports my idea', 'makes me doubt my idea', 'leaves a question'],
  fields: {
    first:'I thought …', observed:'I noticed …', idea:'Now I think …',
    reason:'I think so because …', question:'I still don’t know …'
  },
  blocks:[...chapterThree.story.s04Opening, ...chapterThree.story.s04Inspection]
};

export function readingStage(checkpoint) {
  const pos = chapterThree.sceneIds.indexOf(checkpoint.sceneId);
  const target = chapterThree.sceneIds.indexOf(roomReading.scene);
  if (pos < target) return 0;
  if (pos === target && checkpoint.resume.phaseIndex === 0) return 1;
  const status = checkpoint.activityState['ch03.activity.rope-provenance']?.status;
  if (!['accepted','skipped'].includes(status)) return 0;
  return pos > target || checkpoint.resume.lastCompletedStoryBlockId === roomReading.after ? 2 : 0;
}
