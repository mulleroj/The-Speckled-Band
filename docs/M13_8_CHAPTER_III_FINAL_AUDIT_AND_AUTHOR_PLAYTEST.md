# M13.8 — Chapter III Final Audit and Author Playtest

**Audit result:** The isolated S01–S06 preview passes its automated content, browser, asset, audio-path, and regression checks. Chapter III remains `planned`; it is still absent from normal navigation, the scene registry, production save, and active evidence registry. No activation was performed.

## Starting state and scope

- Repository: `C:\Users\mulle\source\The-Speckled-Band`
- Branch: `feat/m06-visual-integration`; HEAD at audit start: `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`.
- The working tree already contained substantial modifications and untracked project work, including the M13.1–M13.7 preview/code/reports, audio, art drafts, Chapter I/II edits, and other WIP. It was preserved. This milestone changed only the author preview entry page, added its local checklist and launcher, added audit tests, and created this report.

## Narrative and evidence audit

The approved `SCRIPT_DRAFT.md`, scene map, evidence plan, M10.4.2 data-contract lock, implementation plan, and runtime content/tests agree on six sequential scenes, five activities, the S01 optional look, and the two supportive S02 response choices. Automated contract checks confirm the approved stable IDs, speaker/text copy, activity prompts/choices/feedback, scene order, and seven source-bound evidence events. No scenario or content source was changed.

The browser audit followed one continuous route through all six scenes with the selected alternate S02 supportive line and retry-then-correct paths in S02–S05. It observed the scene IDs in the locked order and all seven expected records in S06. Those records are carried in the preview’s JavaScript memory only; tests found no local or session storage writes. S06 adds no evidence, score, or future scene and ends before the night watch.

| Coverage | Verified in the continuous browser route | Verified in isolated scene tests |
|---|---|---|
| Main scene order and S05→S06 completion | Yes, on the repository static server | S01→S02 through S05→S06 transition tests also pass |
| S02 choices/activity | Alternate supportive response; an unsupported claim retries, then Helen’s testimony continues | Both supportive responses, both valid source notes, retry and skip |
| S03 activity | Wrong order retries, then accepted order | Retry, skip, evidence timing, restart/re-entry |
| S04 activity | Wrong source retries, then Helen’s belief continues | All response choices, skip, evidence timing, restart/re-entry |
| S05 staged details/activity | Staged scene and wrong claims retry before the neutral note continues | Safe/saucer/chair/lash interactions, retry, skip, evidence timing, restart/re-entry |
| S06 ending | Accepted choice completes the chapter | All three choices revise, skip, restart from S01, and no new evidence |
| S01 optional look and scene returns | Not included in this continuous route | Optional look, keyboard/touch, S02 return/restart and S03–S05 re-entry paths |

The alternate branches and skip/return routes above were not all combined into one long session; the report distinguishes those isolated checks from the single continuous route.

## Visual and accessibility audit

All six approved story PNGs are present, load at 1536 × 1024 in browser tests, and their SHA-256 values match their individual Visual Locks:

| Scene | SHA-256 |
|---|---|
| S01 | `EF786FE7056319BF20184D742B9DA3325DB70B022B5C30853EB760D7851DF6FA` |
| S02 | `1682B7F235AFDEE52EDA5C401CCBA2694E115335302D4E4AEA92CDFC94FE9DB4` |
| S03 | `786E5CE28E811D90C7B1698D025E7955E6F47E25FE9ABA82FE7F8B2E70D86ED8` |
| S04 | `49EBA7E49395C4CA842817B9408D9E5BDAD83FAFB8496ABC9FEC84CE0D5B431A` |
| S05 | `F40CB6820F5BEACE41C8B87E42F9899C7E9319D257DF87E6B0DD08D9A0835302` |
| S06 | `1EE371560C4F82364017D2ABAD0ACC035F229CF84034E9C8FEB3BB6DAEB0721D` |

The three investigation masters remain distinct approved environment assets and are covered by their M10 tests. Chromium walked S01–S06 at **390 px, 768 px, and 1280 px**; each scene stayed within the viewport without horizontal overflow. The test also verified a named keyboard-focused audio control with a visible focus outline, Enter-key activation, and targets at least 24 CSS px. Scene-specific tests cover keyboard and touch interaction, focus return, labels/status, and reduced motion in the existing shared exploration UI.

The developer preview’s ivory text on dark green is **12.79:1**, its gold headings on that background **11.12:1**, and ivory controls on their green background **10.39:1** (calculated from the preview CSS colors). Story text stays in the DOM when audio fails. No blocking visual or keyboard issue surfaced in automated review. **A screen-reader session and the author’s subjective visual/narrative review remain outstanding.**

## Audio event audit

Chapter III has 70 story Audio Moment IDs: 66 stable story-block mappings and four S02 branch-reply mappings, as recorded in M12.3. The per-scene Chromium suites check the assigned IDs/text and existing files; the complete project audio HTTP test checks all **123/123** existing runtime MP3 paths, including all 70 Chapter III paths. The preview’s player waits for a user action, replaces/stops the preceding clip, stops on scene change/page exit, and leaves the source text available after playback failure. S06’s three optional final replies are text-only per contract and are not audio moments.

Automated browser audio used controlled `Audio` stubs for event, stop, replacement, and failure behavior. HTTP tests verified the real static server’s MP3 responses. **No physical speaker/headphone listening was performed, so physical audio QA is not marked PASS.** M12.3 also records 35 runtime selections as `AUTHOR_REVIEW_SELECTION_ONLY`; the author should review these in context and resolve any remaining audio selections before activation.

## Test results

- Targeted Chapter III contracts, scene tests S01–S06, author checklist test, and local-server audit journey, run serially: **45/45 PASS**.
- New browser journey against the project’s actual static request handler: **PASS** at 390/768/1280 px. It exercised the selected supported path, retry/correction in S02–S05, seven carried records, S06 completion, keyboard focus/activation, and storage isolation.
- Author checklist Chromium export test: **1/1 PASS**; downloaded JSON retained scene comments and the page wrote no browser storage.
- Full project suite, `npm test`: **122/122 PASS**, including Chapters I/II and all M10 suites.
- Runtime audio paths: **123/123** served successfully by the local HTTP test; no 404s.
- `git diff --check`: **PASS**, with only existing line-ending conversion notices for previously modified files.

The loopback HTTP check initially requires local server access, which the default sandbox denied in an earlier run. The final targeted and full runs used the approved scoped loopback procedure; no network or security restriction was bypassed.

## Author playtest instructions

Prerequisite: Node.js 20+ and the repository’s installed npm dependencies. No coding is needed.

1. Double-click `previews/m13.1-ch03-s01/open-author-preview.cmd` in the project folder. It starts the existing static server and opens the local preview at `http://127.0.0.1:4173/previews/m13.1-ch03-s01/index.html`.
2. The page is served only on this computer’s loopback address. Click **Play audio** beside a line to hear its existing MP3. Work through S01–S06 in order; the temporary records disappear when the preview is restarted or the page is closed. No game save or production evidence is written.
3. Click **Open the author playtest checklist**. Mark each scene, note an exact line or moment, and use the whole-chapter fields for transitions, responsive layout, and listening. **Download comments as JSON** saves a local file; comments are not uploaded or stored by the page.
4. Close the preview browser tab and the separate server terminal window to stop the local server. If port 4173 is already occupied, follow the message in that terminal rather than starting a second server on another exposure/interface.

Checklist file: `previews/m13.1-ch03-s01/author-playtest.html`.

## Files added or changed for M13.8

- `previews/m13.1-ch03-s01/index.html` — link to the author checklist.
- `previews/m13.1-ch03-s01/author-playtest.html` — scene checklist and local JSON export.
- `previews/m13.1-ch03-s01/open-author-preview.cmd` — double-click local-only launcher.
- `tests/ch03-author-playtest.test.cjs` — checklist and JSON export browser test.
- `tests/ch03-final-audit.test.cjs` — continuous local-server route, three viewport widths, keyboard/focus, and transient-state audit.
- `docs/M13_8_CHAPTER_III_FINAL_AUDIT_AND_AUTHOR_PLAYTEST.md` — this report.

No commit or push was made. No Chapter III status, production save/evidence, approved script, Visual Lock, or audio manifest/file was changed.

## Activation blockers / next gate

1. The author’s manual end-to-end playtest is pending, including physical listening to the runtime audio and follow-up on the 35 `AUTHOR_REVIEW_SELECTION_ONLY` items. The new checklist is prepared for that review.
2. The plan’s separate integration decision remains open: define and approve Chapter III production routing, persistence/migration from the current save-v3 boundary, evidence/Case File integration, and their regression criteria.
3. A manual screen-reader review and human confirmation of scene pacing/visual crops remain outstanding. Automated checks found no blocker, but do not substitute for that review.
4. Any move from `planned` or any public activation requires a separate explicit authorization after the integration gate and author review. Keep Chapter III inactive until then.
