# M10.1 — Julia's Bedroom UX Prototype Lock

- **Status:** **AUTHOR APPROVED – UX PROTOTYPE LOCKED**
- **Approval:** Author approval recorded 2026-10-15.
- **Project:** The Baker Street Cases — Case 01, *The Speckled Band*
- **Scene:** Chapter III, S04 — Unusual Details
- **Scene ID:** `ch03.s04.unusual-details`
- **Prototype:** M10.1.2 — isolated local investigation preview

## Approval scope

This lock covers the UX and learning copy of the isolated Julia's Bedroom investigation prototype. It does not approve a new mandatory Chapter III activity, change the script lock, or authorize integration into the main story navigation.

The prototype displays two selectable places: Bell Rope and Small Opening. The room image has no always-visible markers; learners may toggle **Show/Hide points of interest**. On desktop, the room and selected detail are displayed side by side while the room remains visible. On mobile, the room is above the detail panel.

## Approved image and geometry

- **Approved room master:** `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png`
- **SHA-256:** `3C9021FC77A9FE284CEC31CA591C516EB4F24CB7FEDD4D765D2655CF008E6997`
- **Image size:** 1536 × 1024 px
- **Bell Rope bounds:** centerX `0.875`, centerY `0.44`, width `0.08`, height `0.22`.
- **Small Opening bounds:** centerX `0.914`, centerY `0.079`, width `0.071`, height `0.092`.

Bounds are normalized to the unchanged 3:2 master image. The image remains visible while an object detail is open.

## Approved English copy

The observation sentences below reproduce the locked S04 narration verbatim.

### Bell Rope

- **Accessible/object name:** `Bell rope beside the bed`
- **Observation:** `Beside it hung a thick bell rope, its tassel lying on the pillow.`
- **Question:** `What can Watson record from sight alone?`
- **Correct answer:** `A thick rope hangs beside the bed.`
- **Incorrect answer:** `Its purpose is known.`
- **Correct feedback:** `That is an observation Watson can record.`
- **Incorrect feedback:** `We cannot know the rope's purpose from sight alone.`

### Small Opening

- **Accessible/object name:** `Small opening high in the wall`
- **Observation:** `A small opening sat high in the wall above the rope.`
- **Question:** `Which question still needs investigating?`
- **Correct answer:** `What is the opening used for?`
- **Incorrect answer:** `Where is the opening?`
- **Correct feedback:** `Its position is visible, but its purpose is still unknown.`
- **Incorrect feedback:** `Watson can see where the opening is. Its purpose needs further investigation.`

Questions, answer choices, and feedback are author-approved teaching copy for this prototype only. They do not amend the locked Chapter III script or its required activities. Copy stays neutral about the rope's and opening's purpose and does not disclose the later solution.

## Interaction and accessibility

- Both image targets and the equivalent text list use real buttons and work with mouse, touch, and keyboard.
- Visible keyboard focus, accessible names, live feedback, and focus return to the initiating target are retained.
- Explored-object state and answered-question state are distinct, non-color-only statuses.
- `prefers-reduced-motion` is respected.
- Discovery markers are optional; the alternative text list remains available regardless of that setting.

## Isolation and state boundaries

The prototype is served at `/previews/m10.1-julia-bedroom/index.html` and is not linked from normal story navigation. It is not an implementation of Chapter III runtime progression.

Selection, examined status, answers, and feedback are held only in component memory and reset on reload. The prototype grants no evidence, changes no evidence IDs or grant events, writes no save data, and does not touch save v3, Case File, or Evidence Board.

## Verification and related milestones

- **M10.0:** follows the completed read-only Interactive Investigation Engine technical audit.
- **M10.1.2:** the isolated prototype UX refinement and browser verification; the project test suite passed **57/57** on 2026-10-15, including Chapter I–II regression coverage, master hash, normalized geometry at desktop/tablet/mobile sizes, keyboard/focus return, responsive rendering, transient state, spoiler/evidence/save boundaries, and correct and incorrect feedback for both objects.
- **Chapter III runtime integration:** **NOT COMPLETED**. This lock does not authorize or represent runtime integration.
