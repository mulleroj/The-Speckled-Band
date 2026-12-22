# M13.5 — Chapter III S04 implementation report

**Project:** The Speckled Band  
**Date:** 2026-10-24  
**Scope:** S04 developer preview and S03 → S04 continuation. Chapter III remains `planned` and is not registered in normal gameplay.

## Outcome

Implemented S04, “Unusual Details,” in the isolated Chapter III preview. The completed S03 preview now continues to S04. The normal router, chapter manifest, save state, and production evidence registry remain unchanged.

## Implemented behavior

- Renders the locked S04 opening dialogue and narration in approved order, with the approved narrative illustration kept separate from the no-character M10.1 Julia’s Bedroom master.
- Reuses the locked M10.1 transient room interaction: Bell Rope and Small Opening; optional points-of-interest markers; image targets and equivalent text list; approved observations, questions, answers, feedback, keyboard focus, and touch targets. Exploration is not an additional required activity and grants no evidence.
- Implements `ch03.activity.rope-provenance` after Helen’s belief and date testimony. The Helen-belief choice continues. The observation and verified choices show their locked corrections and allow unlimited retry. Skip shows the locked recap and continues through the same narration and source events.
- Shows the rope test, Watson’s “No bell rang,” Holmes’s no-wire confirmation, Holmes’s identification of the opening, and the locked closing narration. No cause or later solution is disclosed.
- Grants `julia-room-bell-rope` only after `ch03.s04.holmes.no-wire` and `julia-room-ventilator` only after `ch03.s04.holmes.identifies-opening`. Cards use the approved contracts and keep Helen’s belief/date attributed to her.
- Carries the three S03 preview records into S04 in memory on the direct continuation. S04 restart retains those three carried records but resets S04 activity/evidence; returning to S03 restarts its preview and its own projection. No save, Case File, Evidence Board, or production registry is used.
- Stops active audio at S03 → S04 and when S04 completes. Restart and return controls are confined to the preview.

## Audio Moment IDs

All ten assigned IDs resolve to their existing runtime manifest entries and MP3 files. Audio remains user initiated, the shared player stops the previous clip before another, and readable text remains present if playback fails.

- `ch03.s04.narration.room`
- `ch03.s04.holmes.rope-question`
- `ch03.s04.helen.rope-belief`
- `ch03.s04.holmes.ventilator-date-question`
- `ch03.s04.helen.ventilator-date`
- `ch03.s04.narration.rope-test`
- `ch03.s04.watson.no-bell`
- `ch03.s04.holmes.no-wire`
- `ch03.s04.holmes.identifies-opening`
- `ch03.s04.narration.question`

Audio verification used a controlled browser `Audio` stub to check ID/path mapping, user initiation, no overlap, stop-on-transition, and failure fallback. Physical speaker output was not tested. No audio file, manifest, or canonical audio was changed.

## Tests and verification

- Targeted S04 Chromium tests: **7/7 PASS**.
- Full project suite (`npm test`): **110/110 PASS**, including Chapter I/II regression, S01–S03, investigation UX prototypes, and all 123 existing runtime audio HTTP paths.
- `git diff --check`: **PASS**, exit code 0. Git emitted line-ending advisories for pre-existing dirty files; no whitespace errors were reported.
- Browser checks cover approved image dimensions and distinct master, exact story and audio ordering, both M10.1 objects and approved copy, touch and keyboard operation, retry/accepted/skip routes, event timing and deduplication, three-record handoff, audio stop, restart/re-entry, failed-audio text fallback, no storage writes, and normal-routing isolation.

The browser audio tests verify mocked playback behavior and asset paths; they do not establish that a human listened to the clips.

## Changed files

- `src/view/ch03-view.js` — S03 → S04 preview continuation, S04 story and M10.1 interaction, transient S03 record handoff, S04 evidence projection, retry/skip and restart/return behavior.
- `previews/m13.1-ch03-s01/index.html` — preview title and temporary-record notice updated through S04.
- `tests/ch03-s04.test.cjs` — focused S04 and S03 → S04 browser coverage.
- `docs/M13_5_CHAPTER_III_S04_IMPLEMENTATION_REPORT.md` — this report.

All existing working-tree changes and untracked assets/reports were preserved. No commit, push, activation, audio generation, credit use, save write, or production evidence write was performed.

## Readiness for S05

S04 is complete within the isolated preview and ends after its scripted activity, story events, and closing narration. The next preview stage can implement S05 using its own approved story, visual, evidence, and M10.3 phase contracts. Chapter III remains unavailable in normal gameplay pending the later integration and activation decisions described in M13.1.
