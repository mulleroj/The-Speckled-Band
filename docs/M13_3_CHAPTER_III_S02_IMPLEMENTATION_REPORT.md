# M13.3 — Chapter III S02 implementation report

**Project:** The Speckled Band  
**Date:** 2026-10-24  
**Scope:** S02 developer preview and S01 → S02 preview transition. Chapter III remains unavailable in normal gameplay.

## Outcome

Implemented S02, “The Old Manor,” in the existing isolated Chapter III preview. S01 now continues into S02 after stopping any active S01 audio. S02 can be completed through either accepted source note or skipped, and offers preview-only restart and return to S01 controls. Neither scene registers with the game router or changes Chapter III's `planned` status.

## Implemented behavior

- Renders the locked S02 opening in order, including Helen's welcome, Holmes's report of Roylott's threat, Helen's concern, and Holmes's safety plan.
- Provides the two approved Watson support choices. Each displays only its selected Watson line and Helen reply; both continue into the same exterior story and activity.
- Renders the locked exterior passage and repair dialogue, then the `ch03.activity.observe-report` prompt.
- Accepts `ch03.s02.source.scaffold` and `ch03.s02.source.helen-belief`; `ch03.s02.source.proved` gives the locked correction and can be retried. Skip completes the preview while retaining all rendered story text.
- Uses the approved S02 illustration and accessible alt text.
- Keeps all state in the current preview mount. S01 has no choice/evidence state to carry forward; S02 choices are transient, and neither valid answer nor skip writes to save or evidence. There is no Case File or Evidence Board connection.
- Return to S01 and restart S02 stop active audio and reset the preview-local choice/activity state.
- Chapter III is still `planned`, has no registered scene IDs, and cannot be entered through the normal game.

## Audio Moment IDs

The existing runtime manifest resolves all 12 assigned moments to their existing paths. Choice-specific Watson/Helen audio is exposed only for the selected response pair.

- `ch03.s02.narration.meet`
- `ch03.s02.helen.welcome`
- `ch03.s02.holmes.report-threat`
- `ch03.s02.helen.realizes`
- `ch03.s02.holmes.safety`
- `ch03.s02.choice-group.helen-response.listen.watson`
- `ch03.s02.choice-group.helen-response.listen.helen-reply`
- `ch03.s02.choice-group.helen-response.stay-near.watson`
- `ch03.s02.choice-group.helen-response.stay-near.helen-reply`
- `ch03.s02.narration.exterior`
- `ch03.s02.holmes.repairs`
- `ch03.s02.helen.repairs`

Playback remains user initiated. The text stays visible if playback is denied or unavailable. Tests used a controlled browser audio stub to verify mapping, failure handling, and stopping; they did not verify physical speaker output. No audio was generated, and no audio, manifest, or visual asset was changed.

## S01 → S02 transition

The S01 continuation control mounts S02 in the same developer preview only after calling the shared `stopSceneAudio()`. Browser tests confirmed that active S01 audio is paused/released, S02 starts at its locked opening with no prior choice or evidence, and no save/evidence writes occur. S02 restart resets its choice and activity state; return remounts S01. No navigation to S03 is included in this milestone.

## Tests

- Targeted Chromium tests: **12/12 PASS** across `tests/ch03-s01.test.cjs` and `tests/ch03-s02.test.cjs`.
- Full project suite: **96/96 PASS** (`npm test`). The suite's local HTTP audio-path check required loopback permission because the default sandbox denied a connection to `127.0.0.1`; with that access the test passed for all 123 runtime audio paths.
- Browser coverage includes approved art and copy order, both dialogue paths, all 12 audio mappings, valid/retry/skip activity behavior, stop-on-transition, restart/return, keyboard, touch, narrow viewport, text availability after audio failure, no evidence/save writes, and Chapter III routing isolation.
- Audio path tests used a browser stub; no claim is made that sound was heard through physical speakers.

## Changed files

- `src/view/ch03-view.js` — added S02 preview renderer and S01 → S02 continuation; added preview-only S02 restart/return.
- `previews/m13.1-ch03-s01/index.html` — updated page title for the two-scene preview.
- `tests/ch03-s01.test.cjs` — updated the S01 completion assertion to cover the S02 transition and audio stop.
- `tests/ch03-s02.test.cjs` — added S02 content, branch, activity, audio, accessibility, state-isolation, and navigation coverage.
- `docs/M13_3_CHAPTER_III_S02_IMPLEMENTATION_REPORT.md` — this report.

## Next-stage boundary

S01 and S02 are connected only in the developer preview. S03 and its evidence events are not implemented or reachable. Before a later integration milestone, Chapter III still needs its remaining scene previews and QA plus a separate save/persistence and activation decision. Normal gameplay, Chapter I/II routing, Case File, Evidence Board, chapter status, and the approved content/asset/audio sources remain outside this implementation.
