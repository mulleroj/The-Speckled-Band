# M13.4 — Chapter III S03 implementation report

**Project:** The Speckled Band  
**Date:** 2026-10-24  
**Scope:** S03 developer preview, S02 → S03 transition, and preview-only evidence projection. Chapter III remains unavailable in normal gameplay.

## Outcome

Implemented S03, “The Three Windows,” in the existing S01 → S02 developer preview. S02 now continues to S03 after its accepted `observe-report` answer or skip. S03 ends with preview-only restart and return-to-S02 controls; it does not navigate to S04. The normal application router, chapter manifest, save state, and active evidence registry remain unchanged.

## Implemented behavior

- Renders the locked S03 story blocks in their approved order and text. The approved narrative illustration with Holmes, Watson, and Helen remains distinct from the approved no-character architecture master used for exploration.
- Reuses `mountInvestigationRoom()` for the locked M10.2 positional exploration: Left, Middle, and Right window; approved target coordinates; answer-first observations; accessible image targets and equivalent list; optional markers; middle-window shutter detail; and its approved retry/correct feedback. These exploratory answers are transient and never grant evidence.
- Keeps the M10.2 exploration separate from the required `ch03.activity.map-windows` activity. A preview continuation control proceeds to Holmes's scripted shutter check without requiring clicks on particular windows.
- Shows Holmes's request, Watson's complete shutter-test narration, and Holmes's result before presenting `map-windows`. Both wrong room orders show the locked correction and allow retry. The accepted order continues. Skip presents the contract's recap before the corridor story. Both routes then render the locked corridor exchange and end S03.
- Adds a preview-only evidence projection. `bedroom-windows`, `room-order-report`, and `julia-room-shutters` appear once each after their respective source blocks. Descriptions and source classifications come from `chapterThree.evidenceContracts`; no hotspot or answer triggers a record. The projection is in-memory and is not the Case File, Evidence Board, or production evidence registry.
- S02 completion stops its active audio and exposes Continue to S03. S03 initializes with its opening story and two source records, without carrying the S02 response or activity state. Restart and return remount the relevant preview from its start and reset local state.
- All story audio is user initiated through the shared player. Scene/stage transitions stop current audio, and readable text remains present after an audio failure.

## Audio Moment IDs

All nine assigned story moments resolve to existing runtime manifest entries and MP3 files. No new audio was generated; the manifest, source audio, and canon audio were not changed.

- `ch03.s03.narration.windows`
- `ch03.s03.holmes.map`
- `ch03.s03.helen.map`
- `ch03.s03.holmes.close-shutters`
- `ch03.s03.narration.shutter-test`
- `ch03.s03.holmes.shutter-result`
- `ch03.s03.holmes.corridor-question`
- `ch03.s03.helen.corridor`
- `ch03.s03.narration.entry`

Browser audio tests used a controlled `Audio` stub to verify manifest paths, user initiation, no overlap, stop-on-transition, and failure fallback. Physical speaker output was not tested.

## Evidence event behavior

| Evidence ID | Source event | Preview trigger |
|---|---|---|
| `bedroom-windows` | `ch03.s03.event.windows` | After `ch03.s03.narration.windows` |
| `room-order-report` | `ch03.s03.event.room-order` | After Helen's `ch03.s03.helen.map` testimony |
| `julia-room-shutters` | `ch03.s03.event.shutter-test` | After Holmes's `ch03.s03.holmes.shutter-result` |

The trigger is independent of M10.2 exploration, activity answers, skip, or audio playback. The S03 preview reload/restart recreates its in-memory projection from the story source events; it writes no save and does not alter game evidence.

## Tests and verification

- Targeted S01, S02, and S03 Chromium tests: **19/19 PASS** (5 S01, 7 S02, 7 S03).
- Full project suite: **103/103 PASS** (`npm test`), including Chapter I/II browser regressions and all 123 existing runtime audio HTTP paths.
- `git diff --check`: **PASS**, exit code 0. Git printed existing LF-to-CRLF advisory messages for unrelated dirty working files; no whitespace errors were reported.
- Browser coverage includes exact S03 story order, separate approved images, all nine audio mappings, M10.2 keyboard/touch interactions and answer-first reveal, source-event timing and deduplication, both retry choices, accepted answer, skip recap, S02 → S03 audio stop, restart/re-entry, text availability after audio failure, zero save writes, and Chapter III routing isolation.

## Changed files

- `src/view/ch03-view.js` — S02 → S03 continuation, S03 renderer, M10.2 interaction reuse, story audio, and source-bound temporary evidence projection.
- `previews/m13.1-ch03-s01/index.html` — loads the shared investigation styling, updates the developer-preview title, and clarifies that S03 records are temporary.
- `tests/ch03-s03.test.cjs` — added focused S03 and S02 → S03 browser coverage.
- `docs/M13_4_CHAPTER_III_S03_IMPLEMENTATION_REPORT.md` — this report.

Pre-existing changes and untracked M13/audio/visual WIP were retained. No audio manifest, MP3, approved image, content contract, save code, normal-game route, or Chapter I/II implementation was changed for M13.4. No commit, push, or activation was performed.

## Readiness for S04

S03 is complete within the isolated preview, and its endpoint is the scripted entry into the middle room where S04 begins. S04 itself is not mounted or reachable as a fourth scene. Its approved story/visual contracts and M10.1 interaction lock remain the inputs for a separate S04 milestone. Chapter III still requires the remaining scene previews and a separate integration/save/activation decision before it can enter normal gameplay.
