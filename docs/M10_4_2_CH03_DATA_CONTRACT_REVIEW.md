# Chapter III Data Contract Review

**Status: AUTHOR APPROVED – DATA CONTRACT LOCKED**
**Author approval: 17 October 2026**
**Approved title: Chapter III – The House of Secrets**

The author approved the title and confirmed the six scenes, five story activities, seven evidence contracts, and approved English copy. The existing `title: 'The House of Secrets'` in `src/content/ch03.js` is approved and unchanged. The final contract is recorded in [M10_4_2_CH03_DATA_CONTRACT_LOCK.md](M10_4_2_CH03_DATA_CONTRACT_LOCK.md).

This review preserves the original M10.4.2 verification and its historical one-time Playwright failure note. It does not activate Chapter III, register scenes in the application, grant evidence, or change persistence.

## Scope and files

New files in this milestone:

- `src/content/ch03.js` — standalone, frozen content contracts for the six scenes, five required story activities, evidence records/events, approved art and investigation location references.
- `tests/ch03-data-contracts.test.cjs` — contract and non-activation checks.
- `docs/M10_4_2_CH03_DATA_CONTRACT_REVIEW.md` — this author review.

No Chapter III changes were made to the active manifest, scene registry, evidence registry, engine, views, save format, approved assets, or prototype locks. Existing Chapter I–II data modules are not imported by the new Chapter III module; the test imports them only to establish their existing contract remains intact.

## Verified engine boundary

The active manifest is `src/content/case.js`. It declares `ch03` as `planned`, with `entrySceneId: null` and empty `sceneIds`, `seedEvidenceIds`, and `entryFacts`. `src/content/scene-registry.js` registers only Chapter I and II. `startChapter()` in `src/engine/state.js` rejects chapters unless they are `ready`, have an entry scene and registered scene IDs, and pass seed checks. The new content export is deliberately not imported by those runtime files.

The active evidence registry in `src/content/evidence.js` contains Chapters I–II only. The seven Chapter III evidence contracts and their event mappings are isolated in `src/content/ch03.js`; they do not call `acquireEvidence()` and cannot grant anything at runtime. Tests verify that no Chapter III record is present in the active registry and that each event has a story-block source, not a hotspot or answer trigger.

## Scene route

| Order | Scene ID | Locked title | Runtime content contract | Narrative illustration | Investigation layer |
|---|---|---|---|---|---|
| S01 | `ch03.s01.arrival-leatherhead` | Arrival at Leatherhead | Train, trap, Surrey journey, driver confirmation, stile; optional look only | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png` | None |
| S02 | `ch03.s02.old-manor` | The Old Manor | Helen's safety conversation, two supportive Watson replies, exterior and scaffold, one observe/report activity | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s02.old-manor__v01__approved.png` | None |
| S03 | `ch03.s03.three-windows` | The Three Windows | Helen's room map, shutter test, room order activity | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s03.three-windows__v01__approved.png` | M10.2 Three Windows facade environment |
| S04 | `ch03.s04.unusual-details` | Unusual Details | Helen's account, rope test and opening identification, provenance activity | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s04.unusual-details__v01__approved.png` | M10.1 Julia's Bedroom environment |
| S05 | `ch03.s05.roylott-room` | Roylott's Room | Safe, reported memory, milk, animal report, undisclosed chair result, looped lash, one observation activity | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s05.roylott-room__v01__approved.png` | M10.3 Roylott's Room environment |
| S06 | `ch03.s06.before-nightfall` | Before Nightfall | Lawn conversation, complete plan, withheld cause, revisable open question; ends before the night watch | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s06.before-nightfall__v01__approved.png` | None |

The six story illustrations and three separate investigation masters are different asset roles. Existence and lock-path correspondence were checked by the focused test. The data keeps a sequential `next` pointer and an ordered `sceneIds` list; those are content metadata only and do not enable navigation.

## Required activity contracts

| Activity ID | Scene | Prompt / decision | Accepted response behavior | Recovery |
|---|---|---|---|---|
| `ch03.activity.observe-report` | S02 | Keep visible scaffold separate from Helen's belief | Two source-accurate notes continue; unsupported certainty retries | Unlimited retry; skip leaves full narration |
| `ch03.activity.map-windows` | S03 | Helen's room order outward from the main house | Testimony-based accepted answer continues | Unlimited retry; skip preserves the narrated map and shutter test |
| `ch03.activity.rope-provenance` | S04 | Record Helen's belief about the rope as belief | Correct provenance continues | Unlimited retry; skip continues full narration and story events |
| `ch03.activity.record-objects` | S05 | Record milk and lash observations without inferring purpose | Neutral observation continues | Unlimited retry; skip preserves object narration and unknowns |
| `ch03.activity.question-to-carry` | S06 | Choose a question for the night | All three responses are accepted and revisable | Optional skip; no evidence or plan change |

S01's look action is optional, not a required activity. S02's two supportive lines are story choices, not a scored activity. M10.1–M10.3 questions remain preview learning interactions and are not added to this five-activity story list.

## Evidence contracts

The exact descriptions below are the approved neutral card copy in `docs/chapters/ch03/EVIDENCE_PLAN.md`. That plan does **not** provide separate card titles. Accordingly the standalone contract stores the description, IDs and source metadata without inventing a title. The existing Case File renderer requires a title; future Case File integration needs an author decision on whether to approve separate titles or change that renderer contract.

| Scene | Evidence ID | Grant event | Story-source condition | Idempotency / eligibility | Case File expectation |
|---|---|---|---|---|---|
| S03 | `bedroom-windows` | `ch03.s03.event.windows` | After the lawn-facing windows are narrated (`ch03.s03.narration.windows`) | Story event, independent of exploration/answer; future grant must use existing dedupe-by-ID behavior | Observation: Three bedroom windows face the lawn. |
| S03 | `room-order-report` | `ch03.s03.event.room-order` | After Helen confirms the order (`ch03.s03.helen.map`) | Story event; distinct from the windows observation; future grant must dedupe by ID | Helen testimony: room order from main house outward. |
| S03 | `julia-room-shutters` | `ch03.s03.event.shutter-test` | After Holmes completes/reports the shutter test (`ch03.s03.holmes.shutter-result`) | Story event; does not claim every route impossible; future grant must dedupe by ID | Holmes test, currently mapped to the existing observation board type pending renderer support. |
| S04 | `julia-room-bell-rope` | `ch03.s04.event.rope-test` | After the rope pull and Holmes confirms no wire (`ch03.s04.holmes.no-wire`) | Story event; Helen's belief/date stay attributed dialogue; future grant must dedupe by ID | Observation plus Holmes test, not a claim about the rope's purpose. |
| S04 | `julia-room-ventilator` | `ch03.s04.event.identify-opening` | After Holmes identifies the opening (`ch03.s04.holmes.identifies-opening`) | Story event; Helen's date remains testimony; future grant must dedupe by ID | Observation plus Holmes identification, currently mapped to observation board type. |
| S05 | `roylott-room-milk-saucer` | `ch03.s05.event.milk` | After Watson sees Holmes lift the saucer (`ch03.s05.narration.milk`) | Story event, not Helen's animal report; future grant must dedupe by ID | Observation: milk saucer on the safe; no inference about who used it. |
| S05 | `roylott-room-looped-lash` | `ch03.s05.event.lash` | After the lash and loop are described (`ch03.s05.narration.lash`) | Story event; purpose remains unknown; future grant must dedupe by ID | Observation: visible dog-lash and loop; no inferred function. |

Source classifications remain explicit in the data: `watson-observation`, `helen-testimony`, `holmes-test`, and `holmes-identification`. The current Case File has only Observation, Witness testimony, and Reported research labels. It cannot yet display Holmes's tests/identification as distinct types. No active board change is part of M10.4.2.

The lock says repeat inspection is idempotent and that the record arrives at its narrated source event. The current `acquireEvidence()` deduplicates by evidence ID, but only knows the existing registry and `revealWhen` contracts. Chapter III's event mapping is data-only here; runtime idempotency remains an acceptance requirement for a later integration milestone.

## Prototype integration boundary

The locked prototype references are:

| Story scene | Prototype / master | Locked production behavior to retain |
|---|---|---|
| S03 | M10.2 Three Windows; `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png` | Approved facade geometry and three window interactions; contextual shutter detail; observation appears after answer; `Back to the windows`; keyboard/touch/action-list parity and focus return. |
| S04 | M10.1 Julia's Bedroom; `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.julias-bedroom-interior.master__v01__approved.png` | Two locked hotspots and geometry; observation before question; `Back to the room`; accessible alternatives and focus return. |
| S05 | M10.3 Roylott's Room; `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.roylotts-bedroom-interior.master__v01__approved.png` | Four phased details with contextual saucer action; observation after answer; approved geometry, copy, responsive/accessibility behavior. Development phase controls must be replaced by story-controlled mounting; they must never be exposed to the player. |

Production adaptation will need to remove preview-only phase controls and mount only the approved interactions at the authored point in the story. Story events, not hotspot opening or a prototype answer, must own the seven evidence grants. The current shared renderer has component-local transient sets/maps for explored and answered state, resets on remount/reload, and has no persistence or evidence dependency. A later production decision must determine whether these states are ephemeral within a scene session or need durable save state. The narrative activity for each scene remains distinct from optional prototype questions.

## Data-model differences and lock review notes

- Chapters I and II use different existing data shapes: `chapterOne` and `chapterTwo` in `src/content/ch01.js` and `src/content/ch02.js`; active scenes are flattened through `sceneRegistry`. Chapter III is intentionally a standalone export rather than being adapted into that registry because registration would make the existing engine treat it as active/enterable only after manifest and state changes. This is an inactive contract for review, not a new runtime schema proposal.
- `SCRIPT_DRAFT.md` has the exact scene, dialogue and activity copy/IDs; `SCENE_MAP.md` and `EVIDENCE_PLAN.md` lock progression and grant timing. `INTERACTION_DESIGN.md` remains a draft. Its general statement about Holmes recapping missed observations before exits S03–S05 is broader than the locked script/scene map, which explicitly provides the S03 recap; S04/S05 retain source narration/events on skip but do not gain new recap dialogue here.
- EVIDENCE_PLAN locks neutral descriptions but not separate card titles. Current Case File cards require titles. No title has been fabricated in the Chapter III contracts.
- Holmes test/identification classifications are retained as source metadata, but the current Case File's presentation types do not offer these labels.

## Verification record

- Repository was on `feat/m06-visual-integration` at expected HEAD `7e29f0bd7029806db9ad7118c59e86e574b2a382` before changes; staging index was empty. Existing unrelated WIP paths were left untouched.
- The named M10.4.1 recovery checkpoint exists at the specified OneDrive backup path; it was not modified. The branch remains eight commits ahead of its tracking branch.
- All six approved scene-illustration paths and all three investigation-master paths exist and are recorded in their referenced locks.
- Focused contract tests after the author-approved navigation regression was added: **7/7 passed** (`node --test tests/ch03-data-contracts.test.cjs`). The new test calls public `startChapter('ch03', isolatedState.chapters)`, receives `null`, and confirms the isolated state remains at `ch01.entry` with no clues.
- Full suite after the regression test: **80/80 passed** (`npm test`), including Chapter I–II navigation, save migration/round-trip and browser regressions, all three isolated investigation previews, and all seven Chapter III data tests.
- `git diff --check` passed for tracked content; explicit `git diff --no-index --check` checks on each of the three new untracked files produced no whitespace diagnostics. The no-index command returns status 1 for a clean file because it reports that the files differ from `/dev/null`.
- The M10.4.2 request cites a last verified baseline of 73/73. The immediate pre-edit run in this task was 72/73 because one Chapter II browser test's Playwright target crashed; the final full run passes 79/79, including that Chapter II test.
- Chapter III inactivity is verified by unchanged manifest/registry/engine and the direct isolated state-API test: status remains `planned`, no entry or scene IDs are registered, and `startChapter('ch03')` returns no playable state.

## Author review questions

1. Should future Case File cards receive separately approved titles, or should the renderer support title-less cards while preserving the locked neutral description?
2. How should Holmes's tests and identifications be labeled in the Case File, whose current type list has no separate Holmes category?
3. At production integration, should examined/answered state for optional investigation details reset on leaving/re-entering a scene, or persist in Chapter III progress? This affects the save-contract decision and is not resolved by these data-only contracts.

M10.4.2 has been author approved. The DATA CONTRACT LOCK was created and records the approved title “The House of Secrets” plus six scenes, five story activities, and seven evidence contracts. Chapter III remains inactive in the main navigation; save v3 is unchanged; no Chapter III runtime integration has taken place. The data-contract milestone is ready for a separately authorized local commit.
