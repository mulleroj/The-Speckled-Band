# Chapter III Data Contract Lock

**Status: AUTHOR APPROVED – DATA CONTRACT LOCKED**
**Author approval: 17 October 2026**
**Approved chapter title: Chapter III – The House of Secrets**

The author approved the title above and confirmed the six scenes, five story activities, seven evidence contracts, and approved English copy. The value in `src/content/ch03.js` remains exactly `The House of Secrets`.

This document locks the Chapter III data contract only. It does not authorize or perform runtime integration.

## Binding source documents

- [SCRIPT_DRAFT.md](chapters/ch03/SCRIPT_DRAFT.md) — author-approved script and exact English text/IDs.
- [EVIDENCE_PLAN.md](chapters/ch03/EVIDENCE_PLAN.md) — author-approved evidence descriptions, source attribution, and grant events.
- [VISUAL_PLAN.md](chapters/ch03/VISUAL_PLAN.md) — scene illustration mapping and visual distinctions.
- [SCENE_MAP.md](chapters/ch03/SCENE_MAP.md) — approved six-scene order and activity placement.
- [SOURCE_FIDELITY.md](chapters/ch03/SOURCE_FIDELITY.md) — source and adaptation boundaries.

The scene illustration paths are additionally bound to their individual visual locks:

- [M09 S01 Arrival at Leatherhead Visual Lock](M09_1_CH03_S01_ARRIVAL_LEATHERHEAD_VISUAL_LOCK.md)
- [M09 S02 Old Manor Visual Lock](M09_3B_CH03_S02_OLD_MANOR_VISUAL_LOCK.md)
- [M09 S03 Three Windows Visual Lock](M09_3B_CH03_S03_THREE_WINDOWS_VISUAL_LOCK.md)
- [M09 S04 Unusual Details Visual Lock](M09_4B_CH03_S04_UNUSUAL_DETAILS_VISUAL_LOCK.md)
- [M09 S05 Roylott Room Visual Lock](M09_5B_CH03_S05_ROYLOTT_ROOM_VISUAL_LOCK.md)
- [M09 S06 Before Nightfall Visual Lock](M09_6_CH03_S06_BEFORE_NIGHTFALL_VISUAL_LOCK.md)

Investigation environments are bound to [M10.1 Julia's Bedroom UX Lock](M10_1_JULIAS_BEDROOM_UX_PROTOTYPE_LOCK.md), [M10.2 Three Windows UX Lock](M10_2_THREE_WINDOWS_UX_PROTOTYPE_LOCK.md), and [M10.3 Roylott's Room UX Lock](M10_3_ROYLOTTS_ROOM_UX_PROTOTYPE_LOCK.md). Their approved interaction copy, geometry, accessibility behavior, and environment masters remain governed by those locks.

## Locked scene order

| Order | Scene ID | Approved scene title |
|---|---|---|
| 1 | `ch03.s01.arrival-leatherhead` | Arrival at Leatherhead |
| 2 | `ch03.s02.old-manor` | The Old Manor |
| 3 | `ch03.s03.three-windows` | The Three Windows |
| 4 | `ch03.s04.unusual-details` | Unusual Details |
| 5 | `ch03.s05.roylott-room` | Roylott's Room |
| 6 | `ch03.s06.before-nightfall` | Before Nightfall |

The story ends before the night watch. Exact authored story text, dialogue, speaker attribution, and choice copy remain in the approved script and are checked by `tests/ch03-data-contracts.test.cjs`; this lock does not restate or revise that copy.

## Locked story activities

| Activity ID | Scene |
|---|---|
| `ch03.activity.observe-report` | S02 |
| `ch03.activity.map-windows` | S03 |
| `ch03.activity.rope-provenance` | S04 |
| `ch03.activity.record-objects` | S05 |
| `ch03.activity.question-to-carry` | S06 |

S01's optional look and S02's supportive Watson replies remain separate from these five required story activities. Optional M10.1–M10.3 exploration questions do not become additional required activities.

## Locked evidence contracts

| Scene | Evidence ID | Story grant event | Source and condition |
|---|---|---|---|
| S03 | `bedroom-windows` | `ch03.s03.event.windows` | Watson's direct observation after the lawn-facing windows are narrated. |
| S03 | `room-order-report` | `ch03.s03.event.room-order` | Helen's testimony after she confirms the room order. |
| S03 | `julia-room-shutters` | `ch03.s03.event.shutter-test` | Holmes's test after it is completed and reported; it does not prove every route impossible. |
| S04 | `julia-room-bell-rope` | `ch03.s04.event.rope-test` | The visible rope and Holmes's no-wire test after the test; Helen's belief and date remain attributed to her. |
| S04 | `julia-room-ventilator` | `ch03.s04.event.identify-opening` | The visible opening and Holmes's identification after he reports where it leads; Helen's date remains attributed to her. |
| S05 | `roylott-room-milk-saucer` | `ch03.s05.event.milk` | Watson's observation after the saucer is lifted from the safe; no inference about who used it. |
| S05 | `roylott-room-looped-lash` | `ch03.s05.event.lash` | Watson's observation after the lash and loop are described; purpose remains unknown. |

Evidence descriptions are the exact neutral copy in EVIDENCE_PLAN.md. That plan does not approve separate card titles; none are created here. Source attribution must preserve the distinction among Watson's direct observations, Helen's testimony, and Holmes's tests or identification. The descriptive `sourceClassifications` values in the isolated data export are metadata for provenance, not a newly approved player-facing classification or Case File label.

**Grant boundary:** a hotspot opening, hotspot exploration, or answer to an optional teaching question never grants evidence. Each record belongs to its completed narrated story event. Re-entry/repetition must remain idempotent by evidence ID when runtime integration is separately authorized.

## Approved visual mapping

### Narrative scene illustrations

| Scene | Approved illustration |
|---|---|
| S01 | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png` |
| S02 | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s02.old-manor__v01__approved.png` |
| S03 | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s03.three-windows__v01__approved.png` |
| S04 | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s04.unusual-details__v01__approved.png` |
| S05 | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s05.roylott-room__v01__approved.png` |
| S06 | `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s06.before-nightfall__v01__approved.png` |

These narrative illustrations remain distinct from the empty investigation environment masters.

### Investigation environments

| Scene | Approved prototype and master |
|---|---|
| S03 | S03 → M10.2 Three Windows — `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png` |
| S04 | S04 → M10.1 Julia's Bedroom — `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png` |
| S05 | S05 → M10.3 Roylott's Room — `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png` |

The six illustration and three master paths were verified to exist and to be recorded in their corresponding locks. This data lock does not alter images, geometry, hotspots, or prototype UX.

## Runtime, navigation, and persistence boundary

- Chapter III remains `planned` in `src/content/case.js`, with no active entry scene or scene list.
- No Chapter III scene is registered in `src/content/scene-registry.js`; it is not available in the main navigation.
- Chapter III data is not imported into active runtime navigation/state modules. No runtime evidence grant is connected.
- There is no save v4 implementation. Save v3 and its Chapters I–II behavior are unchanged.
- Case File, Evidence Board, shared investigation renderer, and M10.1–M10.3 prototypes are unchanged.

The current Case File requires a display title and offers Observation, Witness testimony, and Reported research labels. EVIDENCE_PLAN.md supplies neutral descriptions but no separate card titles; its Holmes test/identification distinctions are not distinct existing board labels. At the time this lock was written, approval of separate card titles and player-facing labels remained open.

## M14.5B subsequent author approval — 25 October 2026

The author explicitly approved the following display titles and player labels for all seven Chapter III evidence cards. These are presentation attributes only; the approval does not change evidence meaning, provenance, source blocks, grant events, `after-story-event` conditions, or deduplication rules.

| Evidence ID | Approved display title (EN) | Approved player label (EN) |
|---|---|---|
| `bedroom-windows` | The Lawn-Facing Windows | Observation |
| `room-order-report` | Helen's Room Order | Testimony |
| `julia-room-shutters` | The Shutter Test | Holmes's Test |
| `julia-room-bell-rope` | The Bell Rope | Observation & Test |
| `julia-room-ventilator` | The Small Ventilator | Observation & Identification |
| `roylott-room-milk-saucer` | The Saucer of Milk | Observation |
| `roylott-room-looped-lash` | The Looped Lash | Observation |

**Decision source:** explicit author decision supplied in M14.5B, 25 October 2026. **Approved scope:** the seven display-title/player-label pairs above, and no other content or runtime activation. The original lock and its prior decision history remain preserved.

## Verification

- Focused `node --test tests/ch03-data-contracts.test.cjs`: **7/7 passed**.
- Full `npm test`: **80/80 passed**, including Chapter I–II navigation and save-v3 regressions, Chapter III contract checks, and the M10.1–M10.3 isolated preview/browser suites.
- The direct isolated state-API test calls `startChapter('ch03', isolatedState.chapters)`, receives `null`, confirms the input remains at `ch01.entry`, and confirms no evidence was created. It uses `freshState()` only; it does not access or write browser storage or user saves.
- The data contract tests confirm all seven event IDs and story source blocks, no hotspot/choice grants, no Chapter III runtime registry entries, and unchanged save-v3 implementation. These are data and regression checks; they do not constitute a playable Chapter III runtime integration test.
- `git diff --check` passed for tracked content; explicit `git diff --no-index --check` inspection of the untracked Chapter III test and both review documents produced no whitespace diagnostics.

The review record [M10.4.2 Chapter III Data Contract Review](M10_4_2_CH03_DATA_CONTRACT_REVIEW.md) preserves the earlier one-time Playwright `Target crashed` note; the cause was not established, and the later full suite passed.
