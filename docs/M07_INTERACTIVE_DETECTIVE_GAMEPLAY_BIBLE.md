# M07 — Interactive Detective Gameplay Bible

**Status:** Direction provisionally accepted by author; detailed proposals remain unapproved for implementation

**Branch / audited baseline:** `feat/m06-visual-integration` / `b2bedec46e46931d4bf12064b788551d2e502d61`

**Scope:** Existing playable Chapters I–II and proposed, non-locked direction for Chapters III–V.

**Canon:** Arthur Conan Doyle, “The Adventure of the Speckled Band” (1892), with the existing B1 adaptation as the playable text.

## 1. Executive Summary

The current game already has a meaningful first investigation loop: Watson observes Helen, records observations, makes a bounded inference from ticket and mud, asks Helen about her account, and carries attributed facts into a case file. Chapter II adds careful classification of observation versus testimony, cautious hypotheses, a threat witnessed in the room, a financial motive inference, retries, persistence, and read-only Teacher Mode. M07 should deepen this loop with a few reusable tools, not add a quiz to every scene.

Recommended order: (1) preserve current behavior and document activity contracts; (2) visually audit the approved Chapter I image and prototype only hotspots that point to clearly visible details, with text interaction as the fallback; (3) add named evidence relationships and explicitly classified reasoning; (4) develop a listening player after script and voice approvals, with an equivalent transcript route; (5) use tools selectively in later chapters. Preserve the alternation between story and activity. Existing scene IDs, approved artwork, evidence provenance, Chapter II locks, and save v3 remain the baseline.

All M07 mechanisms and future chapter beats in this document are **PROPOSED**. They are not permission to implement, lock dialogue, select voices, generate audio, edit approved PNGs, or open Chapters III–V in the runtime. Any newly authored learner-facing spoken text is marked as requiring author approval. Existing stable IDs and locked copy must be preserved.

## 2. Audit Current Gameplay

### Current state and terminology

- **IMPLEMENTED:** source files, runtime behavior, save format, and tests observed at the audited baseline.
- **PROPOSED:** this document's mechanics, activity IDs, and future content suggestions.
- **NOT APPROVED:** any proposal needing author decision, new script/audio, major UI change, artwork change, or story lock. All M07 additions are currently in this category.
- Chapter manifest has five chapters. `ch01` and `ch02` are `ready`; `ch03`–`ch05` are `planned` with empty scene lists and no entry scene.
- Current case save envelope is version 3 at `baker-street-save:v2:case.speckled-band`. It stores independent chapter snapshots, stable scene IDs, choices, clues, and completion. This is already a v3 envelope; M07 must not casually call a proposed activity field a save migration.
- Evidence records are keyed by stable IDs and include `kind`, `boardType`, `chapterId`, `sourceSceneId`, `title`, `description`, and reveal trigger. Current kinds include observation and reported information; Chapter II also labels research as `reported`.
- The Evidence Board / Case File currently renders categorized records. It has no implemented player-authored connections, hypothesis graph, or event timeline.
- Teacher Mode is currently read-only; its notes offer context and scaffolding. Preserve the existing spoiler timing rules.
- The 3:2 approved scene PNGs are runtime assets, and Chapter I/II views share the visual stage. M07 hotspot proposals must use image-relative overlays and leave image bytes and composition untouched. A preliminary visual inspection of the approved `ch01.observations` image finds the ticket fragment visible in Helen's gloved hand and mud marks visible on her sleeve, though both are small details that need a rendered-size/crop audit before any implementation. Her fear is stated in dialogue; trembling is not unambiguously visible in this image. Do not draw a fear hotspot: use a text interaction grounded in Helen's line instead. This preliminary inspection does not replace the required implementation-time review at desktop and mobile sizes.

### Existing scene inventory (12 runtime scenes)

| Scene ID | Implemented interaction and actual record/state effect | Skill / current limit | M07 direction |
| --- | --- | --- | --- |
| `ch01.entry` | Cover and opening narrative; moves to awakening. | Reading and role orientation; no investigation action. | Keep narrative uninterrupted. |
| `ch01.awakening` | Choice of Watson's opening line (`questions` / `ready`); both routes continue. | Reading, dialogue stance; not a clue. | Keep as a light, non-scored character choice. |
| `ch01.observations` | Three reveal actions: ticket, mud, fear; each adds an existing evidence ID to the board. | Close reading and vocabulary; fear is supported by Helen's words, not a uniquely visible facial/body detail. | Visually verify ticket/mud at target sizes; use a text interaction for fear. |
| `ch01.deduction` | Single correct supported travel inference; requires ticket and mud. | Evidence-based inference; multiple choice, retries and teacher support. | Preserve existing task; later add optional link visualization after the answer. |
| `ch01.testimony` | Three question choices reveal family, sister, whistle; all three required for closing. | Reading/interview and question meaning; written adaptation, not audio listening. | Listening activity candidate; do not change interview or its gate until separately approved. |
| `ch01.closing` | Helen's final-words report and Holmes's caution; requires all interview records. | Reading and prediction; no solution disclosure. | Keep quiet closing beat; optional non-blocking case note only if approved. |
| `ch02.s01.hidden-bruises` | Automatically grants `helen-wrist-marks`; Watson chooses a respectful response and classifies visible marks vs report vs unsupported claim. | Observation/provenance, respectful listening; existing retry. | Preserve task and testimony boundary; optional audio only after approvals. |
| `ch02.s02.difficult-puzzle` | Selects a cautious connection among whistle, final words, and uncertainty. | Hypothesis formation; still multiple choice, no stored hypothesis graph. | Add provisional link after the current answer, not before. |
| `ch02.s03.unwelcome-visitor` | Watson chooses whether to stay quiet or name the threat; automatic grants record threat and bent poker. | Listening to threatening language, action observation; no consequence route. | Strong listening candidate; no early accusation or added facts. |
| `ch02.s04.bent-poker` | Classifies poker event as evidence of strength, not proof about Julia's death. | Limits of inference; retry, no new record. | Keep current task; use as model for observation versus conclusion. |
| `ch02.s05.price-of-marriage` | Automatically grants Holmes's reported research; infer possible financial motive, not proof. | Reading numbers and uncertainty; retry. | Potential later evidence-link node; retain source as Holmes's report. |
| `ch02.s06.journey-begins` | Chooses a useful next question; records completion and ends with train departure. | Planning and uncertainty; non-blocking. | Keep as a chapter endpoint; Chapter III begins at Leatherhead. |

The `ch02.s02.hypothesis` choice is stored as a choice, not as a new evidence fact. Do not retrofit that choice into a confirmed deduction. Evidence grants in Chapter II are automatic at narrated source events, independent of player choices or correct answers.

### Story/activity pacing rule

Activities appear only where they help Watson obtain, classify, connect, or verify information. Keep opening, transitions, character beats, and reflective pauses as narrative where an interaction would add no investigative value. The Chapter I close is a proposed optional structured reflection, not another required gate. In Chapter II, the existing classification, puzzle, poker, and financial tasks stay tied to specific reasoning needs; the threat listening task is optional; the departure question serves as a forward-looking chapter cap. Future room inspections and the Night Watch earn activity time because the learner can inspect or compare source evidence. Do not add prompts merely to increase interaction count.

## 3. Scene-by-Scene Activity Matrix — Chapters I and II

The matrix proposes an activity at each exact runtime ID without replacing its locked scene. Each activity specification includes retry, evidence-board effect, dependencies, accessibility, complexity, and approval state. Activities that say “retain current” describe existing behavior; all M07 extensions remain **PROPOSED / NOT APPROVED**.

### Chapter I

| Activity ID / scene ID | Learning goal and player action | Required input; success and retry | Evidence Board effect | Dependencies, fallback, complexity, status |
| --- | --- | --- | --- | --- |
| `ch01.activity.observe-helen` / `ch01.observations` | Inspect only details clearly visible in the approved image. Current candidates are the ticket fragment and mud marks; use a separate text interaction to connect Helen's spoken fear to the existing `fear` record. | For image details, activate a verified hotspot or its equivalent action-list control, inspect a neutral prompt, then record. For fear, use the dialogue/text action. Existing IDs `ticket`, `mud`, `fear`; preserve current completion/progression and make repeated inspection idempotent. | Add the same existing records with their original provenance; no duplicate cards. Label Helen's fear as reported speech, not direct visual observation. | **Required before implementation:** inspect original at desktop/mobile rendered sizes and confirm accurate hit regions and visibility; if a detail is ambiguous or too small, replace its hotspot with a text interaction. Do not alter PNG bytes. Keyboard/list equivalent required. Medium. **PROPOSED / NOT APPROVED.** |
| `ch01.activity.connect-journey` / `ch01.deduction` | Explain which observed details support a journey and avoid claims about motive. Keep the existing deduction prompt. | Existing `ticket` + `mud`; correct answer continues; wrong answer receives neutral evidence-focused feedback and may retry. | No new clue; optionally display a derived, labelled “supported inference” after answer, linked to its two observation cards. Never call it direct observation. | Existing deduction UI/state; add visual links only as a later additive layer. Keyboard-operable. Low–medium. **Existing core IMPLEMENTED; extension PROPOSED.** |
| `ch01.activity.helen-testimony-listen` / `ch01.testimony` | Investigate Helen's account by noticing who Julia was, what happened, and what she reported hearing. The learner may use audio or the equivalent transcript to choose a useful follow-up or identify the source of a statement. | Existing `family`, `sister`, `whistle` are the evidence outcomes. Play/replay or open transcript, then complete the comprehension action; unlimited retry. Listening itself is never a progression gate. Preserve existing required records and progression; the text route must provide equivalent information and action. | Add the same existing reported cards only when the existing question action reveals them; audio or transcript completion alone does not create a new fact. | **New audio script/recording requires author approval.** Local audio only; transcript is a first-class equivalent route, not a fallback with reduced information. High. **PROPOSED / NOT APPROVED.** |
| `ch01.activity.first-case-notes` / `ch01.closing` | Optional structured reflection: select whether Julia's phrase is a report, a verified fact, or an unresolved question. This reinforces uncertainty at the chapter's quiet closing beat. | Existing `lastwords`; one non-blocking structured choice, revisable without penalty. No free-text note in the first implementation pilot. | Keep `lastwords` as reported testimony; the learner's classification remains an activity response, not a new evidence card. | No new dialogue or spoilers; keyboard choice and skip. Low. **PROPOSED / NOT APPROVED; free text deferred.** |

### Chapter II

| Activity ID / scene ID | Learning goal and player action | Required input; success and retry | Evidence Board effect | Dependencies, fallback, complexity, status |
| --- | --- | --- | --- | --- |
| `ch02.activity.classify-wrist` / `ch02.s01.hidden-bruises` | Classify the marks as what Watson sees, Helen's explanation as testimony, and guilt as unsupported. Retain existing activity. | Auto-granted `helen-wrist-marks`; existing three answers; retry without penalty. | Observation card stays limited to five visible marks; testimony remains attributed to Helen in narrative/context, not folded into the card. | Existing implementation; keyboard and current feedback. Extension is optional; low. Core **IMPLEMENTED**, M07 polish **PROPOSED**. |
| `ch02.activity.connect-questions` / `ch02.s02.difficult-puzzle` | Link the reported whistle and final phrase with a named relation such as “questions to compare,” then classify the connection as “question to verify.” Retain the existing cautious choice as the core task. | Existing testimony or the authored standalone context; structured relation and classification choices, revisable without penalty. No evidence gate or truth claim. | The link is learner reasoning, not a new fact. Do not imply causation. | No new source facts. Teacher Mode offers process questions before an attempt only. Medium. Core **IMPLEMENTED**, link layer **PROPOSED**. |
| `ch02.activity.listen-to-warning` / `ch02.s03.unwelcome-visitor` | As an optional investigative layer, identify what Roylott asks and threatens, then distinguish his words/actions from a judgement about character. This practices extracting a relevant statement from testimony/dialogue. | Existing automatic `roylott-threat` and `bent-poker` grants remain tied to narrated events. Learner may use audio or equivalent transcript/text; listening action is optional, replayable, and never gates progress. Retry freely; both Watson responses remain equivalent. | Threat remains an observation of witnessed words/actions; do not turn tone or a learner's interpretation into a fact card. | New audio version of locked dialogue requires approval and voice decision. Local file, transcript/captions, equivalent text route. High. **PROPOSED / NOT APPROVED.** |
| `ch02.activity.poker-limits` / `ch02.s04.bent-poker` | State what the witnessed bending demonstrates and what it cannot establish about Julia. Keep existing task unchanged. | Existing `bent-poker`, already auto-granted in S03; current retry. | No new record; optionally link the card to a learner's provisional “physical strength” note. | No visual hotspot needed; accessible answer controls. Low. Existing **IMPLEMENTED**; extension **PROPOSED**. |
| `ch02.activity.read-financial-report` / `ch02.s05.price-of-marriage` | Read Holmes's reported figures and explain why they support possible motive but not proof. Keep current answer. | Existing `marriage-income` and S01 marriage testimony; current three-answer retry. | Preserve as reported research; possible motive remains a hypothesis with links to relevant sources, not a fact card. | No modern currency conversion. Table must reflow on mobile and have a plain-language text equivalent. Medium. Core **IMPLEMENTED**, connection **PROPOSED**. |
| `ch02.activity.plan-house-visit` / `ch02.s06.journey-begins` | Choose one useful question Watson should carry to the house; this gives the chapter's departure a clear investigative purpose while preserving its narrative endpoint. | Existing S06 options; non-blocking completion. Repeatable without altering canonical state. | No new evidence. A selected planning question is an activity choice, not an evidence card. | Do not let a selected question lock or spoil Chapter III. Keyboard-friendly, low. Core **IMPLEMENTED**, planning pin **PROPOSED**. |

## 4. Detective Mechanics Catalogue

### A. Interactive Scene Investigation

Use an overlay on the existing 3:2 image only after a visual audit confirms the detail is actually visible and the target region is accurate at desktop and mobile rendered sizes. Store hotspot geometry as normalized fractions (`x`, `y`, `width`, `height`) associated with an existing evidence ID and neutral action label. Do not put a hidden item's identity or interpretation in hotspot names, DOM IDs, `title`, alt text, or pre-inspection accessibility labels. Reveal a simple prompt only after interaction. The visible action list should say what to inspect without announcing the answer. If a detail is too small, obscured, or ambiguous at normal viewing size, use an accessible text interaction tied to an already-authored line rather than a misleading hotspot.

The approved image has had a preliminary visual inspection for this proposal: a ticket fragment is present in Helen's gloved hand and mud marks appear on her sleeve; both are small and need verification at actual display sizes before implementation. Fear is stated in the scene dialogue and is not an unambiguous visual feature. Therefore, only ticket and mud are hotspot candidates; fear uses a text/dialogue interaction and remains correctly attributed. If the rendered-size audit cannot confirm either candidate, use text for that detail too. The visual review does not authorize runtime changes. Since the Helen testimony lock says the ticket is partially visible and its text unreadable, the hotspot reveals only the existing ticket observation, not new text. Approved PNGs are immutable; do not crop, recolor, redraw, or regenerate them for M07. A screen-reader and keyboard list must expose the same available actions as image hotspots. Touch targets should be larger than the small visual detail and activate without precision tapping.

For Chapter III, hotspots are only proposals after the source-scene and visual locks exist. Do not label unseen objects before Watson can reach or observe them, and do not expose their meaning through accessibility metadata before discovery. Activity completion cannot be required for evidence that Watson necessarily sees in the authored story; key records should be granted at their source event.

### B. Listening Investigation

Listening must contribute to the investigation: each clip is paired with a focused question about a reported event, a speaker's claim, or an unknown point worth checking. Learners identify a relevant statement or source, then relate it to existing evidence; they do not merely repeat words or fill gaps. A learner may use the audio or an equivalent transcript/text route with the same information, choices, feedback, and progression. Audio itself is never a required gate.

Proposed player controls: play/pause, replay segment, seek, volume, optional captions/transcript toggle, and a clear text-equivalent route. Do not autoplay or make audio completion a progression gate. Learners may replay without penalty. Keep audio files local and static; no ElevenLabs call or other external API at runtime.

Suggested sequence: Helen's testimony as the first full listening task; Roylott's warning as an optional later task; Holmes's instructions and Night Watch only after those scripts exist and are approved; the final explanation only after Watson submits a deduction. “Holmes's Instructions,” “Night Watch,” and “Final Explanation” need scene/script mapping and must not be treated as current runtime content.

**Audio Requirements & Asset Plan:** one approved source script per clip, line-level transcript/caption file, stable asset ID, speaker/voice direction approved by author, pronunciation notes for B1 vocabulary and names, clean master recording, compressed web format plus fallback if justified, loudness/peak check, file size budget, attribution/licence record, and offline/static-host verification. Proposed filename pattern: `assets/audio/case01/<chapter>/<scene>/<asset-id>.<format>` after naming approval. Store only asset paths and transcript references in the manifest. No recording, voice selection, or audio generation is authorized by M07.

### C. Evidence Connections

Every connection has both a **named relationship** and a **reasoning classification**. Proposed relationship labels are “supports,” “raises a question,” and “does not prove.” Proposed classifications are **supported deduction**, **question to verify**, and **unsupported hypothesis**. Keep the classification explicit and revisable; for example, a learner may say two statements raise a question to verify without claiming they support causation. A later authored verification event may explicitly confirm a deduction; the board must never promote it because cards were linked or because of link count. In the first pilot, use only structured relationship/classification choices and stable evidence IDs.

### D. Reconstruct the Events

Use an optional, untimed ordering activity only where chronology resolves a genuine investigative question: for example, compare Julia's reported prior events after the house inspection, then reconstruct the Night Watch after Watson has witnessed it. Timeline tiles must cite whether each event is direct, reported, or Holmes's reported research. Do not ask learners to order events they have not yet learned, and do not make wrong orderings end the story. Do not place the final answer mechanism on an early timeline. Leave scenes without a meaningful investigative action as uninterrupted narrative.

### E. Watson's Final Deduction

In Chapter V, first ask Watson to present a working explanation and identify supporting and conflicting/unknown facts. Only after submission should Holmes deliver the canonical explanation. The system must not reveal the solution in pre-submit hint text, activity IDs exposed to learners, card titles, accessibility labels, filenames used in the UI, Teacher Mode pre-attempt notes, or progress metadata. After submission, feedback may distinguish supported, unsupported, and still unknown parts before Holmes's authored explanation. This sequence and exact content require author approval.

## 5. Evidence Board Evolution

### Preserve current record model

Keep existing evidence registry records as source records, with stable evidence IDs, chapter and scene provenance, reveal trigger, kind, and board category. The current `reported` kind can cover witness testimony and Holmes-reported research only if the UI also shows the speaker/source and subcategory; a later implementation may add a validated `provenance` field rather than relabel existing records. Do not migrate existing records merely for visual styling.

The board should make these distinctions visible in text as well as color:

1. **Direct observation** — Watson saw/heard the event himself (e.g., ticket, mud, wrist marks, threat, poker).
2. **Witness testimony** — Helen's account of family, Julia, whistle, and final words.
3. **Reported research** — Holmes's report from his research into the will and investments.
4. **Hypothesis** — Watson's provisional explanation or a learner's working note.
5. **Confirmed deduction** — only a story-verified conclusion after the authorized verification point.

### Proposed visual and interaction behavior

Use a restrained cork-board visual language: paper cards, source/date labels, and thin connectors. Keep a semantic list view and never rely on color, spatial placement, or drag alone. A connection is created by selecting a first card, selecting a second card, choosing a named relationship, and choosing its reasoning classification; drag may be an enhancement. Every link can be edited/removed. Duplicate links are prevented. New records are added only by source events, never by connecting cards.

### Proposed structured data shape (illustrative; not a runtime contract)

```json
{
  "id": "ch02.link.01",
  "fromEvidenceId": "existing-evidence-id-a",
  "toEvidenceId": "existing-evidence-id-b",
  "relationship": "raises-question",
  "classification": "question-to-verify",
  "createdAtSceneId": "ch02.s02.difficult-puzzle"
}
```

The relationship enum and classification enum are separate allowlists. First pilot connections reference only existing evidence IDs already reached in the current chapter; connecting cards never creates a canonical evidence record. Free-text notes are explicitly deferred beyond the first pilot. Do not persist scores, student identity, analytics, or an accusation verdict. Preserve the existing save v3 envelope; the precise compatible extension and validation proposal is in Section 8. A schema bump and migration are not part of this proposal.

## 6. Chapter III–V Gameplay Blueprint

These are dramaturgical proposals, not scene maps or approvals. They follow the source sequence: journey to Leatherhead, approach to Stoke Moran, inspection of the house and rooms, night watch, crisis, then Holmes's explanation. Avoid drafting exact scene IDs until author and script review.

### Chapter III — The House of Secrets

1. **Arrival and route orientation:** arrive at Leatherhead; continue by carriage to Stoke Moran. Establish geography before investigation. Do not add deductions to travel narration.
2. **Helen and safety instructions:** Holmes and Watson meet Helen; agree on a safe inspection plan while Roylott is away. Treat Helen as an informed participant. New dialogue needs author approval.
3. **Exterior inspection:** optional image-based survey for visible architecture and access. Record only what Watson can see from the scene; no hidden room connections in labels.
4. **Julia's room:** compare the room with Helen's reported account and the layout. Hotspots become available only as the relevant details enter view or are described. Keep observed object, reported history, and inference separate.
5. **Roylott's room / comparison:** inspect only source-supported details in their actual spatial relation. Offer an evidence comparison step, not a forced culprit conclusion. Exact canonical clues, ordering, and what Watson can inspect require author/script lock.

Potential mechanics: one short interactive inspection per room, a “compare rooms” action, and an optional evidence connection. Avoid adding every proposed clue to every card before the story reveals it. Keep the approved illustration compositions unchanged; any overlay is a UI layer subject to review.

### Chapter IV — The Night Watch

1. Holmes explains the approved plan and safety boundaries. This instruction scene must precede the watch and avoid exposing a full solution.
2. During the watch, listening is optional and replayable; present a non-audio text path. Sound cues should correspond exactly to authored events and should not be invented for atmosphere if they could be mistaken for clues.
3. Watson records the sequence of what he hears and sees. Separate sensed event from interpretation. A provisional hypothesis may be added only after the relevant canonical observations.
4. The danger and intervention follow the original plot. Do not make a learner's answer control whether a character is harmed or alter the outcome.

### Chapter V — The Final Deduction

1. Give Watson a complete, provenance-labelled case file and an untimed reconstruction task using only already-acquired facts.
2. Ask the learner to connect the essential observations and testimony to a working explanation, with an explicit “uncertain” option and retry/edit path.
3. After submission, present Holmes's canon-faithful final explanation. Any final-explanation audio is optional, captioned and transcript-backed.
4. Offer optional B1 reflection: which statement was observed, reported, inferred, or verified; what question remains; which vocabulary helped. No score, punishment, or ending branch.

Exact clue sequencing, inference targets, danger depiction, final solution wording, and any event reconstruction tiles require author review against the 1892 story before script or activity lock.

## 7. ElevenLabs Audio Requirements

No audio was generated or voice selected. Requirements are planning-only:

- Author-approved script and stable dialogue IDs precede recording. Do not record locked text until audio use and voice are approved.
- Separate each clip by scene and speaker; keep a transcript synchronized with the final clip. Captions include meaningful non-speech sounds but do not turn ambiguous sound into an early spoiler.
- Need explicit pronunciation list for Helen Stoner, Stoke Moran, Leatherhead, Grimesby Roylott, and Victorian/legal terms. Request natural, clear B1 pacing; avoid theatrical delivery that obscures evidence.
- Keep replay, pause, volume, and transcript access visible. No autoplay, forced timing, or audio-only clue. The learner may complete through transcript or existing text controls.
- Static local assets only. No ElevenLabs SDK, API key, server call, analytics, or network dependency in the game.
- Before approval of an audio pack, review script fidelity, pronunciation, transcript alignment, intelligibility on phone speakers/headphones, file size, licence, and fallback behavior.

Candidate assets: Helen's testimony (first priority); Roylott's warning; Holmes's instructions; Night Watch cues; Holmes's final explanation. All are **PROPOSED**; each needs per-clip script and asset approval. Some candidate text may already exist as locked dialogue; that does not itself approve a new audio performance.

## 8. Technical Integration & Save Compatibility

### Compatible extension shape

Keep narrative content (`chapterOne`, `chapterTwo`, future chapter content) separate from activity definitions. A proposed activity registry can reference `activityId`, `sceneId`, type, prompt/content IDs, evidence requirements, and renderer key; it must not duplicate canonical dialogue. Existing `chapterTwoActivityIds` and choice IDs are stable. New IDs should use namespaced, descriptive slugs such as the proposed IDs in Section 3 and never be based on display text.

The activity view should dispatch through the current chapter view and engine contracts rather than replace `state.js`. Scene entry and mandatory evidence remain authored by the case/evidence manifest. A repeated activity must be idempotent: replaying a hotspot, audio clip, or attempt cannot duplicate evidence or alter provenance. Replaying an activity cannot roll the narrative backward or erase later evidence.

### State proposal

### Current save path audited in `src/engine/state.js`

1. `snapshot(state)` is an explicit allowlist. It copies `sceneId`, `approach`, `clues`, `interviews`, `answer`, `feedback`, `choices`, and boolean `completed`; every other property is dropped.
2. `saveEnvelope(state)` snapshots the active chapter into `chapters[state.chapterId]`, shallow-copies the other chapter snapshots already present in `state.chapters`, and returns `{format, version:3, caseId, activeChapterId, teacherMode, chapters}`. `persistGame(storage,state)` JSON-serializes that envelope to the existing storage key; it does not call `validateState` itself. A field added only to in-memory state will therefore be lost at snapshot time, and inactive histories are not normalized by `saveEnvelope` at write time.
3. `loadGame(storage)` parses the current envelope and calls `migrateSave`. For v3, `migrateSave` visits each stored `ch01`/`ch02` progress object, runs `validateState` and then `snapshot` to form sanitized histories. It restores the active chapter with `fromChapterProgress`, which runs `validateState` again and attaches the sanitized histories. Legacy M01 data is mapped to Chapter I and written as a v3 envelope; v2 data is validated as a single active chapter.
4. `validateState(input)` first spreads the input over `freshState`, but then has chapter-specific normalization. Chapter I clears `choices` entirely and validates scene position, clue provenance, interviews, answers and completion. Chapter II filters `choices` against explicit key/value allowlists, sanitizes clues by source chapter/scene and recomputes answer/completion. Unknown activity data is not currently a supported contract: it may survive the initial spread temporarily, but it is neither explicitly validated nor retained by `snapshot`.

### Compatible v3 extension proposal (no migration now)

Keep a single optional, chapter-local field called `activityState` in each chapter snapshot. Add it to `snapshot` only after an implementation milestone is approved. A draft shape is:

```json
{
  "activityState": {
    "ch02.link.01": {
      "fromEvidenceId": "known-and-reached-id-a",
      "toEvidenceId": "known-and-reached-id-b",
      "relationship": "raises-question",
      "classification": "question-to-verify"
    }
  }
}
```

Keep the first pilot structured: allowed activity IDs, endpoint evidence IDs, relationship enums, and classification enums are all explicit allowlists. No free text or audio position is stored. Normalize the optional field in a dedicated helper called by `validateState` for both chapter branches after core scene/clue validation, and before `snapshot` is used for serialization. Retain only links whose activity belongs to the current chapter and whose two evidence records are known, belong to that chapter, and have been reached by the restored scene. Reject self-links, malformed objects, duplicate links, unsupported enum values, future-scene evidence, and links to hypotheses in this first pilot. Deduplicate valid records by a stable composite key. A link is not a clue and cannot satisfy `canEnterScene`, interview gates, or `requiresEvidenceIds`; save validation never changes its classification to “supported deduction” or “confirmed deduction.”

On v3 restore, old chapter snapshots without `activityState` normalize to an empty object. New snapshots retain only normalized optional state. Because the envelope version remains 3 and the field is additive, existing v3 data needs no migration; do not alter the storage key or envelope. Before implementation, confirm callers pass normalized active state to persistence and that switching chapters carries normalized snapshots; since `saveEnvelope` itself does not validate inactive histories, ensure they are sanitized before storing or rely on the existing v3 restore sanitation only if that behavior is explicitly accepted. If the extension cannot meet these conditions without changing the version, stop and propose a separately reviewed migration; do not silently bump the version.

### Required save/restore regression tests (future implementation)

- A legacy v3 save without `activityState` loads and re-saves with existing scene, clues, answers, completion, Teacher Mode, and chapter histories unchanged.
- A valid structured link survives `saveEnvelope` → `JSON.stringify`/parse → `migrateSave`, including the active chapter and inactive chapter snapshots.
- Round trip twice to prove normalization is stable and does not add duplicate links.
- Unknown activity IDs, evidence IDs, relationship/classification values, wrong-chapter or future-scene endpoints, self-links, duplicate links, malformed arrays/objects, and hypothesis endpoints are discarded without losing valid gameplay progress.
- A link cannot grant evidence, satisfy a scene gate, mark a challenge correct, or become confirmed after restore.
- Chapter I's deliberate `choices = {}` normalization does not erase new supported activity state; Chapter II's choice allowlist continues to reject invalid choice values independently.
- `startChapter` switching and returning to a saved chapter preserve only that chapter's validated activity state; resetting progress clears it according to the separately approved reset behavior.
- `loadGame` malformed JSON/storage exceptions still recover through the existing safe behavior; `persistGame` serializes the expected v3 envelope, and its call path supplies normalized state. Verify separately whether inactive chapter snapshots need normalization before write.

No save migration, runtime state change, or regression test was performed for this documentation update.

### Offline and no-dead-end contracts

- All scripts, evidence, activity definitions, transcript, and audio are local assets.
- Essential story facts are granted or stated when Watson encounters them; player success, clicking precision, hearing ability, or replay count cannot make a canonical fact disappear.
- Optional activities may be skipped where they do not replace an existing locked progression gate.
- Wrong answers are revisable; no countdown, score penalty, or narrative failure.
- Chapters III–V stay `planned` with empty scene IDs until separately authored and approved.

## 9. Accessibility & B1 Learning Design

- B1 prompts use short sentences, familiar verbs, one task at a time, and examples where needed. Define words such as “testimony,” “inference,” and “motive” in plain English without supplying the answer.
- Distinguish “What did Watson see/hear?”, “What did Helen say?”, “What might this suggest?”, and “What has been verified?” consistently.
- Every hotspot has a keyboard-operated control and a descriptive accessible name that does not reveal undiscovered content. Keep focus visible and announce newly recorded evidence politely.
- Cards and connectors have a semantic list alternative. Selecting two cards and a relation works without drag-and-drop. Avoid color-only categories.
- Audio never carries exclusive evidence. Provide transcript/captions, play controls, replay, volume, and a no-audio route. Do not require headphones or disclose sensitive content through autoplay.
- Mobile image controls use large touch targets and adapt to the full approved frame. On narrow screens, offer the action list below the picture; do not force precision tapping on tiny details.
- Respect `prefers-reduced-motion`; avoid animated string/connector movement as the only feedback. Keep contrast, text resizing, and browser zoom intact.
- No time limits. Learners can revise a hypothesis. Give process hints before attempts and answer guidance after attempts, following existing Teacher Mode timing.
- Treat Helen's fear and wrist marks with care: no graphic injury depiction, forced personal disclosure, victim-blaming, or assumption that learners share her experience.

## 10. Implementation Milestones and Dependencies

This is a proposed sequence for a future, separately authorized implementation. Each milestone should be small and independently reviewable.

| Milestone | Scope and dependency | Completion evidence / gate |
| --- | --- | --- |
| M07.0 — Author decision | The direction is provisionally accepted. Confirm the specific pilot choices and unresolved visual/technical checks listed in Section 12. | Written author decisions; no runtime edit. |
| M07.1 — Activity contracts | Document current activity IDs, evidence sources, and spoiler/accessibility labels. | Contract review against existing locks and 12 scenes. |
| M07.2 — Hotspot pilot | First complete a rendered-size visual audit of ticket/mud. Implement an overlay only for details confirmed visible; use text actions for any ambiguous detail, including Helen's fear. Preserve the approved PNG and existing evidence triggers. | Record image audit at desktop/mobile sizes; verify normalized positions, accessible equivalent controls, and idempotent evidence. |
| M07.3 — Evidence links | Add optional structured links with a named relationship and reasoning classification, separate from clues; defer free text. | State validation/reload/unknown-ID tests, including the snapshot/save/restore paths in Section 8; no change to current progression. |
| M07.4 — Listening design approval | Approve Helen script performance, voice, transcript and asset plan. | Author review of exact script, pronunciation and transcript before any audio creation. |
| M07.5 — Listening pilot | Integrate a local clip and transcript in the approved location while retaining text route. | Offline/static-host check, keyboard/audio controls, transcript synchronization and mobile review. |
| M07.6 — Chapter III script/design | Lock canonical beats, room geography, evidence timing, safety, and scene IDs in a separate milestone. | Source-fidelity and author approval; only then implement. |
| M07.7 — Night Watch / timeline | Add only after Chapter III evidence and Chapter IV script are locked. | Spoiler-order audit, accessible ordering task, save/retry checks. |
| M07.8 — Final deduction | Add after all clues and final explanation are approved. | Pre-submit spoiler audit, post-submit canonical verification, full case-file provenance review. |

Suggested first implementation pilot is one visually audited image investigation and a structured evidence-link prototype, with no free-text notes. Listening is a later, separately approved milestone because it requires finalized script/voice/transcript decisions; when implemented, audio and transcript must have equivalent investigative value and neither path may block progression. Existing gameplay remains the regression baseline throughout.

## 11. Risks, Spoiler Boundaries & Regression Tests

### Risks and controls

- **Spoiler via metadata:** hidden clue names in labels, DOM IDs, transcripts, image descriptions, teacher notes, or progress summaries. Use neutral pre-discovery labels and inspect rendered/accessibility surfaces before release.
- **Observation/provenance collapse:** Helen's explanation or Holmes's research could be mistaken for Watson's direct observation. Keep source badges and phrasing explicit.
- **Solution leakage:** a motive or connected cards can read like proof. Label hypotheses as provisional and require explicit authored verification.
- **Art damage/composition drift:** overlay work can modify or crop approved PNGs. Keep approved bytes unchanged and use responsive normalized coordinates with a full-frame mobile fallback.
- **Save corruption:** connections may be malformed or refer to unavailable future scenes. Sanitize and ignore invalid optional data; preserve validated v3 progress.
- **Audio exclusion or unreliable clue:** loudness, pronunciation, playback, or hearing limitations can block comprehension. Transcripts and text route carry equivalent information.
- **Activity overload:** repeated prompts can interrupt story pacing. Limit actions to scenes where the learner gains evidence or makes a consequentially useful inference.
- **Source/adaptation drift:** new Chapter III–V details may be introduced too early. Audit every clue against the source and the order Watson can encounter it.

### Regression coverage required when implementation is authorized

Do not claim these have been run for M07; this document-only milestone adds no runtime tests. Future implementation should retain and extend current suites:

- Existing Chapter I and II progression, choices, evidence source IDs, retries, save/reload, Chapter I-to-II continuation, and Teacher Mode behavior.
- Every existing approved PNG path, intrinsic dimensions, source mapping, 3:2 stage behavior, desktop/mobile composition, and image bytes/hash.
- Hotspot keyboard equivalence, accessible names before/after discovery, responsive positions, and repeated activation without duplicate evidence.
- Board categorization and provenance; link creation/edit/delete; hypothesis never becomes evidence; corrupt/unknown links cannot break v3 restore.
- Audio pause/replay/volume/transcript, no autoplay, no network request, missing-audio fallback, transcript equivalence, captions, and mobile keyboard access.
- Reduced motion, zoom/text enlargement, focus order, semantic card/link lists, screen-reader announcements, and non-color categories.
- Spoiler scans of rendered text, accessible names, metadata surfaced to learners, pre-attempt Teacher Mode, and save summaries.
- When later chapters exist: source chronology, no future evidence before source event, direct-entry context accuracy, no learner choice changing canon, and no final answer before Watson's attempt.

## 12. Decisions Requiring Author Approval

### Recommended for approval as the M07 direction

1. Keep story/activity pacing selective: an activity must help Watson obtain, classify, connect, or verify information. Preserve uninterrupted narrative scenes and do not turn all 12 existing scenes into tasks.
2. Approve the `ch01.observations` pilot in principle with these limits: ticket and mud are hotspot candidates pending display-size verification; Helen's fear uses an interaction based on her dialogue, not a visual hotspot.
3. Approve named evidence relationships plus distinct classifications: **supported deduction**, **question to verify**, and **unsupported hypothesis**. A link never creates canonical evidence or confirms itself.
4. Approve a structured first pilot using existing stable IDs, choices, and relationship enums. Defer free-text notes.
5. Approve the compatibility target: keep v3 and its storage key if optional `activityState` can be explicitly normalized, snapshotted, and restored without loss; do not migrate saves in this phase.
6. Approve listening as meaningful investigative work available through audio or equivalent transcript/text, with equal information and progression and no audio-only gate.

### Required visual or technical verification before implementation

1. Complete and record a visual audit of the approved `ch01.observations` PNG at desktop and mobile rendered sizes. The preliminary inspection found a visible ticket fragment and sleeve mud but both are small. Confirm hotspot boundaries; if either detail is not reliably visible, use text interaction for it. Verify no hotspot claims to show a detail absent from the image.
2. Confirm hotspot keyboard, screen-reader, touch, and action-list equivalents expose the same available interactions without naming undiscovered meaning.
3. Review the proposed `activityState` allowlists and normalization against `snapshot`, `saveEnvelope`, `persistGame`, `migrateSave`, `validateState`, `startChapter`, chapter switching, reset flows, and actual UI persistence callers. Ensure the Chapter I `choices = {}` normalization does not remove activity state and that inactive chapter histories are handled safely.
4. Define and test the exact reachability rule for link endpoints against each chapter's `sceneIds`, source scene order, and direct-entry/standalone behavior. Invalid or future evidence must not survive restore.
5. Confirm that link state remains independent of clues and cannot satisfy scene gates, mark an answer correct, or become confirmed in save validation. Test v3 saves with and without the optional field through repeated round trips.
6. Before any listening implementation, verify transcript/audio parity, replay controls, transcript discoverability, captions, no autoplay, no network requirement, missing-audio behavior, and B1 intelligibility.

### Deferred decisions for later chapters and ElevenLabs

1. **ElevenLabs:** Helen testimony is the first candidate, followed by Roylott's warning. Script/voice direction, pronunciation, transcript, licensing, and audio assets require separate approval. This review does not select a voice or authorize audio creation.
2. **Chapters III–V:** defer exact scene IDs, room geography, hotspot targets, clue order, Night Watch sound cues, timeline events, safety language, and final explanation until each chapter's source-based script and visual contracts are reviewed.
3. **Final deduction:** defer exact learner prompt, allowed reasoning categories, feedback, and the point where Holmes reveals the canonical solution until Chapter V design review.
4. **Save migration:** defer any schema-version change. If v3 cannot safely carry optional structured activity state, bring back a concrete migration proposal and regression plan for separate review.
5. **Free-text notes:** defer beyond the initial pilot; reconsider only after structured links are evaluated and privacy, sanitization, editing, and reset behavior are specified.

The author has provisionally accepted M07 as a direction only. **This is not approval to implement.** Runtime, locked scripts, approved illustrations, audio, save data, Git history, and deployment were not changed.
