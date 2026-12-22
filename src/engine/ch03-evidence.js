import { acquireEvidence } from './state.js';
import { chapterThree } from '../content/ch03.js';

const eventsById = new Map(chapterThree.evidenceEvents.map(event => [event.id, event]));

// Production renderer contract: call only after its corresponding story block
// has been appended. Preview rendering remains isolated and must not call this.
export function dispatchChapterThreeEvidence(state, eventId) {
  const event = eventsById.get(eventId);
  if (!event || event.trigger !== 'after-story-event') return state;
  const contract = chapterThree.evidenceContracts[event.evidenceId];
  if (!contract || contract.revealWhen !== event.id || contract.sourceSceneId !== state?.sceneId) return state;
  return acquireEvidence(state, event.evidenceId, event.id);
}
