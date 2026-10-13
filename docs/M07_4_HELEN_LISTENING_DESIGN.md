# M07.4 — Helen's Testimony: Interactive Listening Design

**Status:** M07.4 / M07.4.1 — AUTHOR APPROVED – RUNTIME LOCKED (2026-10-13).
**Scope:** `ch01.testimony` only.
**Repository reviewed:** branch `feat/m06-visual-integration`, HEAD `133d2ef995cf6d51353f8f74521052d4985b2f90`.

## Purpose and boundaries

Make the existing interview feel like Watson asking Helen and attending to her answer. It is a short investigative conversation, not an audio lesson or a new scored quiz. The design uses the three existing question actions and records only their existing evidence: `family`, `sister`, and `whistle`.

The author approved all three recordings and exact Helen responses on 2026-10-13, then personally tried the completed inline accordion in the live game and approved the runtime on that date. This document records the locked implementation and supersedes the earlier UI proposal below. The recording hashes are in [M07_4_HELEN_AUDIO_ASSETS_QA.md](M07_4_HELEN_AUDIO_ASSETS_QA.md); the exact script remains in [M07_4_HELEN_AUDIO_SCRIPT_DRAFT.md](M07_4_HELEN_AUDIO_SCRIPT_DRAFT.md). Preserve the approved scene order, locked opening dialogue and answer text, question labels, evidence records, reveal triggers, closing dialogue, interview gate, and Chapter II script. Keep Julia's final words in `ch01.closing`; do not introduce them earlier, later house-search clues, a cause of death, or a new claim about Helen's fear. Her fear remains grounded in her own dialogue; visible behavior and reported speech remain distinct.

## Current implementation contract

- `src/content/ch01.js` defines `ch01.testimony` as an interview after the correct deduction. Its three current choices are `family` / `ask-family`, `sister` / `ask-sister`, and `whistle` / `ask-whistle`.
- Selecting a question calls the existing evidence grant, adds that ID to `state.interviews` once, opens that question's approved first-person answer inline beneath it, saves, and renders. The closing scene requires all three interview IDs.
- At most one answer is expanded. Switching questions stops and releases any current recording. A saved interview resumes with its most recently asked answer expanded using existing interview state only.
- Every expanded answer includes its complete readable approved transcript and Play, Pause, and Replay controls for its mapped MP3. Audio does not autoplay and does not gate evidence or progression.
- `src/content/evidence.js` marks these three records `kind: reported` and `boardType: testimony`, with `ch01.testimony` provenance. The Case File labels them “Witness testimony” and displays their existing source and descriptions.
- `src/engine/state.js` keeps the current version-3 save envelope. `acquireEvidence` is idempotent for an already acquired clue; validation retains only the three valid interview IDs when the corresponding clue exists.
- Chapter II can be entered independently and has its own recap. That recap is context, not evidence acquisition. This runtime does not copy Chapter I records into a direct Chapter II entry or alter Chapter II.

## Approved learner flow

1. Keep the existing testimony scene text and all three Watson question buttons, in the existing order. The instruction “Ask all three questions to build the first case file.” sits above them. Each is a genuine interview action, not an added quiz question.
2. When Watson asks one, expand the corresponding locked response from `M07_4_HELEN_AUDIO_SCRIPT_DRAFT.md` directly below that question. Only one answer is open at a time. The learner can read the complete transcript, listen, pause, or replay. Do not autoplay.
3. Asking the question records its corresponding existing testimony once, as it does today. This happens independently of audio playback or transcript access, so a learner who cannot or does not use sound does not lose evidence.
4. Mark the asked question as answered and its Case File entry as recorded. The learner can revisit the answer and replay/read it without adding another record. Keep remaining questions available.
5. When all three existing interview IDs are present, preserve the existing action into `ch01.closing` and its current gate.

The sequence is **ASK → LISTEN → UNDERSTAND → RECORD** in the learner's experience. “Understand” is supported by hearing or reading Helen's complete answer and revisiting it; it is not checked with another prompt. “Record” uses the existing automatic, idempotent question-action grant. Do not add a comprehension choice, a “confirm” button, or a listening-completion gate. This preserves current progression and avoids a second question series.

### Approved answer presentation

The current first-person opening line and all three author-locked first-person answer texts stay exactly as written. The existing third-person `interviewChoices.response` strings and evidence descriptions remain unchanged in source. After a Watson question is selected, the corresponding approved answer and transcript appear inline under that question; the old separate response block above the question list is removed. The three question labels, scene opening, evidence registry entries, and canonical Case File descriptions are unchanged. The two answer versions are not shown together.

## Approved user interface

Use the current illustration and story panel. The instruction appears above the three existing question buttons; the existing closing action remains below them with its original gate. Selecting a question expands a compact “Helen’s answer” panel immediately below that question, with the complete transcript and Play/Pause/Replay controls. The active question has a distinct visual treatment while completed questions retain their green checkmarks. Switching answers stops previous playback. The interface does not label testimony as a deduction or verified fact.

Keep the visual language within the existing Victorian paper, ink, and muted accent palette. Use a thin rule and modest speaker label rather than waveform graphics, modern audio-dashboard styling, or a second activity screen. Keep the approved PNG untouched.

**Desktop:** retain the existing two-column story layout. The illustration remains in its approved 3:2 stage; the right story panel holds scene text, question buttons, and the selected inline answer/player. After selection, modestly scroll the answer into view without moving keyboard focus.

**Mobile:** stack the 3:2 illustration above the story panel according to the current responsive layout. Questions and answer/player use the full available panel width. The selected answer is scrolled into view with a modest movement; reduced-motion preference disables smooth scrolling. Controls are at least 44 CSS px high. The transcript stays visible in normal document flow, with no controls over the illustration or horizontal scrolling.

## Accessibility and equivalent text path

- Questions, player actions, the visible transcript, and continuation use keyboard-operable controls with visible focus. Question buttons expose `aria-expanded` and `aria-controls`; each answer region is labelled by its heading. Opening or switching answers leaves focus on the selected question.
- Player controls have concise action labels. Playback status is announced through a restrained live region; the existing green checkmark and Case File count indicate recorded questions. Hidden answers are not announced before a question is selected.
- Provide a complete, readable transcript for each answer. It remains visible without playing audio; keyboard and touch users can reach it directly.
- Provide pause and replay. No autoplay, timed progression, audio-only information, or required headphones.
- Keep controls operable if the local audio file is absent or fails to load. The question and transcript path still work. A missing clip must not clear or block an existing evidence record.
- Use no invented sound effects. Do not encode emotion as an evidentiary sound cue. Helen's fear is established by her authored words, not by a voice-performance judgement.

## Engine, evidence, and save guarantees

The implementation adds a presentation layer to the existing three question actions. It retains each `id`, `revealWhen`, question label, evidence registry entry, and current gate logic. The evidence grant remains attached to question selection and repeat activation is idempotent through the existing evidence and interview checks. Audio playback, replay, and reading the transcript do not call evidence grants.

The implementation adds no audio position, transcript state, clue, or interview state to persistence. Save envelope version 3 and current migrations/validation remain unchanged. A saved learner who has already asked one or more questions resumes with those existing evidence/interview IDs and may replay/read the corresponding response. A learner with no Chapter I history who enters Chapter II continues to receive the current recap, with no fabricated Chapter I Case File records. Teacher Mode remains read-only and does not expose answers before the learner's attempt or alter evidence.

## Approved runtime scope and evidence mapping — locked

The approved local clips and their SHA-256 hashes are listed in `M07_4_HELEN_AUDIO_ASSETS_QA.md`. Map them to the existing `ch01.testimony` actions only:

| Existing Watson question | Audio file | Existing evidence action |
|---|---|---|
| “Tell us about Stoke Moran.” | `ch01.testimony.helen.answer-01.v01.mp3` | `family` / `ask-family` |
| “What happened to your sister?” | `ch01.testimony.helen.answer-02.v01.mp3` | `sister` / `ask-sister` |
| “Did Julia notice anything unusual?” | `ch01.testimony.helen.answer-03.v01.mp3` | `whistle` / `ask-whistle` |

1. The presentation layer in `src/view/ch01-view.js` uses the three existing question actions, order, IDs, and reveal triggers.
2. Each selected question shows its approved first-person answer and mapped local MP3, with Play, Pause, and Replay controls plus a readable transcript. Audio does not autoplay; missing or failed audio leaves the text and progression available.
3. Question selection records only `family`, `sister`, or `whistle` in the existing Case File, once. Playback and transcript reading do not grant or duplicate evidence.
4. The existing gate into `ch01.closing`, save v3, migrations, and Teacher Mode behavior are retained. No question, quiz, answer-completion gate, or persistent audio/transcript state was added. An answer remains hidden until its Watson question is chosen.
5. The runtime uses local static assets only, keyboard-operable controls, visible focus, mobile touch targets, and the current illustration/layout. No sound effects were added and audio files were not modified.

The author separately approved runtime implementation on 2026-10-13, including replacement of the duplicate third-person response display with the approved first-person answer. The author personally reviewed and approved the finished inline accordion in the live game on 2026-10-13. The implementation above is LOCKED as M07.4 / M07.4.1. Any later runtime change to the testimony requires new author approval.

## Verification record — 2026-10-13

The author approved the implementation and approved first-person answer display on 2026-10-13. Results below distinguish the fixture suite from the live HTTP browser run.

- Final automated suite: `npm test` — 47/47 passed. Includes all three transcript/audio mappings and Play/Pause/Replay mapping, no answer before question selection, no autoplay, unique evidence, save-v3 reload, mobile targets/overflow, and stopping/releasing playback on answer change.
- Static checks: `git diff --check` passed.
- Live HTTP: `http://127.0.0.1:5180/`, actual project server plus isolated Playwright Chrome. All three answers were opened inline in each viewport; each answer panel, question focus, active styling and one-open-at-a-time behavior were checked. Switching after Play stopped and released the previous recording. The save v3 survived reload, and the existing closing action opened the next scene.
- State and access: actual interview evidence and completion checks were preserved; the Chapter I suite verifies no duplicate evidence and all three audio mappings. At 390 × 844 there was no horizontal overflow and the complete selected answer remained in view. `prefers-reduced-motion` was active in the mobile smoke context.
- Diagnostics: no JavaScript page errors. Chrome logged one resource 404 with no URL in the console output; the audio request aborted on question switch as intended. The favicon was not modified.
- Screenshots: the six live HTTP captures are outside the repository at `C:\Users\mulle\.codex\visualizations\2026\10\13\01a13496-f7f6-7e62-be23-9c716a19b30c\m0741-screenshots\` (`desktop-q1-family.png`, `desktop-q2-sister.png`, `desktop-q3-whistle.png`, and corresponding `mobile-*.png`).

Implementation changes are limited to the Chapter I presentation, audio MIME serving, related styles, and regression coverage. The locked script, evidence registry, save format, approved audio bytes, illustrations, and Chapter II content were not changed.
