# M13.7 — Chapter III S06 Implementation Report

**Status:** Implemented and verified in isolated developer preview. Chapter III remains `planned` and unavailable through normal game navigation.

## Implemented

- Added `mountChapterThreeS06` to `src/view/ch03-view.js`. It uses the approved S06 scene contract, renders all 13 locked story blocks in order, and loads the approved daytime illustration. The approved PNG hash was checked against M09.6: `1EE371560C4F82364017D2ABAD0ACC035F229CF84034E9C8FEB3BB6DAEB0721D`.
- Added the S05 ending’s **Continue to S06 preview** route. It passes the seven valid S03–S05 record IDs in memory. S06 displays those carried preview notes and grants no new evidence or score.
- Implemented `ch03.activity.question-to-carry`: all three approved questions are accepted and revisable; the exact mapped Holmes reply appears as text. The allowed skip displays its locked outcome. Either finishing after a selection or skipping closes Chapter III before the night watch. There is no Chapter IV or night-scene route.
- Added a restart control that returns to S01 and resets the in-memory preview journey. Scene mounts and completion stop current audio. Story text remains available if playback fails; no audio autoplays.
- Updated the isolated preview’s title and note to cover S01–S06.

No scenario source, content contract, audio manifest, audio file, evidence registry, production save, or normal-game chapter registration was changed.

## S06 audio moments

All 13 IDs resolve to the existing manifest entries and MP3 paths, with manifest text matching the locked source blocks:

`ch03.s06.narration.lawn`, `ch03.s06.holmes.advice`, `ch03.s06.helen.agrees`, `ch03.s06.holmes.crown-question`, `ch03.s06.helen.crown`, `ch03.s06.holmes.window-visible-question`, `ch03.s06.helen.window-visible`, `ch03.s06.holmes.plan`, `ch03.s06.helen.move`, `ch03.s06.holmes.watch-plan`, `ch03.s06.helen.ask-cause`, `ch03.s06.holmes.withhold`, `ch03.s06.narration.crown`.

The three optional activity replies remain text-only as specified by the plan; they have no audio mapping. Browser audio checks used a controlled `Audio` stub to verify user initiation, replacement/stop behavior, transition stopping, and text fallback. **No physical listening test was performed.**

## Verification

- Targeted S06 Chromium suite: **4/4 PASS**. Covers locked copy and image, all 13 IDs and files, seven carried records, all question choices and revision, Enter-key activation, skip, touch, audio failure, no autoplay, S05→S06 audio stop, restart at S01, and absence of persistent storage writes.
- Automated continuous preview journey: **S01 → S02 → S03 → S04 → S05 → S06**, in the expected order. It exercises the approved activity path in each scene and verifies S06 receives exactly the seven temporary S03–S05 records.
- Per-scene Chromium tests cover all **70** Chapter III story Audio Moment IDs across S01–S06; the S06 test checks each assigned manifest path and existing MP3 file.
- Full project suite, `npm test`: **120/120 PASS**, including Chapters I/II, all six Chapter III previews, investigation previews, and the 123-path runtime audio HTTP check. The sandbox initially denied the suite’s temporary loopback listener (`EACCES`); the same full suite then passed using the project’s permitted local-loopback test procedure.
- `git diff --check`: **PASS**. Git emitted only line-ending conversion notices for existing modified files; no whitespace errors were reported.
- The normal app’s Chapter III contract remains `planned` with no registered scene IDs; tests confirm no S06 runtime mount or preview link is present in the public entry point.

## Files changed for M13.7

- `src/view/ch03-view.js` — S05→S06 preview route and S06 view/activity.
- `previews/m13.1-ch03-s01/index.html` — preview title and temporary-note scope.
- `tests/ch03-s06.test.cjs` — targeted Chromium coverage and continuous six-scene path.
- `docs/M13_7_CHAPTER_III_S06_IMPLEMENTATION_REPORT.md` — this report.

All other modified or untracked working-tree files predate this milestone and were preserved. No commit or push was made.

## Readiness and remaining work

The six-scene developer preview is connected and passes the current automated suite. S06 has no implementation blocker for proceeding to a final Chapter III game audit. Before any activation, review the complete chapter with the author-approved release gate, perform a human narrative and accessibility playthrough, and separately authorize any production registration. Chapter III remains inactive until then.
