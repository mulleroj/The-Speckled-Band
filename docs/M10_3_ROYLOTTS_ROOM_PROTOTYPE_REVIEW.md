# M10.3 — Roylott’s Room Investigation Prototype

- **Status:** `M10.3.1 – AUTHOR APPROVED – UX PROTOTYPE LOCKED`
- **Copy status:** `AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED`
- **UX lock:** [M10.3 Roylott's Room UX Prototype Lock](M10_3_ROYLOTTS_ROOM_UX_PROTOTYPE_LOCK.md)
- **Scene:** Chapter III, S05 — Roylott’s Room (`ch03.s05.roylott-room`)
- **Preview:** `/previews/m10.3-roylotts-room/index.html`
- **Scope:** isolated UX prototype; no Chapter III runtime integration.

## M10.3.1 final UX refinement

The shared renderer now tracks the contextual saucer as its own available progress item when that action is mounted. Opening the safe marks only the safe examined; opening the saucer detail marks the saucer examined; answering its question marks that question answered whether the choice is right or wrong. Both states appear beside the contextual action and in its accessible name. Reopening it does not increment either count again. The status denominator includes only interactions available in the selected preview phase: 1, 2, 3, then 4 details across stages 1–4. Future interactions remain absent until their stage is selected.

In `after-answer` mode, the observation heading and text are now created together only after an answer. The same applies to the nested saucer action, including when a prior answer is restored on reopen. M10.1 retains its `on-open` observation behavior, and M10.2 retains its answer-first observation behavior.

## Scenario and phase map

The locked S05 script establishes this order: Holmes examines the closed safe and speaks with Helen about its past contents; Holmes notices and lifts the saucer, followed by Helen’s answer; Holmes examines the chair and keeps his result to himself; Holmes notices the lash, Watson describes it, and Watson says that he does not know why it is tied.

| Development control | Script boundary represented | Available interactions |
|---|---|---|
| Set preview stage 1 | After the safe exchange, ending with Helen’s “No. What a strange idea!” | Closed iron safe |
| Set preview stage 2 | After Holmes lifts the saucer and Helen gives her answer about the animals | Closed iron safe; contextual saucer action inside its detail |
| Set preview stage 3 | After Holmes says the chair point is settled and Watson says Holmes did not tell him the result | Closed iron safe; contextual saucer action; wooden chair |
| Set preview stage 4 | After the lash description and Watson’s neutral answer | Closed iron safe; contextual saucer action; wooden chair; looped lash |

These controls reset the in-memory investigation view when changed. They simulate which interactions are available; they do not represent a real playthrough, award progress, or gate story continuation. No answer is required to change a stage. Each stage mounts only the currently available targets and actions. Future object labels, questions, and feedback are absent from the rendered DOM, accessible names, alt text, and alternative action list until their stage is selected.

## Approved master and measured geometry

The preview uses only the approved interior master in [M09_5A](M09_5A_ROYLOTTS_ROOM_INTERIOR_MASTER_LOCK.md), verified against its individual lock and the related S05 visual lock in [M09_5B](M09_5B_CH03_S05_ROYLOTT_ROOM_VISUAL_LOCK.md).

- **PNG:** `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png`
- **Size:** 1536 × 1024 px
- **SHA-256:** `761F78A60F4E9640E936D3EB104B3B2345FB4638E9344CF040158908CD402910`
- The image is used without modification. The preview keeps it visible beside the detail on desktop and tablet, and above the detail on mobile.

Normalized bounds are center X, center Y, width, and height, measured against the uncropped master. Hit areas are deliberately kept within each object. The saucer is too small for a separate 44px target without overlapping the safe target on smaller displays, so it is a contextual action in the safe detail, like the M10.2 shutter action. Its visual bounds are listed for reference only and do not define a hit area.

| Object | Normalized bounds / visual landmark | Interaction |
|---|---|---|
| Closed iron safe | `[0.526, 0.439, 0.118, 0.218]` | Image target and alternative list action |
| Small milk saucer | Visual landmark `[0.534, 0.306, 0.033, 0.022]` | Contextual action in the safe detail; no overlapping image target |
| Plain wooden chair | `[0.207, 0.518, 0.094, 0.211]` | Image target and alternative list action |
| Looped lash | `[0.612, 0.565, 0.078, 0.274]` | Image target and alternative list action |

Image targets have at least 44 × 44 CSS-pixel rendered hit regions. Desktop and tablet use a two-column image/detail layout; mobile stacks the detail below the image. The preview retains **Show points of interest**, an equivalent text list, keyboard focus, mouse and touch activation, separate **Examined** and **Question answered** states, and transient state only.

## English UI and learning copy

The questions and feedback below were originally presented as draft learning copy for author review. On 2026-10-17, the author approved them as **AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED**. Their wording remains unchanged. The story-derived observation sentences reproduce S05 wording. Observations appear only after the learner answers, including after an incorrect answer.

### Shared UI

- Page title: `Roylott’s Room`
- Introduction: `Look closely. Choose what Watson can record, and keep facts separate from ideas.`
- Room heading: `Roylott’s Room`
- Alternative list heading: `Choose an available detail`
- List label: `Available room details to examine`
- Progress unit: `details`
- Detail close action: `Back to the room`
- Detail observation label: `Observation` (created together with the observation only after an answer)
- Discovery toggle: `Show points of interest` / `Hide points of interest`
- Initial status: `No details examined yet. 0 questions answered.`
- Item state: `Examined` / `Not examined`; `Question answered` / `Question not answered`
- Image alt text: `A wide view of a plain, furnished bedroom.`

The development panel is visibly separated from the investigation and reads `Development preview controls`, `Choose a preview stage. This control is not part of the story and does not change story progress or save data.`, `Set preview stage 1` through `Set preview stage 4`, and `Preview stage [1–4] of 4.` The panel does not name later objects.

### A. Closed iron safe

- Accessible/object name: `Closed iron safe`
- Observation: `Holmes tapped the large iron safe.`
- Question: `Which note keeps Helen’s memory separate from what Watson sees?`
- Correct answer: `Helen remembers papers inside from years ago.`
- Incorrect answer: `Watson sees papers inside the safe now.`
- Correct feedback: `Yes. This is Helen’s memory. The safe stays closed, and Watson does not see inside.`
- Incorrect feedback: `Helen remembers seeing papers years ago. The safe stays closed.`

The detail does not open or describe the interior as something Watson saw. Helen’s memory remains attributed to her.

### B. Small saucer of milk (contextual action)

- Accessible action: `Inspect the saucer on top`
- Detail title: `Small saucer of milk`
- Observation: `A small saucer of milk stands on the iron safe.`
- Question: `Which note keeps sight separate from Helen’s answer?`
- Correct answer: `Watson sees milk; Helen reports the animals.`
- Incorrect answer: `Watson sees an animal drink the milk.`
- Correct feedback: `Yes. Watson sees the saucer. Helen reports that Roylott has a cheetah and a baboon.`
- Incorrect feedback: `Helen reports the animals. Watson does not see one drink from the saucer.`
- Close action: `Hide the saucer detail`

This follows the locked script’s Helen response while leaving the milk’s recipient and purpose unstated. It does not claim Watson saw an animal.

### C. Plain wooden chair

- Accessible/object name: `Plain wooden chair`
- Observation: `Holmes crouched before a plain wooden chair and examined its seat with great care. He said the point was settled, but he did not tell Watson what he had found.`
- Question: `What does Watson know about Holmes’s examination?`
- Correct answer: `Holmes examined the seat; Watson does not know the result.`
- Incorrect answer: `Holmes told Watson exactly what he found.`
- Correct feedback: `Yes. Watson saw the careful examination, but Holmes kept the result to himself.`
- Incorrect feedback: `Holmes examined the chair, but Watson was not told the result.`

The copy reports the locked event and preserves Watson’s knowledge boundary. It does not infer or reveal Holmes’s result.

### D. Looped lash by the bed

- Accessible/object name: `Looped lash by the bed`
- Observation: `A small dog-lash hung from the corner of the bed. Its end was curled and tied into a loop of whip-cord. Watson did not know why it was tied.`
- Question: `Which note stays with what Watson can see?`
- Correct answer: `A lash has a curled end tied into a loop.`
- Incorrect answer: `Watson knows what the loop is for.`
- Correct feedback: `Yes. The loop is visible. Its purpose is still unknown to Watson.`
- Incorrect feedback: `Watson can describe the loop, but he does not know its purpose.`

The loop’s purpose and the mystery’s solution remain unstated.

## Review screenshots

Captured from the isolated preview at desktop 1440 × 1000 and mobile 390 × 844. These are prototype review captures, not production screenshots.

- [Default room](../artifacts/m10.3-roylotts-room/ux-review-2026-10-17/01-default-room.png)
- [Safe detail](../artifacts/m10.3-roylotts-room/ux-review-2026-10-17/02-safe-detail.png)
- [Saucer inspection and answer](../artifacts/m10.3-roylotts-room/ux-review-2026-10-17/03-milk-saucer-inspection.png)
- [Chair examination](../artifacts/m10.3-roylotts-room/ux-review-2026-10-17/04-chair-inspection.png)
- [Looped lash inspection](../artifacts/m10.3-roylotts-room/ux-review-2026-10-17/05-looped-lash-inspection.png)
- [Mobile layout](../artifacts/m10.3-roylotts-room/ux-review-2026-10-17/06-mobile-layout.png)

### M10.3.1 diagnostics

Captured at desktop 1440 × 1000 in the isolated preview. These new files do not replace the M10.3 captures above.

- [Safe before answer, without an empty Observation heading](../artifacts/m10.3-roylotts-room/ux-review-m10.3.1/01-safe-before-answer.png)
- [Saucer examined before answer](../artifacts/m10.3-roylotts-room/ux-review-m10.3.1/02-saucer-examined-before-answer.png)
- [Saucer after answer](../artifacts/m10.3-roylotts-room/ux-review-m10.3.1/03-saucer-after-answer.png)
- [Phase 4 progress count](../artifacts/m10.3-roylotts-room/ux-review-m10.3.1/04-phase-4-progress-count.png)

## Evidence, progression, and save boundary

This prototype grants no evidence and makes no storage writes. The locked identifiers `roylott-room-milk-saucer` / `ch03.s05.event.milk` and `roylott-room-looped-lash` / `ch03.s05.event.lash` remain untouched. Examining an object or answering a question is not an evidence event. No Case File, Evidence Board, Chapter III navigation, or save-v3 code is added.

## Verification

- Pre-change project regression baseline: **66/66 passed**.
- Focused M10.3 suite: **7/7 passed**.
- Full post-change project suite, including M10.1/M10.2 and Chapters I–II: **73/73 passed**.
- All six M10.3 author-review screenshots were captured by the browser test run.
- M10.3.1 focused browser suite: **7/7 passed**, including independent saucer state, idempotent answers and reopening, phase availability, and no empty observation nodes.
- M10.3.1 diagnostic captures: **4 desktop screenshots** created under `artifacts/m10.3-roylotts-room/ux-review-m10.3.1/`.
- M10.3.1 full regression suite, including M10.1/M10.2 and Chapters I–II: **73/73 passed**.
- `git diff --check`: **passed**.
- The new suite checks the master signature/dimensions/hash and lock references; scenario order; phase availability and early DOM/accessibility text absence; measured targets and responsive geometry; correct and incorrect answers; answer-first observations; mouse, keyboard, touch, and focus; image continuity; no storage writes; and the exact static preview route.
- The preview server reported that it started at `http://127.0.0.1:4173`. Direct HTTP access from the shell was denied by the execution environment’s socket policy, and the app browser blocked the loopback URL. Browser coverage therefore uses the repository’s Playwright fixture route and static request-handler checks; this does not claim a direct app-browser localhost verification.

## Changed files

- `previews/m10.3-roylotts-room/index.html`
- `tests/roylotts-room-investigation.test.cjs`
- `docs/M10_3_ROYLOTTS_ROOM_PROTOTYPE_REVIEW.md`
- Six screenshots listed above under `artifacts/m10.3-roylotts-room/ux-review-2026-10-17/`

No approved image, locked scenario/evidence document, production route, or existing user work is changed by M10.3.1. The shared investigation renderer change is limited to opt-in contextual progress IDs and answer-first observation rendering; its M10.1 default behavior remains `on-open`.

### M10.3.1 changed files

- `src/view/investigation-room.js`
- `previews/m10.3-roylotts-room/index.html`
- `tests/roylotts-room-investigation.test.cjs`
- `tests/three-windows-investigation.test.cjs` (pre-answer DOM expectation only)
- `docs/M10_3_ROYLOTTS_ROOM_PROTOTYPE_REVIEW.md`
- `docs/M10_3_ROYLOTTS_ROOM_UX_PROTOTYPE_LOCK.md`
- Four diagnostic screenshots under `artifacts/m10.3-roylotts-room/ux-review-m10.3.1/`
