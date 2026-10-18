const block = (id, type, speaker, text) => Object.freeze({ id, type, ...(speaker ? { speaker } : {}), text });
const p = (id, text) => block(id, 'p', null, text);
const line = (id, speaker, text) => block(id, 'line', speaker.toUpperCase(), text);
const freeze = value => Object.freeze(value);

export const chapterThreeSceneIds = freeze([
  'ch03.s01.arrival-leatherhead',
  'ch03.s02.old-manor',
  'ch03.s03.three-windows',
  'ch03.s04.unusual-details',
  'ch03.s05.roylott-room',
  'ch03.s06.before-nightfall'
]);

const [s01, s02, s03, s04, s05, s06] = chapterThreeSceneIds;

export const chapterThree = freeze({
  id: 'ch03',
  title: 'The House of Secrets',
  entrySceneId: s01,
  sceneIds: chapterThreeSceneIds,
  scenes: freeze({
    [s01]: freeze({ id: s01, chapterId: 'ch03', type: 'story', title: 'Arrival at Leatherhead', next: s02, optionalInteractionId: 'ch03.s01.action.look-across-fields' }),
    [s02]: freeze({ id: s02, chapterId: 'ch03', type: 'story', title: 'The Old Manor', next: s03, dialogueChoiceGroupId: 'ch03.s02.choice-group.helen-response', activityId: 'ch03.activity.observe-report' }),
    [s03]: freeze({ id: s03, chapterId: 'ch03', type: 'story', title: 'The Three Windows', next: s04, activityId: 'ch03.activity.map-windows' }),
    [s04]: freeze({ id: s04, chapterId: 'ch03', type: 'story', title: 'Unusual Details', next: s05, activityId: 'ch03.activity.rope-provenance' }),
    [s05]: freeze({ id: s05, chapterId: 'ch03', type: 'story', title: "Roylott's Room", next: s06, activityId: 'ch03.activity.record-objects' }),
    [s06]: freeze({ id: s06, chapterId: 'ch03', type: 'story', title: 'Before Nightfall', next: null, activityId: 'ch03.activity.question-to-carry', completeChapter: true })
  }),
  story: freeze({
    s01Opening: freeze([
      p('ch03.s01.narration.arrival', 'The train slowed at Leatherhead. Holmes and I stepped down into the bright spring air. At the station inn, we hired a trap, a small horse-drawn carriage. We drove through quiet Surrey lanes. The wet earth smelled fresh. Holmes sat silent, deep in thought.'),
      p('ch03.s01.narration.house', 'Holmes tapped my shoulder and pointed across the fields. A park rose gently towards a group of trees. Between the branches I saw the gray roof and gables of an old house.')
    ]),
    s01Arrival: freeze([
      line('ch03.s01.holmes.question', 'Holmes', '“Stoke Moran?”'),
      line('ch03.s01.driver.confirm', 'Driver', '“Yes, sir. That is the house of Dr Grimesby Roylott.”'),
      p('ch03.s01.narration.path', 'The driver pointed to a stile. Holmes paid him, and the carriage turned back towards Leatherhead. We crossed the stile on foot.'),
      line('ch03.s01.driver.path', 'Driver', '“The footpath over the fields is shorter.”')
    ]),
    s02Opening: freeze([
      p('ch03.s02.narration.meet', 'Helen hurried to meet us. She seemed glad to see us.'),
      line('ch03.s02.helen.welcome', 'Helen', '“I have been waiting for you. Dr Roylott has gone to town. He is unlikely to return before evening.”'),
      line('ch03.s02.holmes.report-threat', 'Holmes', '“We met the doctor this morning. He knew you had visited us. He threatened us before he left.”'),
      line('ch03.s02.helen.realizes', 'Helen', '“Then he followed me. He is so cunning that I never know when I am safe from him. What will he say when he returns?”'),
      line('ch03.s02.holmes.safety', 'Holmes', "“You must lock yourself in your room when he returns tonight. If he is violent, Watson and I will help you leave for your aunt's at Harrow. Now, we must make good use of our time. Will you show us the rooms?”")
    ]),
    s02Exterior: freeze([
      p('ch03.s02.narration.exterior', 'We followed Helen along the lawn. Gray stone rose into a high middle part and two curved wings. One wing was broken and empty. The occupied right-hand block looked newer. Scaffolding stood against an end wall.'),
      line('ch03.s02.holmes.repairs', 'Holmes', '“There seems little need for repairs at that end wall.”'),
      line('ch03.s02.helen.repairs', 'Helen', '“There was none, I believe. I think it was an excuse to move me from my room.”')
    ]),
    s03Opening: freeze([
      p('ch03.s03.narration.windows', 'Holmes walked slowly along the lawn and studied the windows. Helen showed him the three rooms.'),
      line('ch03.s03.holmes.map', 'Holmes', '“This outer window belongs to the room where you used to sleep. The middle one is your sister\'s. The one nearest the main house belongs to Dr Roylott?”'),
      line('ch03.s03.helen.map', 'Helen', '“Exactly. I sleep in the middle room now.”'),
      line('ch03.s03.holmes.close-shutters', 'Holmes', '“Miss Stoner, would you go into your room and close the shutters?”'),
      p('ch03.s03.narration.shutter-test', 'Helen went into the middle room and closed its shutters. The window itself remained open. From outside, Holmes examined the closed shutters through the open window. He tried to force them. He checked whether a knife could pass through a gap and lift the bar. Then he examined the hinges with his lens.'),
      line('ch03.s03.holmes.shutter-result', 'Holmes', '“I cannot force them. There is no gap for a knife. These hinges are solid iron, fixed firmly in the stone.”')
    ]),
    s03Corridor: freeze([
      line('ch03.s03.holmes.corridor-question', 'Holmes', '“The corridor runs along the other side. Are there windows in it?”'),
      line('ch03.s03.helen.corridor', 'Helen', '“Yes, but they are very small. No one could pass through them.”'),
      p('ch03.s03.narration.entry', 'A small side door led into the whitewashed corridor. Three bedroom doors opened onto it. Holmes passed the third room without entering. He went to the middle one, where Helen now slept.')
    ]),
    s04Opening: freeze([
      p('ch03.s04.narration.room', 'The middle room was small, with a low ceiling and a wide fireplace. A narrow bed stood in one corner. Beside it hung a thick bell rope, its tassel lying on the pillow. A small opening sat high in the wall above the rope.'),
      line('ch03.s04.holmes.rope-question', 'Holmes', '“Where does this bell rope lead?”'),
      line('ch03.s04.helen.rope-belief', 'Helen', '“I thought it went to the housekeeper\'s room. It was put in about two years ago. I never heard Julia use it; we looked after ourselves.”'),
      line('ch03.s04.holmes.ventilator-date-question', 'Holmes', '“And the small opening?”'),
      line('ch03.s04.helen.ventilator-date', 'Helen', '“That was put in about the same time, about two years ago. There were several changes then.”')
    ]),
    s04Inspection: freeze([
      p('ch03.s04.narration.rope-test', 'Holmes took the rope and pulled it firmly.'),
      line('ch03.s04.watson.no-bell', 'Watson', '“No bell rang.”'),
      line('ch03.s04.holmes.no-wire', 'Holmes', '“It is not attached to any wire. See? It is fixed to a hook just above this opening.”'),
      line('ch03.s04.holmes.identifies-opening', 'Holmes', '“This small ventilator opens into another room. It is a curious place for one.”'),
      p('ch03.s04.narration.question', 'I looked again at the rope and the little opening. I could record what Helen said and what Holmes had tested. I still did not know why they had been put there.')
    ]),
    s05Opening: freeze([
      p('ch03.s05.narration.enter', "Dr Roylott's room was larger than Helen's, but plainly furnished. Holmes walked around, looking carefully at each thing."),
      p('ch03.s05.narration.safe', 'Holmes tapped the large iron safe.'),
      line('ch03.s05.holmes.safe-question', 'Holmes', '“What is kept in here?”'),
      line('ch03.s05.helen.safe-report', 'Helen', '“My stepfather\'s business papers.”'),
      line('ch03.s05.holmes.safe-followup', 'Holmes', '“You have seen inside, then?”'),
      line('ch03.s05.helen.safe-memory', 'Helen', '“Only once, years ago. It was full of papers.”'),
      line('ch03.s05.holmes.cat-in-safe', 'Holmes', '“There is no cat in it, for example?”'),
      line('ch03.s05.helen.cat-in-safe', 'Helen', '“No. What a strange idea!”'),
      line('ch03.s05.holmes.milk-notice', 'Holmes', '“Well, look at this.”'),
      p('ch03.s05.narration.milk', 'Holmes lifted a small saucer of milk from the top of the safe.'),
      line('ch03.s05.helen.animals', 'Helen', "“No, we don't keep a cat. But Dr Roylott has a cheetah and a baboon.”"),
      line('ch03.s05.holmes.chair-intro', 'Holmes', '“There is one point I wish to settle.”'),
      p('ch03.s05.narration.chair', 'Holmes crouched before a plain wooden chair and examined its seat with great care.'),
      line('ch03.s05.holmes.chair-result', 'Holmes', '“Thank you. That is quite settled.”'),
      p('ch03.s05.narration.chair-limit', 'Holmes put away his lens. He did not tell me what he had found.'),
      line('ch03.s05.holmes.notice-lash', 'Holmes', '“Hello! Here is something interesting.”'),
      p('ch03.s05.narration.lash', 'A small dog-lash hung from the corner of the bed. Its end was curled and tied into a loop of whip-cord.'),
      line('ch03.s05.holmes.ask-lash', 'Holmes', '“What do you make of that, Watson?”'),
      line('ch03.s05.watson.lash-answer', 'Watson', '“It is an ordinary lash. But I do not know why it is tied.”')
    ]),
    s05Exit: freeze([
      line('ch03.s05.holmes.leave', 'Holmes', '“I think I have seen enough, Miss Stoner. With your permission, let us walk out upon the lawn.”')
    ]),
    s06Opening: freeze([
      p('ch03.s06.narration.lawn', 'Holmes, Helen and I walked several times along the lawn. Holmes was silent. At last he turned to Helen.'),
      line('ch03.s06.holmes.advice', 'Holmes', '“It is very important that you follow my advice. This matter is serious.”'),
      line('ch03.s06.helen.agrees', 'Helen', '“I will do so.”'),
      line('ch03.s06.holmes.crown-question', 'Holmes', '“Is that the Crown Inn?”'),
      line('ch03.s06.helen.crown', 'Helen', '“Yes, it is.”'),
      line('ch03.s06.holmes.window-visible-question', 'Holmes', '“Can you see your windows from there?”'),
      line('ch03.s06.helen.window-visible', 'Helen', '“Certainly.”'),
      line('ch03.s06.holmes.plan', 'Holmes', '“When Dr Roylott returns, stay in your room and say you have a headache. When you hear him go to his room for the night, open your shutters, lift the hasp, and put your lamp in the middle window. We shall see it from the Crown. Then take what you need and move quietly to the room you used to occupy. You can stay there for one night.”'),
      line('ch03.s06.helen.move', 'Helen', '“Yes. I can manage there for one night.”'),
      line('ch03.s06.holmes.watch-plan', 'Holmes', '“Watson and I shall spend the night in your present room. We shall investigate the noise that has disturbed you.”'),
      line('ch03.s06.helen.ask-cause', 'Helen', '“You have already made up your mind, Mr Holmes. Please tell me what caused Julia\'s death.”'),
      line('ch03.s06.holmes.withhold', 'Holmes', '“I would rather have clearer proof before I speak.”'),
      p('ch03.s06.narration.crown', 'Holmes and I found a bedroom and sitting room at the Crown. From an upper window we could see the gate and the occupied wing of Stoke Moran.')
    ])
  }),
  optionalInteractions: freeze({
    'ch03.s01.action.look-across-fields': freeze({ sceneId: s01, afterStoryBlockId: 'ch03.s01.narration.house', label: 'Look across the fields.', revealsBlockIds: freeze(['ch03.s01.narration.house']), kind: 'optional-look', grantsEvidence: false })
  }),
  dialogueChoiceGroups: freeze({
    'ch03.s02.choice-group.helen-response': freeze({
      sceneId: s02,
      afterStoryBlockId: 'ch03.s02.holmes.safety',
      choices: freeze([
        freeze({ id: 'ch03.s02.choice.listen', text: '“We will listen, Miss Stoner. Tell us if you feel unsafe.”', reply: '“Thank you, Dr Watson. I will.”' }),
        freeze({ id: 'ch03.s02.choice.stay-near', text: '“We shall stay with you while we are here.”', reply: '“That is kind of you. I am ready to show you the house.”' })
      ]),
      outcome: 'both-valid-no-score-or-retry'
    })
  }),
  teacherVocabulary: freeze({
    'ch03.s03.teacher.shutters': 'Shutters are solid covers that close over windows.',
    'ch03.teacher.stile': 'A stile is a set of steps for crossing a fence.',
    'ch03.teacher.gables': 'Gables are the upper, often triangular, walls at the ends of a roof.',
    'ch03.teacher.scaffolding': 'Scaffolding is a temporary frame workers use while repairing a building.',
    'ch03.teacher.hinges': 'Hinges are metal parts that let a door or window open and close.',
    'ch03.teacher.hasp': 'A hasp is a metal fastening that holds a door or shutter closed.',
    'ch03.s04.teacher.ventilator': 'A ventilator is a small opening that lets air pass between spaces.',
    'ch03.s05.teacher.safe': 'A safe is a strong locked box or cupboard for keeping valuable things.',
    'ch03.s05.teacher.lash': 'A lash is the long, flexible end of a whip.'
  }),
  activities: freeze({
    'ch03.activity.observe-report': freeze({
      id: 'ch03.activity.observe-report', sceneId: s02, afterStoryBlockId: 'ch03.s02.helen.repairs', promptId: 'ch03.s02.prompt.source', prompt: '“Which note keeps the source clear?”', skipAllowed: true, retry: 'unlimited',
      choices: freeze([
        freeze({ id: 'ch03.s02.source.scaffold', text: '“I can see scaffolding against the wall.”', feedback: '“Yes. Watson can see the scaffold.”', accepted: true, continues: true }),
        freeze({ id: 'ch03.s02.source.helen-belief', text: '“Helen believes the repairs were an excuse.”', feedback: '“Yes. That is Helen\'s belief, not something Watson can see.”', accepted: true, continues: true }),
        freeze({ id: 'ch03.s02.source.proved', text: '“The repairs were certainly a plan to move Helen.”', feedback: '“We do not know that. Helen believes it, but we have not proved it.”', accepted: false, retry: true })
      ]),
      skipOutcome: 'Full narration still records the scaffold as visible and Helen’s explanation as her belief.'
    }),
    'ch03.activity.map-windows': freeze({
      id: 'ch03.activity.map-windows', sceneId: s03, afterStoryBlockId: 'ch03.s03.holmes.shutter-result', promptId: 'ch03.s03.prompt.room-order', prompt: '“From the main house outward, which order did Helen confirm?”', skipAllowed: true, retry: 'unlimited',
      choices: freeze([
        freeze({ id: 'ch03.s03.order.roylott-julia-helen', text: '“Roylott, Julia, then Helen\'s former room.”', feedback: '“Correct. Helen confirmed this order; it is her testimony.”', resultLabel: 'Continue.', accepted: true, continues: true }),
        freeze({ id: 'ch03.s03.order.helen-julia-roylott', text: '“Helen, Julia, then Roylott.”', feedback: '“That is the reverse direction. Start at the main house.”', resultLabel: 'Retry.', accepted: false, retry: true }),
        freeze({ id: 'ch03.s03.order.julia-roylott-helen', text: '“Julia, Roylott, then Helen.”', feedback: '“Roylott\'s room is nearest the main house.”', resultLabel: 'Retry.', accepted: false, retry: true })
      ]),
      skipOutcome: 'Holmes reviews Helen’s room order and his shutter test before they enter.'
    }),
    'ch03.activity.rope-provenance': freeze({
      id: 'ch03.activity.rope-provenance', sceneId: s04, afterStoryBlockId: 'ch03.s04.helen.ventilator-date', promptId: 'ch03.s04.prompt.rope-source', prompt: '“Helen thinks the rope calls the housekeeper. How should Watson record this?”', skipAllowed: true, retry: 'unlimited',
      choices: freeze([
        freeze({ id: 'ch03.s04.rope.helen-belief', text: '“As Helen\'s belief.”', feedback: '“Correct. She tells us what she thinks the rope does.”', resultLabel: 'Continue.', accepted: true, continues: true }),
        freeze({ id: 'ch03.s04.rope.observation', text: '“As something Watson can see.”', feedback: '“Watson can see the rope, but not where it leads.”', resultLabel: 'Retry.', accepted: false, retry: true }),
        freeze({ id: 'ch03.s04.rope.verified', text: '“As a fact Holmes has tested.”', feedback: '“Holmes has not pulled it yet.”', resultLabel: 'Retry.', accepted: false, retry: true })
      ]),
      skipOutcome: 'Continue through the same readable narration and dialogue; both evidence events occur at their narrated source events.'
    }),
    'ch03.activity.record-objects': freeze({
      id: 'ch03.activity.record-objects', sceneId: s05, afterStoryBlockId: 'ch03.s05.watson.lash-answer', promptId: 'ch03.s05.prompt.objects', prompt: '“Which note stays with what Watson has seen?”', skipAllowed: true, retry: 'unlimited',
      choices: freeze([
        freeze({ id: 'ch03.s05.objects.neutral', text: '“Milk is on the safe. A tied lash hangs by the bed. I do not know their purpose.”', feedback: '“Correct. These are visible details; their purpose is still unknown.”', resultLabel: 'Continue.', accepted: true, continues: true }),
        freeze({ id: 'ch03.s05.objects.animal', text: '“An animal drank the milk and used the lash.”', feedback: '“We did not see an animal do either thing.”', resultLabel: 'Retry.', accepted: false, retry: true }),
        freeze({ id: 'ch03.s05.objects.solution', text: '“These objects explain Julia\'s death.”', feedback: '“Watson cannot conclude that from what he has seen.”', resultLabel: 'Retry.', accepted: false, retry: true })
      ]),
      skipOutcome: 'Watson’s narration still records each object at its source event; the safe stays closed, Holmes’s chair result stays unknown, and no object purpose is disclosed.'
    }),
    'ch03.activity.question-to-carry': freeze({
      id: 'ch03.activity.question-to-carry', sceneId: s06, afterStoryBlockId: 'ch03.s06.narration.crown', promptId: 'ch03.s06.prompt.question', prompt: '“What question should Watson carry into the night?”', skipAllowed: true, retry: 'none', revisable: true,
      choices: freeze([
        freeze({ id: 'ch03.s06.question.signal', text: '“How will we know when Helen is ready?”', reply: '“The lamp in the middle window will be our signal.”', accepted: true }),
        freeze({ id: 'ch03.s06.question.rooms', text: '“What should I remember about the rooms?”', reply: '“Helen moves to her former room. We shall keep watch in the middle one.”', accepted: true }),
        freeze({ id: 'ch03.s06.question.unknown', text: '“What do we still need to verify?”', reply: '“That, Watson, is what the night may tell us.”', accepted: true })
      ]),
      skipOutcome: 'No evidence is added and the plan does not change; Chapter III ends before the night watch.'
    })
  }),
  evidenceContracts: freeze({
    'bedroom-windows': freeze({ id: 'bedroom-windows', kind: 'observation', boardType: 'observation', sourceClassifications: freeze(['watson-observation']), chapterId: 'ch03', sourceSceneId: s03, description: 'Three bedroom windows face the lawn.', revealWhen: 'ch03.s03.event.windows', restrictions: 'Direct observation after the view is described.' }),
    'room-order-report': freeze({ id: 'room-order-report', kind: 'reported', boardType: 'testimony', sourceClassifications: freeze(['helen-testimony']), chapterId: 'ch03', sourceSceneId: s03, description: "Helen identifies the room order from the main house outward: Dr Roylott, Julia, Helen's former room.", revealWhen: 'ch03.s03.event.room-order', restrictions: 'Keep separate from bedroom-windows.' }),
    'julia-room-shutters': freeze({ id: 'julia-room-shutters', kind: 'observation', boardType: 'observation', sourceClassifications: freeze(['holmes-test']), chapterId: 'ch03', sourceSceneId: s03, description: 'Holmes tests the closed shutters and cannot force them. Their iron hinges are fixed firmly in the stone.', revealWhen: 'ch03.s03.event.shutter-test', restrictions: 'Does not prove every route was impossible.' }),
    'julia-room-bell-rope': freeze({ id: 'julia-room-bell-rope', kind: 'observation', boardType: 'observation', sourceClassifications: freeze(['watson-observation', 'holmes-test']), chapterId: 'ch03', sourceSceneId: s04, description: 'A bell rope hangs beside the bed. Holmes pulls it and finds it is not attached to a wire.', revealWhen: 'ch03.s04.event.rope-test', restrictions: "Helen's belief and date remain attributed dialogue, not Watson's observation." }),
    'julia-room-ventilator': freeze({ id: 'julia-room-ventilator', kind: 'observation', boardType: 'observation', sourceClassifications: freeze(['watson-observation', 'holmes-identification']), chapterId: 'ch03', sourceSceneId: s04, description: 'A small opening above the rope leads into another room, as Holmes shows us.', revealWhen: 'ch03.s04.event.identify-opening', restrictions: 'Helen separately reports it was added about two years earlier.' }),
    'roylott-room-milk-saucer': freeze({ id: 'roylott-room-milk-saucer', kind: 'observation', boardType: 'observation', sourceClassifications: freeze(['watson-observation']), chapterId: 'ch03', sourceSceneId: s05, description: 'A small saucer of milk stands on the iron safe.', revealWhen: 'ch03.s05.event.milk', restrictions: 'Does not imply who used it.' }),
    'roylott-room-looped-lash': freeze({ id: 'roylott-room-looped-lash', kind: 'observation', boardType: 'observation', sourceClassifications: freeze(['watson-observation']), chapterId: 'ch03', sourceSceneId: s05, description: 'A small dog-lash hangs from the bed. Its end is curled and tied into a loop.', revealWhen: 'ch03.s05.event.lash', restrictions: 'Purpose remains unknown.' })
  }),
  evidenceGrants: freeze({
    'bedroom-windows': 'ch03.s03.event.windows',
    'room-order-report': 'ch03.s03.event.room-order',
    'julia-room-shutters': 'ch03.s03.event.shutter-test',
    'julia-room-bell-rope': 'ch03.s04.event.rope-test',
    'julia-room-ventilator': 'ch03.s04.event.identify-opening',
    'roylott-room-milk-saucer': 'ch03.s05.event.milk',
    'roylott-room-looped-lash': 'ch03.s05.event.lash'
  }),
  evidenceEvents: freeze([
    freeze({ id: 'ch03.s03.event.windows', evidenceId: 'bedroom-windows', sourceBlockId: 'ch03.s03.narration.windows', trigger: 'after-story-event', condition: 'After Watson narrates the lawn-facing windows; independent of hotspot exploration or an answer.' }),
    freeze({ id: 'ch03.s03.event.room-order', evidenceId: 'room-order-report', sourceBlockId: 'ch03.s03.helen.map', trigger: 'after-story-event', condition: 'After Helen confirms the room order.' }),
    freeze({ id: 'ch03.s03.event.shutter-test', evidenceId: 'julia-room-shutters', sourceBlockId: 'ch03.s03.holmes.shutter-result', trigger: 'after-story-event', condition: 'After Holmes completes and reports the shutter test.' }),
    freeze({ id: 'ch03.s04.event.rope-test', evidenceId: 'julia-room-bell-rope', sourceBlockId: 'ch03.s04.holmes.no-wire', trigger: 'after-story-event', condition: 'After the rope pull and Holmes confirms it is not attached to a wire.' }),
    freeze({ id: 'ch03.s04.event.identify-opening', evidenceId: 'julia-room-ventilator', sourceBlockId: 'ch03.s04.holmes.identifies-opening', trigger: 'after-story-event', condition: 'After Holmes identifies where the small opening leads.' }),
    freeze({ id: 'ch03.s05.event.milk', evidenceId: 'roylott-room-milk-saucer', sourceBlockId: 'ch03.s05.narration.milk', trigger: 'after-story-event', condition: 'After Watson sees the saucer lifted from the safe; Helen’s animal report is not part of this observation.' }),
    freeze({ id: 'ch03.s05.event.lash', evidenceId: 'roylott-room-looped-lash', sourceBlockId: 'ch03.s05.narration.lash', trigger: 'after-story-event', condition: 'After Watson describes the visible lash and loop; its purpose remains unknown.' })
  ]),
  sceneArt: freeze([
    freeze({ sceneId: s01, type: 'illustration', role: 'narrative-scene', source: 'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png', lock: 'docs/M09_1_CH03_S01_ARRIVAL_LEATHERHEAD_VISUAL_LOCK.md' }),
    freeze({ sceneId: s02, type: 'illustration', role: 'narrative-scene', source: 'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s02.old-manor__v01__approved.png', lock: 'docs/M09_3B_CH03_S02_OLD_MANOR_VISUAL_LOCK.md' }),
    freeze({ sceneId: s03, type: 'illustration', role: 'narrative-scene', source: 'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s03.three-windows__v01__approved.png', lock: 'docs/M09_3B_CH03_S03_THREE_WINDOWS_VISUAL_LOCK.md' }),
    freeze({ sceneId: s04, type: 'illustration', role: 'narrative-scene', source: 'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s04.unusual-details__v01__approved.png', lock: 'docs/M09_4B_CH03_S04_UNUSUAL_DETAILS_VISUAL_LOCK.md' }),
    freeze({ sceneId: s05, type: 'illustration', role: 'narrative-scene', source: 'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s05.roylott-room__v01__approved.png', lock: 'docs/M09_5B_CH03_S05_ROYLOTT_ROOM_VISUAL_LOCK.md' }),
    freeze({ sceneId: s06, type: 'illustration', role: 'narrative-scene', source: 'assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s06.before-nightfall__v01__approved.png', lock: 'docs/M09_6_CH03_S06_BEFORE_NIGHTFALL_VISUAL_LOCK.md' })
  ]),
  investigationLocations: freeze({
    [s03]: freeze({ prototype: 'M10.2 Three Windows', lock: 'docs/M10_2_THREE_WINDOWS_UX_PROTOTYPE_LOCK.md', type: 'investigation-environment-master', source: 'assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png' }),
    [s04]: freeze({ prototype: "M10.1 Julia's Bedroom", lock: 'docs/M10_1_JULIAS_BEDROOM_UX_PROTOTYPE_LOCK.md', type: 'investigation-environment-master', source: 'assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png' }),
    [s05]: freeze({ prototype: "M10.3 Roylott's Room", lock: 'docs/M10_3_ROYLOTTS_ROOM_UX_PROTOTYPE_LOCK.md', type: 'investigation-environment-master', source: 'assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png' })
  })
});
