# M13.2 — Chapter III S01 implementation report

**Project:** The Speckled Band  
**Date:** 2026-10-24  
**Scope:** Isolated S01 developer preview; no public Chapter III activation.

## Outcome

Implemented the first S01 vertical slice at `previews/m13.1-ch03-s01/index.html`, rendered by `src/view/ch03-view.js`. The preview uses the locked S01 content in `src/content/ch03.js`, the approved Leatherhead illustration, and the existing M12.3 runtime audio player and manifest. It is not linked from the game and does not register a scene with the application.

Chapter III remains `planned`, with no registered scene IDs. The preview keeps only transient UI state: it does not write a save, grant evidence, or expose Case File or Evidence Board controls. This follows the Stage 1 acceptance criteria in M13.1.

## Scope decision against the general request

The general M13.2 request mentions evidence and Case File/Evidence Board integration. The approved M13.1 S01 contract expressly specifies no activity, evidence, evidence grant, or save integration; Stage 1 requires an isolated in-memory preview with zero save/evidence writes. S01 also contains no scene choice or branch. The implementation therefore does not add those behaviors or invent evidence. The optional look action focuses/highlights the existing house narration without duplicating it or changing progression.

## Implemented behavior

- Renders all six locked S01 blocks in source order with their stable content IDs and approved text/speaker labels.
- Shows the author-approved 1536 × 1024 scene illustration with descriptive alt text and responsive `contain` sizing.
- Provides one play control per block. Playback remains user initiated through the shared player; denied playback leaves the copy available.
- The optional “Look across the fields.” action is repeatable, keyboard operable, and touch operable. It highlights/focuses the already rendered house description and adds no story text or state branch.
- “Finish S01 preview” stops active scene audio and displays a preview-only end message. It does not navigate into S02 or activate Chapter III.
- Preview is an explicit standalone URL, marked developer-only and `noindex`; no link was added to the public game.

## Audio Moment IDs

Each ID is bound through its exact approved text in the existing M12.3 manifest. No audio file or manifest was modified.

- `ch03.s01.narration.arrival`
- `ch03.s01.narration.house`
- `ch03.s01.holmes.question`
- `ch03.s01.driver.confirm`
- `ch03.s01.narration.path`
- `ch03.s01.driver.path`

## Visuals and evidence

- Visual: `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png`, as specified by the S01 visual lock. Chromium verified it loads at its natural 1536 px width; the mobile preview uses a responsive image without horizontal overflow.
- Evidence: none. S01 has no approved evidence event or grant.
- Case File / Evidence Board: unchanged and intentionally not connected in this isolated stage.

## Tests

Targeted Chromium tests: **5/5 PASS** (`node --test tests/ch03-s01.test.cjs`). They cover exact ordered content IDs, the approved art, all six text-to-audio mappings, no autoplay, denied audio, optional look behavior, keyboard and touch operation, no horizontal overflow, stop-on-preview-exit, no save/evidence writes, and Chapter III remaining isolated.

Full project suite: **89/89 PASS** (`npm test`). This includes the Chapter I/II regression checks and the existing audio-runtime integrity checks: 123/123 unique runtime mappings, matching selected/source hashes, and successful MP3 responses for all 123 paths. The local-loopback check required a scoped permission because the default sandbox returned `EACCES`; it passed with loopback access enabled.

Audio playback in the S01 browser test was exercised with a controlled browser `Audio` stub to verify user initiation, mapping, failure handling, and stopping. No claim is made that the test listened to physical audio output.

## Changed files

- Added `src/view/ch03-view.js`.
- Added `previews/m13.1-ch03-s01/index.html`.
- Added `tests/ch03-s01.test.cjs`.
- Added this report.

No existing game router, Chapter I/II view, content contract, runtime manifest, or audio/image asset was changed for M13.2. Pre-existing working-tree changes were retained.

## Incomplete work and recommendation for S02

S01 is a content-complete isolated preview, not a production chapter scene. It has no production navigation, save/persistence, Case File, Evidence Board, or evidence event wiring; these remain outside M13.1 Stage 1 and require the later integration gate. Browser layout and interaction were tested at desktop and narrow/mobile dimensions, but physical-device/screen-reader review and audible speaker output were not performed.

For S02, extend the same isolated preview/view only after S01 copy, accessibility, image, and audio review. Implement its locked two Watson support choices and `observe-report` activity (two accepted answers, one retry answer, and skip) without evidence grants; test all 12 S02 audio mappings and keep application routing, saves, and Chapter III status unchanged.
