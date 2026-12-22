# M13.6 — Chapter III S05 implementation report

**Project:** The Speckled Band  
**Date:** 2026-10-24  
**Scope:** S05 developer preview and S04 → S05 continuation. Chapter III remains `planned` and is not registered in normal gameplay.

## Outcome

Implemented S05, “Roylott’s Room,” as the fifth scene in the isolated S01 → S02 → S03 → S04 → S05 preview. The S04 completion control passes the five earlier in-memory preview record IDs into S05. The normal router, chapter manifest, save state, and production evidence registry remain unchanged.

## Implemented behavior

- Renders the exact S05 story blocks and approved character-led narrative illustration. The approved empty Roylott’s Room master remains a separate exploration image.
- Stages the M10.3 exploration with story progress:
  1. Safe exchange: only the closed iron safe is available; no saucer action yet.
  2. Milk and animal report: the safe and its contextual saucer action are available; there is no saucer hotspot.
  3. Chair examination: safe, contextual saucer action, and plain wooden chair are available; the lash remains absent from the interactive DOM and accessibility tree.
  4. Lash exchange: all four approved details are available. The safe remains closed, Holmes’s chair result is not disclosed, and the lash purpose remains unknown.
- Reuses M10.3’s locked copy, geometry, answer-first observations, contextual saucer interaction, equivalent action list, points-of-interest control, examined/answered states, keyboard and touch support, and transient component state. The exploration does not gate story progression or grant evidence.
- Implements `ch03.activity.record-objects` after Watson’s lash answer. Only `ch03.s05.objects.neutral` continues; the animal and solution claims show their locked corrections and allow retry. Skip preserves the source events and shows the contract’s skip outcome.
- Shows Holmes’s exact approved exit line after either the accepted answer or skip.
- Carries the three S03 and two S04 records into S05 only as in-memory preview records. S05 adds `roylott-room-milk-saucer` after `ch03.s05.narration.milk` and `roylott-room-looped-lash` after `ch03.s05.narration.lash`. Interaction, answer, and skip do not trigger either record. Restart retains only the five prior records; returning to S04 remounts its scene and regenerates only S03’s opening projection.
- Stops active audio on S04 → S05, on each phase’s story continuation, and on S05 completion. Restart and return remain preview-only.

## Audio Moment IDs

All twenty assigned S05 IDs resolve to existing runtime manifest entries and MP3 files. Playback is user initiated; the shared player stops the prior clip before a new one, and text stays available on playback failure.

- `ch03.s05.narration.enter`
- `ch03.s05.narration.safe`
- `ch03.s05.holmes.safe-question`
- `ch03.s05.helen.safe-report`
- `ch03.s05.holmes.safe-followup`
- `ch03.s05.helen.safe-memory`
- `ch03.s05.holmes.cat-in-safe`
- `ch03.s05.helen.cat-in-safe`
- `ch03.s05.holmes.milk-notice`
- `ch03.s05.narration.milk`
- `ch03.s05.helen.animals`
- `ch03.s05.holmes.chair-intro`
- `ch03.s05.narration.chair`
- `ch03.s05.holmes.chair-result`
- `ch03.s05.narration.chair-limit`
- `ch03.s05.holmes.notice-lash`
- `ch03.s05.narration.lash`
- `ch03.s05.holmes.ask-lash`
- `ch03.s05.watson.lash-answer`
- `ch03.s05.holmes.leave`

Browser audio verification used a controlled `Audio` stub for ID/path mapping, play-on-interaction, no overlap, and transition stopping. It does not represent physical listening. No audio, manifest, or canon file was changed.

## Tests and verification

- Targeted S05 Chromium suite: **6/6 PASS**.
- Full project suite (`npm test`): **116/116 PASS**, including Chapter I/II, S01–S04, M10.1–M10.3, and HTTP checks for all 123 existing runtime audio paths.
- `git diff --check`: **PASS**, exit code 0. Git emitted line-ending advisories for pre-existing dirty files only.
- Browser coverage includes exact story and audio ordering, both approved images, four staged availability sets, absence of later targets before their phase, safe and saucer/case/chair/lash interactions, answer-first text, retry/accepted/skip, evidence timing and uniqueness, prior-record carry, S04 audio stop, keyboard and touch input, failed-audio text fallback, restart/re-entry, no save writes, and inactive normal routing.

## Changed files

- `src/view/ch03-view.js` — S04 → S05 continuation, staged S05 story and M10.3 exploration, preview evidence carry/projection, activity, and restart/return behavior.
- `previews/m13.1-ch03-s01/index.html` — preview title and temporary-record notice updated through S05.
- `tests/ch03-s05.test.cjs` — focused S05 and S04 → S05 Chromium coverage.
- `docs/M13_6_CHAPTER_III_S05_IMPLEMENTATION_REPORT.md` — this report.

Existing working-tree changes and untracked assets/reports were retained. No commit, push, activation, save write, production evidence write, audio generation, or credit use was performed.

## S06 handoff and readiness

S05 renders the approved `ch03.s05.holmes.leave` line, which leads the party out to the lawn, and its preview ends there. The checkout has no S06 view or preview transition handler yet. Therefore this milestone does not provide a clickable S05 → S06 scene transition; implementing S06 itself is outside the S05 scope and remains the next stage. The S05 end state is ready for that integration, with all seven preview evidence IDs available in memory.

Chapter III remains unavailable in normal gameplay pending all scene previews and the later integration/activation decisions in M13.1.
