# M10.2 — Three Windows UX Prototype Lock

- **Status:** **AUTHOR APPROVED – UX PROTOTYPE LOCKED**
- **Approval:** Author approval recorded 2026-10-16.
- **Project:** The Baker Street Cases — Case 01, *The Speckled Band*
- **Scene:** Chapter III, S03 — The Three Windows
- **Scene ID:** `ch03.s03.three-windows`
- **Prototype:** Isolated facade investigation preview at `previews/m10.2-three-windows/index.html`
- **Learning copy:** **AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED**

## Approval scope and story boundary

This lock covers the isolated Three Windows interaction prototype and its approved learning copy. It does not implement Chapter III, add a mandatory story activity, change locked story or evidence content, or authorize production navigation, persistence, or evidence integration.

The view uses positional names only: Left window, Middle window, and Right window. It does not identify the people or rooms belonging to the windows and does not reveal the result of Holmes's shutter test. The middle shutters are explored using a separate contextual action within that window's detail. The locked `ch03.activity.map-windows` activity is not included or changed.

## Approved architecture master

- **Image:** `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png`
- **Individual architecture lock:** [M09_3A_STOKE_MORAN_OCCUPIED_WING_ARCHITECTURE_MASTER_LOCK.md](M09_3A_STOKE_MORAN_OCCUPIED_WING_ARCHITECTURE_MASTER_LOCK.md)
- **Dimensions:** 1536 × 1024 px
- **SHA-256:** `FA51600567CB0424F031773399BD5DC38A6221ED885D4A8EABD3746EB16483F8`
- **Verification:** PNG signature, dimensions, and SHA-256 were checked against the individual architecture lock. The approved image was not edited or re-added to this milestone's proposed commit.

The image lock governs architectural visual continuity. This UX lock uses only the approved visible window positions and does not expose or infer room-to-person assignments.

## Approved hotspot geometry

Coordinates are normalized against the uncropped approved master, in the order center X, center Y, width, height. The hit regions are the complete approved rectangles; the compact markers do not change them.

| Hotspot | Learner label | Center X | Center Y | Width | Height |
|---|---|---:|---:|---:|---:|
| `facade-window-left` | Left window | 0.3652 | 0.5503 | 0.0964 | 0.2158 |
| `facade-window-middle` | Middle window | 0.5111 | 0.5542 | 0.1107 | 0.2412 |
| `facade-window-right` | Right window | 0.6768 | 0.5527 | 0.1087 | 0.2266 |

The middle-window shutter detail is a contextual action, not an additional hotspot.

## Locked interaction and presentation behavior

- The facade loads without visible markers. **Show points of interest** and **Hide points of interest** toggle optional small, neutral markers at the upper edge of each window frame.
- The three full-size image targets remain keyboard-operable and touch-sized (at least 44 × 44 CSS px). Visible keyboard focus and selected-window highlighting remain on the full target. An alternative text list exposes the same actions and visibly reports **Examined / Not examined** and **Question answered / Question not answered**.
- Opening a window marks it **Examined**. It does not mark its question answered. The image remains visible with the detail panel. On desktop and tablet, image and detail sit side by side; on mobile, they stack with the image first. The alternative list remains available in either layout.
- The player answers the visible question before the neutral observation sentence is inserted into the rendered/accessibility content. Both correct and incorrect answers reveal their corresponding existing feedback and the observation. Feedback and revealed observation use screen-reader status roles. Opening without answering exposes neither observation nor its text through image alternative text, labels, or hidden content.
- Answers, feedback, and revealed observations remain available when the learner switches away and reopens a window during the current page session. They are transient component state and reset on reload. An incorrect answer does not block another hotspot.
- Closing detail uses **Back to the windows**, closes the active detail, and restores focus to the triggering image target or list control. The contextual shutter action announces expanded/collapsed state, moves focus to its detail heading when opened, and preserves the separate main window question.
- The approved English introduction, labels, questions, observations, answer choices, feedback, and contextual-action text are preserved verbatim in the [M10.2 review document](M10_2_THREE_WINDOWS_PROTOTYPE_REVIEW.md), under “English copy — originally submitted as draft”. That document records the draft-to-approval history; the copy state is now **AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED**.

## M10.1 compatibility lock

The separate [M10.1 Julia's Bedroom UX Prototype Lock](M10_1_JULIAS_BEDROOM_UX_PROTOTYPE_LOCK.md) remains in force. The shared renderer's defaults preserve its two hotspots, approved question and feedback copy, observation-before-answer presentation, **Back to the room** label, and desktop/mobile layout. M10.2 opts into its own back label, answer-first observation timing, and compact marker style. No M10.1 runtime behavior or approved copy was changed.

## Runtime and persistence boundary

This is an isolated prototype, not integrated into Chapter III navigation. It grants no evidence, writes no save data (including save v3), and changes no Case File or Evidence Board behavior. No locked Chapter III script, scene map, evidence plan, or source-fidelity document is altered.

## Verification

- Full project regression suite: **66/66 passed**.
- Focused M10.1 and M10.2 browser suites: **19/19 passed**.
- Covered all three hotspots and normalized coordinates; marker alignment and minimum touch sizes; desktop, tablet, and mobile layouts; contextual shutter exploration; correct and incorrect answers; answer-first visibility and accessibility; focus return and keyboard use; transient state; spoiler boundaries; and no evidence/save writes.
- M10.1 tests confirmed the existing lock's observation order, copy, button label, hotspot geometry, focus behavior, and responsive layout.
- Approved architecture master PNG signature, 1536 × 1024 dimensions, and SHA-256 match the individual master lock.
- `git diff --check` passed.

The browser tests use the repository's Playwright fixture route and the project's static request-handler check; they do not claim direct app-browser localhost verification.
