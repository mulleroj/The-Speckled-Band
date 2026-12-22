# M13.9 — Chapter II → Chapter III developer bridge

**Result:** The completed Chapter II now offers an opt-in, loopback-only route into Chapter III S01. The bridge mounts the existing S01 view in a temporary modal over the Chapter II page. Chapter III remains `planned`, absent from normal chapter navigation and production save/evidence systems.

## Audit findings

- Chapter II ends in `ch02.s06.journey-begins` (“The Journey Begins”). Its final activity asks what Holmes and Watson can observe for themselves. Selecting an allowed answer sets `state.completed = true`, saves the final choice and Chapter II progress through the existing save-v3 writer, and displays the departure passage and Case File action.
- Chapter completion is stored in the Chapter II snapshot (`completed`, `sceneId`, choices and clues). The save envelope identifies Chapter II as active. Existing chapter history preserves Chapter I independently.
- Normal chapter navigation iterates the manifest and disables chapters whose status is not `ready`. Chapter III is `planned`, with no entry scene or registered scene IDs. `startChapter` and the scene registry also reject it.
- S01 has no required incoming facts or seed evidence. Its approved entry is `ch03.s01.arrival-leatherhead`, mounted by `mountChapterThreeS01`; its optional look action creates no evidence.
- Save-v3 validates and retains only Chapter I and II histories. Chapter III’s seven preview records are held by the isolated scene views in JavaScript memory. The active Evidence Board and production evidence registry are Chapter I/II systems.
- No save-v3 or Evidence Board change is needed for this developer bridge. A persistent, reloadable Chapter III playthrough would require a separate save and evidence integration decision, as M13.1 specifies. This change does not make that integration or activate the chapter.

## Implemented bridge

After Chapter II is completed, the button **“Continue to Chapter III S01 · Developer preview”** appears only when both conditions hold:

1. The page is served from `localhost`, `127.0.0.1`, or `[::1]`.
2. The URL includes `devPreview=ch03`.

Activating it stops the shared scene audio player, dynamically loads the existing Chapter III view, and mounts S01 in a modal on the same page. This keeps the completed Chapter II state and current page alive underneath the preview. The modal has a return button and also stops audio if dismissed with Escape. Returning leaves Chapter II visible with its saved choices and evidence intact. Reloading returns to the existing Chapter II save checkpoint; Chapter III preview choices and records are intentionally transient and are not saved.

Chapter III does not pass state into the Chapter II Evidence Board, change the active chapter ID, update the chapter manifest or registry, or write any preview data to local/session storage. Normal hosts and local sessions without the explicit URL flag do not show the bridge.

## Verification

- Targeted Chromium bridge tests: **2/2 PASS**. They complete Chapter II, verify the bridge is gated, enter S01, check that simulated Chapter II audio receives `pause`, compare the save string before and after entry/return, confirm Chapter II evidence IDs are unchanged, return, reload, and verify no Chapter III snapshot was added.
- The same tests confirm the bridge is absent on a non-loopback host even with the query flag and on loopback without the flag.
- Full project suite: **124/124 PASS**, including Chapter I/II, all Chapter III preview suites, and all 123 runtime audio HTTP paths. The first sandboxed run was 122/124 because loopback HTTP access was denied by `EACCES`/`ERR_NETWORK_ACCESS_DENIED`; rerunning `npm test` with the project’s approved local-loopback permission passed. No files or network services outside the test run were changed.
- `git diff --check`: **PASS**. Git printed line-ending conversion notices for existing modified files; it reported no whitespace errors.
- Audio stop was checked with the suite’s mocked `Audio` implementation. The full suite confirms the runtime paths return MP3 responses. No physical listening test was performed.

## Author test procedure

1. In PowerShell, open the source checkout and run `npm start`.
2. Open the server’s printed loopback URL, adding `?chapter=ch02&devPreview=ch03` (for example, `http://127.0.0.1:4173/?chapter=ch02&devPreview=ch03`).
3. Complete Chapter II through the final observation question. The developer button appears on the departure scene.
4. Click **“Continue to Chapter III S01 · Developer preview”** to begin the existing six-scene preview. Click a scene’s **Play audio** control to hear its existing runtime MP3.
5. Use **“Return to completed Chapter II”** or press Escape to leave the preview. Reloading the page returns to the saved Chapter II checkpoint. Stop the local server with Ctrl+C when finished.

This procedure uses the existing loopback-only static server. Chapter III progress and evidence from the preview do not survive reload and do not enter production save or evidence.

## Files changed for M13.9

- `src/view/ch02-view.js` — loopback and query gated entry, temporary same-page modal, audio stop and return handling, and the completed-Chapter-II button.
- `tests/ch02-ch03-bridge.test.cjs` — targeted Chromium coverage for completion, gating, S01 entry, audio stop, state preservation, return, and reload.
- `docs/M13_9_CHAPTER_II_TO_III_BRIDGE_REPORT.md` — this audit and test report.

The worktree contained extensive pre-existing WIP, including other Chapter II edits and Chapter III preview assets, reports, code, and tests. It was preserved. No audio, manifest, scenario, save schema, production evidence, or chapter activation was changed. No commit or push was made.

## Remaining gate

This is a development-only same-page bridge, not production Chapter III integration. Before public activation, complete the separately scoped save/persistence and evidence design, then authorize and test the corresponding router, registry, Case File, and release changes. Until then Chapter III must remain `planned`.
