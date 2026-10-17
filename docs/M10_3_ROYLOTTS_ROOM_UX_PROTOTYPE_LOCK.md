# M10.3 — Roylott's Room UX Prototype Lock

- **Status:** **AUTHOR APPROVED – UX PROTOTYPE LOCKED**
- **Author approval:** 2026-10-17; approval covers the M10.3.1 prototype and the English learning copy documented in the M10.3 review.
- **Project:** The Baker Street Cases — Case 01, *The Speckled Band*
- **Scene:** Chapter III, S05 — Roylott's Room
- **Scene ID:** `ch03.s05.roylott-room`
- **Prototype:** Isolated investigation preview at `previews/m10.3-roylotts-room/index.html`
- **Learning copy:** **AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED**

## Approval scope and story boundary

This lock covers the isolated Roylott's Room investigation UX prototype and its listed prototype learning copy. It does not amend the approved Chapter III script, create a required Chapter III activity, authorize runtime integration, or authorize production navigation, evidence integration, or persistence.

The prototype offers four details in story order: closed iron safe, contextual small saucer of milk, plain wooden chair, and looped lash by the bed. The saucer is an action inside the safe detail rather than an overlapping image hotspot. Interaction reports only what Watson can observe or what Helen reports; the safe stays closed, Holmes's undisclosed chair result remains unknown to Watson, and the lash's purpose remains unknown.

## Approved interior master

- **Image:** `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png`
- **Individual master lock:** [M09_5A Roylott's Room Interior Master Lock](M09_5A_ROYLOTTS_ROOM_INTERIOR_MASTER_LOCK.md)
- **Dimensions:** 1536 × 1024 px
- **SHA-256:** `761F78A60F4E9640E936D3EB104B3B2345FB4638E9344CF040158908CD402910`
- **Use:** The approved image is displayed at its original 3:2 composition. It is not modified by this UX prototype.

The master lock approves the empty room as a spatial reference. It does not approve a character-led S05 illustration or authorize any hotspot, script, or evidence change by itself.

## Hotspot geometry and contextual action

Image target bounds use normalized `[centerX, centerY, width, height]` coordinates against the uncropped master.

| Detail | Geometry / landmark | Interaction |
|---|---|---|
| Closed iron safe | `[0.526, 0.439, 0.118, 0.218]` | Image target and equivalent alternative-list action |
| Small saucer of milk | Visual landmark `[0.534, 0.306, 0.033, 0.022]`; no image target | Contextual action `Inspect the saucer on top` within the safe detail |
| Plain wooden chair | `[0.207, 0.518, 0.094, 0.211]` | Image target and equivalent alternative-list action |
| Looped lash by the bed | `[0.612, 0.565, 0.078, 0.274]` | Image target and equivalent alternative-list action |

The saucer's landmark is reference-only and does not define a hit region. Its small size would require an overlapping target at narrower viewports; the contextual action keeps its interaction separate and touch-accessible.

## Story phases and spoiler boundary

| Preview phase | Script boundary represented | Available interactions | Progress denominator |
|---|---|---|---:|
| 1 | Safe exchange, ending with Helen's “No. What a strange idea!” | Closed iron safe | 1 |
| 2 | Holmes lifts the saucer; Helen answers about the animals | Closed iron safe; contextual saucer action in safe detail | 2 |
| 3 | Holmes settles the chair point; Watson was not told the result | Safe; saucer action; wooden chair | 3 |
| 4 | Watson describes the lash and does not know why it is tied | Safe; saucer action; wooden chair; looped lash | 4 |

The development controls only simulate which interactions are currently available; they are not story navigation or progress gates. The denominator counts only interactions mounted in the selected phase and does not disclose later objects. Before a phase makes an interaction available, its target, label, question, feedback, accessible name, and alternative-list entry are absent from the rendered DOM and accessibility tree. Changing phases remounts the transient view; it does not award progress or preserve state across phases.

## Examined, answered, observation, and feedback behavior

- Opening the safe marks only the safe **Examined**. Merely making the contextual saucer action available does not examine the saucer.
- Opening the saucer detail marks the saucer **Examined** independently of the safe. The contextual action exposes the saucer's **Examined / Not examined** and **Question answered / Question not answered** states visibly and in its accessible name.
- A question becomes **Question answered** after either a correct or incorrect choice. Correctness is conveyed by the existing feedback, not inferred from the answered state.
- Each detail and each question count once. Reopening an item, retrying its question, and switching among items do not duplicate counts. Answers and feedback remain available when switching away and returning within the current mounted phase; reload or changing preview phase resets this isolated in-memory state.
- In this preview's `after-answer` mode, the `Observation` heading and its text are inserted together only after an answer, for both primary details and the nested saucer activity. Feedback is revealed at the same answer event. No empty heading, empty observation node, or hidden pre-answer observation text is rendered.

The approved English introduction, labels, object names, observations, questions, answer choices, feedback, and contextual-action copy remain verbatim in the [M10.3 review document](M10_3_ROYLOTTS_ROOM_PROTOTYPE_REVIEW.md), under “English UI and learning copy”. That document records that this copy was originally presented as draft learning copy and records its later author approval; the current status is **AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED**.

## Layout and accessibility

- The room image remains visible while a detail is open.
- Desktop and tablet show image and detail side by side. Mobile stacks the detail below the image.
- **Show points of interest / Hide points of interest** toggles neutral markers; markers are off initially.
- Image targets and the equivalent available-detail list use keyboard-operable buttons. The list is available without showing markers and reports separate examined and answered states.
- The contextual saucer action is a real button, announces expanded state, and moves focus to the saucer heading when opened. Closing a detail restores focus to its initiating target or list button.
- Mouse, touch, and keyboard activation are supported; visible focus, screen-reader feedback/observation status, minimum 44 × 44 CSS-pixel target regions, responsive layouts, and reduced-motion behavior are covered by the browser tests.

## M10.1 and M10.2 compatibility

- [M10.1 Julia's Bedroom UX Prototype Lock](M10_1_JULIAS_BEDROOM_UX_PROTOTYPE_LOCK.md) remains in force: two original hotspots, `Observation` before the question, **Back to the room**, its approved copy and geometry, accessible controls, and responsive behavior. The shared renderer's default remains `on-open`.
- [M10.2 Three Windows UX Prototype Lock](M10_2_THREE_WINDOWS_UX_PROTOTYPE_LOCK.md) remains in force: three original hotspots, contextual shutter exploration, `Observation` only after an answer, **Back to the windows**, its approved copy and geometry, accessible controls, and responsive behavior. The renderer continues to use `after-answer` for that preview.
- The M10.3.1 change to the M10.2 browser test only asserts that the pre-answer observation heading and text nodes are absent. It retains assertions for post-answer observation and feedback, reopen behavior, geometry, and progress; see the [test diff](../tests/three-windows-investigation.test.cjs).

## Evidence, save, and navigation boundaries

This is an isolated prototype and is not integrated into Chapter III's main navigation. Interactions grant no evidence, trigger no evidence events, and write no save data. No save-v3, Case File, Evidence Board, story-navigation, script-lock, evidence-plan, or source-fidelity behavior is added or changed by this lock.

## Verification record

- Author-approved interior master: PNG signature, 1536 × 1024 dimensions, and SHA-256 match the individual M09.5A lock.
- Focused M10.3.1 browser suite: **7/7 passed**, including four-phase availability, independent safe/saucer states, answer idempotence and reopening, spoiler checks, keyboard/touch/mouse behavior, and no evidence or save writes.
- Full project regression suite: **73/73 passed**, including M10.1, M10.2, and Chapters I–II.
- Four M10.3.1 diagnostic browser captures are listed in the [review document](M10_3_ROYLOTTS_ROOM_PROTOTYPE_REVIEW.md#review-screenshots).
- `git diff --check`: passed.
- Browser verification used the repository Playwright fixture route and static request-handler checks; this does not claim direct app-browser localhost verification.

This document locks the approved isolated UX prototype only. It is not runtime integration or approval to stage, commit, push, merge, or deploy.
