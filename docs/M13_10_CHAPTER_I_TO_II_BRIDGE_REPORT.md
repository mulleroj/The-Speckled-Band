# M13.10 — Chapter I → Chapter II developer journey

**Result:** The existing Chapter I → II transition now preserves the opt-in M13.9 developer flag and explicitly stops Chapter I testimony audio before navigation. A real Chromium run over the local HTTP server completed Chapter I, Chapter II, and the isolated S01–S06 Chapter III preview in order. Chapter III remains `planned` and unavailable in normal navigation.

## Audit and cause

- Chapter I reaches its ending at `ch01.closing` after the player selects **“Listen to Julia’s last words”**. Entering the closing scene records the approved `lastwords` evidence, and state validation marks Chapter I complete from that scene ID. The ending already had the **“Continue to Chapter II →”** action.
- Chapter II was already `ready` and selectable. `main.js` reads the `chapter=ch02` query, calls the existing `startChapter('ch02', histories)`, retains the Chapter I snapshot, and persists the new active Chapter II state. No second transition mechanism or save migration was needed.
- The transition action assigned `window.location.search = 'chapter=ch02'`. That correctly navigated to Chapter II but discarded all other query parameters, including M13.9’s required `devPreview=ch03`. As a result, the M13.9 button was gated off after a natural Chapter I → II transition. The Chapter II route itself and Chapter II activation worked; the query reset broke the continuous development journey.
- Chapter I’s save-v3 snapshot preserves its reached scene, choices, interviews, evidence IDs and completion state. Evidence acquisition uses the existing idempotent `acquireEvidence`; Chapter II uses that same mechanism for its own records. No save schema or Evidence Board change is necessary.

## Changes

- Chapter navigation in Chapter I and Chapter II now updates only the `chapter` parameter and retains the other query parameters. The Chapter I ending action explicitly stops Helen’s active testimony audio before navigating.
- Chapter II’s existing navigation also stops its shared scene audio before changing chapters. This retains M13.9’s in-memory preview bridge and avoids losing its developer flag when the author uses chapter navigation.
- Added a Chromium test that runs against the actual local static HTTP server. It completes both playable chapters, verifies the seven Chapter I evidence IDs survive, enters Chapter II with the developer flag still present, completes the six Chapter III scenes in order, and confirms the preview adds no Chapter III save record.
- No story text, evidence definitions, audio files, audio manifest, chapter status, save-v3 format, or production evidence behavior was changed.

## Verification

- Chromium end-to-end HTTP journey: **1/1 PASS**. Observed route: Chapter I closing → Chapter II S01 → developer preview S01 → S02 → S03 → S04 → S05 → S06 and the preview ending. The browser confirmed Chapter III is disabled in normal chapter selection, Chapter I’s seven records are preserved, Chapter II evidence is unique, and Chapter III leaves the saved state unchanged.
- The journey exercised scripted interactions in all six preview scenes and checked the seven approved temporary record IDs at S06. These records remain in preview memory and do not enter save-v3 or the production Evidence Board.
- Existing M13.9 Chromium bridge tests: **2/2 PASS** in the full run, including Chapter II audio stop, return, reload, and save preservation.
- Full project suite: **125/125 PASS**, including Chapters I and II, M13.9, all six Chapter III preview suites, and all 123 runtime audio HTTP paths. Loopback HTTP checks ran with the approved local-loopback permission.
- `git diff --check`: **PASS**. Git emitted only existing line-ending conversion notices.
- Audio events were simulated in Chromium to verify pause/stop behavior. The journey did not perform a physical listening review; the author can play existing MP3 files using the scene controls.

## Author procedure

1. In PowerShell, run `npm start` from `C:\Users\mulle\source\The-Speckled-Band`.
2. Open the printed loopback URL with `?devPreview=ch03`, for example `http://127.0.0.1:4173/?devPreview=ch03`.
3. Play Chapter I to its closing scene and use **“Continue to Chapter II →”**. The query retains `devPreview=ch03` during this transition.
4. Complete Chapter II. Use **“Continue to Chapter III S01 · Developer preview”**, then play through S01–S06. Use each **Play audio** control to listen to the existing runtime clips.
5. Return from the preview with its **“Return to completed Chapter II”** button or Escape. Reloading restores the saved Chapter II checkpoint. Chapter III remains transient and planned. Stop the server with Ctrl+C.

## Files changed for M13.10

- `src/view/ch01-view.js` — query-preserving chapter navigation and explicit stop before Chapter II routing.
- `src/view/ch02-view.js` — query-preserving chapter navigation and audio stop on chapter change, preserving M13.9’s loopback-gated bridge.
- `tests/ch01-ch03-journey.test.cjs` — full browser journey over a local HTTP server.
- `docs/M13_10_CHAPTER_I_TO_II_BRIDGE_REPORT.md` — this report.

The worktree contained pre-existing changes and untracked work from earlier milestones. Those files were preserved. No commit or push was made.

## Status

The continuous development journey is testable from the Chapter I opening through the Chapter III preview ending. Chapter III still has no production route, persistence, or production evidence integration. Any activation requires the separate integration and approval gate described by M13.1.
