# Chapter III — Approved Script

**Status:** AUTHOR APPROVED – SCRIPT LOCKED
**Approval:** Author, 13 October 2026. Approved scope: the six scenes in order, English dialogue, five detective activities, seven evidence records, and all scene, dialogue, choice, activity, evidence, and grant-event IDs in this document and its linked Chapter III plans. These IDs are a locked content contract for future implementation; they are not runtime integrations. Original B1 adaptation of the 1892 story. No audio or illustration approval.

## S01 — Arrival at Leatherhead

**Locked scene ID:** ch03.s01.arrival-leatherhead

**Watson · ch03.s01.narration.arrival:** The train slowed at Leatherhead. Holmes and I stepped down into the bright spring air. At the station inn, we hired a trap, a small horse-drawn carriage. We drove through quiet Surrey lanes. The wet earth smelled fresh. Holmes sat silent, deep in thought.

**Watson · ch03.s01.narration.house:** Holmes tapped my shoulder and pointed across the fields. A park rose gently towards a group of trees. Between the branches I saw the gray roof and gables of an old house.

**Holmes · ch03.s01.holmes.question:** “Stoke Moran?”
**Driver · ch03.s01.driver.confirm:** “Yes, sir. That is the house of Dr Grimesby Roylott.”
**Watson · ch03.s01.narration.path:** The driver pointed to a stile. Holmes paid him, and the carriage turned back towards Leatherhead. We crossed the stile on foot.
**Driver · ch03.s01.driver.path:** “The footpath over the fields is shorter.”

**Optional interaction · ch03.s01.action.look-across-fields:** “Look across the fields.” Activating it reveals the same narration above; it is not a choice, quiz, or evidence grant.

## S02 — The Old Manor

**Locked scene ID:** ch03.s02.old-manor

**Watson · ch03.s02.narration.meet:** Helen hurried to meet us. She seemed glad to see us.
**Helen · ch03.s02.helen.welcome:** “I have been waiting for you. Dr Roylott has gone to town. He is unlikely to return before evening.”
**Holmes · ch03.s02.holmes.report-threat:** “We met the doctor this morning. He knew you had visited us. He threatened us before he left.”
**Helen · ch03.s02.helen.realizes:** “Then he followed me. He is so cunning that I never know when I am safe from him. What will he say when he returns?”
**Holmes · ch03.s02.holmes.safety:** “You must lock yourself in your room when he returns tonight. If he is violent, Watson and I will help you leave for your aunt's at Harrow. Now, we must make good use of our time. Will you show us the rooms?”

**Watson response choice group · ch03.s02.choice-group.helen-response:** Choose one supportive line. Both are valid; no feedback score or retry.

| Choice ID | Watson | Helen |
|---|---|---|
| ch03.s02.choice.listen | “We will listen, Miss Stoner. Tell us if you feel unsafe.” | “Thank you, Dr Watson. I will.” |
| ch03.s02.choice.stay-near | “We shall stay with you while we are here.” | “That is kind of you. I am ready to show you the house.” |

**Watson · ch03.s02.narration.exterior:** We followed Helen along the lawn. Gray stone rose into a high middle part and two curved wings. One wing was broken and empty. The occupied right-hand block looked newer. Scaffolding stood against an end wall.
**Holmes · ch03.s02.holmes.repairs:** “There seems little need for repairs at that end wall.”
**Helen · ch03.s02.helen.repairs:** “There was none, I believe. I think it was an excuse to move me from my room.”

**Activity · ch03.activity.observe-report**\
**Prompt · ch03.s02.prompt.source:** “Which note keeps the source clear?”

| Choice ID | Watson's note | Feedback |
|---|---|---|
| ch03.s02.source.scaffold | “I can see scaffolding against the wall.” | “Yes. Watson can see the scaffold.” |
| ch03.s02.source.helen-belief | “Helen believes the repairs were an excuse.” | “Yes. That is Helen's belief, not something Watson can see.” |
| ch03.s02.source.proved | “The repairs were certainly a plan to move Helen.” | “We do not know that. Helen believes it, but we have not proved it.” |

The first two are source-accurate notes; selecting either continues. The third gets a gentle correction and unlimited retry. Skip is available; Watson's narration still records both source distinctions. No evidence card is granted.

## S03 — The Three Windows

**Locked scene ID:** ch03.s03.three-windows\
**Vocabulary · ch03.s03.teacher.shutters:** Shutters are solid covers that close over windows.
**Vocabulary · ch03.teacher.stile:** A stile is a set of steps for crossing a fence.
**Vocabulary · ch03.teacher.gables:** Gables are the upper, often triangular, walls at the ends of a roof.
**Vocabulary · ch03.teacher.scaffolding:** Scaffolding is a temporary frame workers use while repairing a building.
**Vocabulary · ch03.teacher.hinges:** Hinges are metal parts that let a door or window open and close.
**Vocabulary · ch03.teacher.hasp:** A hasp is a metal fastening that holds a door or shutter closed.

**Watson · ch03.s03.narration.windows:** Holmes walked slowly along the lawn and studied the windows. Helen showed him the three rooms.
**Holmes · ch03.s03.holmes.map:** “This outer window belongs to the room where you used to sleep. The middle one is your sister's. The one nearest the main house belongs to Dr Roylott?”
**Helen · ch03.s03.helen.map:** “Exactly. I sleep in the middle room now.”
**Locked evidence record / grant event · bedroom-windows / ch03.s03.event.windows:** Record “Three bedroom windows face the lawn.” This is Watson's direct observation after the view is described.
**Locked evidence record / grant event · room-order-report / ch03.s03.event.room-order:** Record Helen's room order as testimony after her confirmation; keep it separate from bedroom-windows.

**Holmes · ch03.s03.holmes.close-shutters:** “Miss Stoner, would you go into your room and close the shutters?”
**Watson · ch03.s03.narration.shutter-test:** Helen went into the middle room and closed its shutters. The window itself remained open. From outside, Holmes examined the closed shutters through the open window. He tried to force them. He checked whether a knife could pass through a gap and lift the bar. Then he examined the hinges with his lens.
**Holmes · ch03.s03.holmes.shutter-result:** “I cannot force them. There is no gap for a knife. These hinges are solid iron, fixed firmly in the stone.”
**Locked evidence record / grant event · julia-room-shutters / ch03.s03.event.shutter-test:** Record the test and result. Do not claim that every possible route was impossible.

**Activity · ch03.activity.map-windows**\
**Prompt · ch03.s03.prompt.room-order:** “From the main house outward, which order did Helen confirm?”

| Choice ID | Watson's answer | Feedback |
|---|---|---|
| ch03.s03.order.roylott-julia-helen | “Roylott, Julia, then Helen's former room.” | “Correct. Helen confirmed this order; it is her testimony.” Continue. |
| ch03.s03.order.helen-julia-roylott | “Helen, Julia, then Roylott.” | “That is the reverse direction. Start at the main house.” Retry. |
| ch03.s03.order.julia-roylott-helen | “Julia, Roylott, then Helen.” | “Roylott's room is nearest the main house.” Retry. |

**Holmes · ch03.s03.holmes.corridor-question:** “The corridor runs along the other side. Are there windows in it?”
**Helen · ch03.s03.helen.corridor:** “Yes, but they are very small. No one could pass through them.”
**Watson · ch03.s03.narration.entry:** A small side door led into the whitewashed corridor. Three bedroom doors opened onto it. Holmes passed the third room without entering. He went to the middle one, where Helen now slept.

**Retry/skip:** Unlimited retry. If Watson skips, Holmes reviews the room order and his shutter test before they enter. Any corresponding record is granted at its narrated source event, not by the answer.

## S04 — Unusual Details

**Locked scene ID:** ch03.s04.unusual-details\
**Vocabulary · ch03.s04.teacher.ventilator:** A ventilator is a small opening that lets air pass between spaces.

**Watson · ch03.s04.narration.room:** The middle room was small, with a low ceiling and a wide fireplace. A narrow bed stood in one corner. Beside it hung a thick bell rope, its tassel lying on the pillow. A small opening sat high in the wall above the rope.
**Holmes · ch03.s04.holmes.rope-question:** “Where does this bell rope lead?”
**Helen · ch03.s04.helen.rope-belief:** “I thought it went to the housekeeper's room. It was put in about two years ago. I never heard Julia use it; we looked after ourselves.”
**Holmes · ch03.s04.holmes.ventilator-date-question:** “And the small opening?”
**Helen · ch03.s04.helen.ventilator-date:** “That was put in about the same time, about two years ago. There were several changes then.”

**Activity · ch03.activity.rope-provenance**\
**Prompt · ch03.s04.prompt.rope-source:** “Helen thinks the rope calls the housekeeper. How should Watson record this?”

| Choice ID | Watson's note | Feedback |
|---|---|---|
| ch03.s04.rope.helen-belief | “As Helen's belief.” | “Correct. She tells us what she thinks the rope does.” Continue. |
| ch03.s04.rope.observation | “As something Watson can see.” | “Watson can see the rope, but not where it leads.” Retry. |
| ch03.s04.rope.verified | “As a fact Holmes has tested.” | “Holmes has not pulled it yet.” Retry. |

**Watson · ch03.s04.narration.rope-test:** Holmes took the rope and pulled it firmly.
**Watson · ch03.s04.watson.no-bell:** “No bell rang.”
**Holmes · ch03.s04.holmes.no-wire:** “It is not attached to any wire. See? It is fixed to a hook just above this opening.”
**Locked evidence record / grant event · julia-room-bell-rope / ch03.s04.event.rope-test:** Record the visible rope and Holmes's no-wire test. Keep Helen's belief and date attributed to her.
**Holmes · ch03.s04.holmes.identifies-opening:** “This small ventilator opens into another room. It is a curious place for one.”
**Locked evidence record / grant event · julia-room-ventilator / ch03.s04.event.identify-opening:** Record the opening and Holmes's identification.

**Watson · ch03.s04.narration.question:** I looked again at the rope and the little opening. I could record what Helen said and what Holmes had tested. I still did not know why they had been put there.

Wrong choices retry without penalty. Skip means continue with the same readable narration and dialogue; it does not imply audio. Both evidence events occur in the story even when an activity is skipped.

## S05 — Roylott's Room

**Locked scene ID:** ch03.s05.roylott-room\
**Vocabulary · ch03.s05.teacher.safe:** A safe is a strong locked box or cupboard for keeping valuable things.\
**Vocabulary · ch03.s05.teacher.lash:** A lash is the long, flexible end of a whip.

**Watson · ch03.s05.narration.enter:** Dr Roylott's room was larger than Helen's, but plainly furnished. Holmes walked around, looking carefully at each thing.

### The safe and saucer

**Watson · ch03.s05.narration.safe:** Holmes tapped the large iron safe.
**Holmes · ch03.s05.holmes.safe-question:** “What is kept in here?”
**Helen · ch03.s05.helen.safe-report:** “My stepfather's business papers.”
**Holmes · ch03.s05.holmes.safe-followup:** “You have seen inside, then?”
**Helen · ch03.s05.helen.safe-memory:** “Only once, years ago. It was full of papers.”
**Holmes · ch03.s05.holmes.cat-in-safe:** “There is no cat in it, for example?”
**Helen · ch03.s05.helen.cat-in-safe:** “No. What a strange idea!”
**Holmes · ch03.s05.holmes.milk-notice:** “Well, look at this.”
**Watson · ch03.s05.narration.milk:** Holmes lifted a small saucer of milk from the top of the safe.
**Helen · ch03.s05.helen.animals:** “No, we don't keep a cat. But Dr Roylott has a cheetah and a baboon.”
**Locked evidence record / grant event · roylott-room-milk-saucer / ch03.s05.event.milk:** Record only “A small saucer of milk stands on the iron safe.” Helen's report about animals is not part of this observation.

### The chair and lash

**Holmes · ch03.s05.holmes.chair-intro:** “There is one point I wish to settle.”
**Watson · ch03.s05.narration.chair:** Holmes crouched before a plain wooden chair and examined its seat with great care.
**Holmes · ch03.s05.holmes.chair-result:** “Thank you. That is quite settled.”
**Watson · ch03.s05.narration.chair-limit:** Holmes put away his lens. He did not tell me what he had found.
**Holmes · ch03.s05.holmes.notice-lash:** “Hello! Here is something interesting.”
**Watson · ch03.s05.narration.lash:** A small dog-lash hung from the corner of the bed. Its end was curled and tied into a loop of whip-cord.
**Holmes · ch03.s05.holmes.ask-lash:** “What do you make of that, Watson?”
**Watson · ch03.s05.watson.lash-answer:** “It is an ordinary lash. But I do not know why it is tied.”
**Locked evidence record / grant event · roylott-room-looped-lash / ch03.s05.event.lash:** Record the neutral description of the visible lash and loop.
**Activity · ch03.activity.record-objects**\
**Prompt · ch03.s05.prompt.objects:** “Which note stays with what Watson has seen?”

| Choice ID | Watson's note | Feedback |
|---|---|---|
| ch03.s05.objects.neutral | “Milk is on the safe. A tied lash hangs by the bed. I do not know their purpose.” | “Correct. These are visible details; their purpose is still unknown.” Continue. |
| ch03.s05.objects.animal | “An animal drank the milk and used the lash.” | “We did not see an animal do either thing.” Retry. |
| ch03.s05.objects.solution | “These objects explain Julia's death.” | “Watson cannot conclude that from what he has seen.” Retry. |

**Retry/skip:** Unlimited retry. If skipped, Watson's narration still records each object at its source event. Helen's memory of papers is testimony; the safe is not opened. Holmes's chair result remains unknown to Watson. No purpose of an object is disclosed.

**Holmes · ch03.s05.holmes.leave:** “I think I have seen enough, Miss Stoner. With your permission, let us walk out upon the lawn.”

## S06 — Before Nightfall

**Locked scene ID:** ch03.s06.before-nightfall

**Watson · ch03.s06.narration.lawn:** Holmes, Helen and I walked several times along the lawn. Holmes was silent. At last he turned to Helen.
**Holmes · ch03.s06.holmes.advice:** “It is very important that you follow my advice. This matter is serious.”
**Helen · ch03.s06.helen.agrees:** “I will do so.”
**Holmes · ch03.s06.holmes.crown-question:** “Is that the Crown Inn?”
**Helen · ch03.s06.helen.crown:** “Yes, it is.”
**Holmes · ch03.s06.holmes.window-visible-question:** “Can you see your windows from there?”
**Helen · ch03.s06.helen.window-visible:** “Certainly.”
**Holmes · ch03.s06.holmes.plan:** “When Dr Roylott returns, stay in your room and say you have a headache. When you hear him go to his room for the night, open your shutters, lift the hasp, and put your lamp in the middle window. We shall see it from the Crown. Then take what you need and move quietly to the room you used to occupy. You can stay there for one night.”
**Helen · ch03.s06.helen.move:** “Yes. I can manage there for one night.”
**Holmes · ch03.s06.holmes.watch-plan:** “Watson and I shall spend the night in your present room. We shall investigate the noise that has disturbed you.”
**Helen · ch03.s06.helen.ask-cause:** “You have already made up your mind, Mr Holmes. Please tell me what caused Julia's death.”
**Holmes · ch03.s06.holmes.withhold:** “I would rather have clearer proof before I speak.”
**Watson · ch03.s06.narration.crown:** Holmes and I found a bedroom and sitting room at the Crown. From an upper window we could see the gate and the occupied wing of Stoke Moran.

**Activity · ch03.activity.question-to-carry**\
**Prompt · ch03.s06.prompt.question:** “What question should Watson carry into the night?”

All choices are valid; this is a reflective choice, not a right/wrong test. The selection adds no evidence and does not change the plan.

| Choice ID | Watson's question | Holmes's reply |
|---|---|---|
| ch03.s06.question.signal | “How will we know when Helen is ready?” | “The lamp in the middle window will be our signal.” |
| ch03.s06.question.rooms | “What should I remember about the rooms?” | “Helen moves to her former room. We shall keep watch in the middle one.” |
| ch03.s06.question.unknown | “What do we still need to verify?” | “That, Watson, is what the night may tell us.” |

**Retry/skip:** There is no wrong answer. Watson may change the question or skip it. Each response is brief; none hints at the cause of Julia's death or an object's purpose. Chapter III ends before the night watch.

## Locked ID register

Scene IDs: ch03.s01.arrival-leatherhead; ch03.s02.old-manor; ch03.s03.three-windows; ch03.s04.unusual-details; ch03.s05.roylott-room; ch03.s06.before-nightfall.

Activity IDs (five): ch03.activity.observe-report; ch03.activity.map-windows; ch03.activity.rope-provenance; ch03.activity.record-objects; ch03.activity.question-to-carry.

The S02 response choice group is ch03.s02.choice-group.helen-response with choices ch03.s02.choice.listen and ch03.s02.choice.stay-near; it is story dialogue, not an activity. Remaining choice IDs appear in the five activity tables. All scene, dialogue, choice, activity, evidence, and grant-event IDs in this script are locked content contracts and are listed consistently in the Chapter III plans. They are not runtime integrations.
