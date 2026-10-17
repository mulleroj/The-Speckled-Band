# M10.2 — Three Windows Investigation Prototype

- **Review state:** `M10.2.1 – AUTHOR APPROVED – UX PROTOTYPE LOCKED`
- **Copy state:** `AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED`
- **UX lock:** [M10_2_THREE_WINDOWS_UX_PROTOTYPE_LOCK.md](M10_2_THREE_WINDOWS_UX_PROTOTYPE_LOCK.md)
- **Scene:** Chapter III, S03 — The Three Windows (`ch03.s03.three-windows`)
- **Preview:** `/previews/m10.2-three-windows/index.html`
- **Implementation:** isolated facade study; not linked from story navigation.

## Image and measured target rectangles

The preview uses only the approved no-character occupied-wing facade architecture master:

- `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png`
- SHA-256: `FA51600567CB0424F031773399BD5DC38A6221ED885D4A8EABD3746EB16483F8`
- PNG dimensions: 1536 × 1024 px.

The following rectangles were measured against the full, uncropped 1536 × 1024 master and encode center X, center Y, width, and height normalized to the image. Approximate source-pixel rectangles are included to make the measurements reviewable. They cover the three window frames; no character scene art is used.

| Internal target | Learner label | Approx. pixel rectangle (left, top, width, height) | Normalized center X, center Y, width, height |
|---|---|---:|---|
| `facade-window-left` | Left window | 487, 453, 148, 221 | `0.3652, 0.5503, 0.0964, 0.2158` |
| `facade-window-middle` | Middle window | 700, 444, 170, 247 | `0.5111, 0.5542, 0.1107, 0.2412` |
| `facade-window-right` | Right window | 956, 450, 167, 232 | `0.6768, 0.5527, 0.1087, 0.2266` |

The middle window's shutter exploration is a contextual action in its detail panel, not a fourth overlapping hotspot. Optional markers use neutral dots, not Window 1/2/3 numbering.

## English copy — originally submitted as draft

Introductory copy: “Observe the windows” / “Choose a window. Look for details that Watson can see.” The selectable labels are “Left window”, “Middle window”, and “Right window”. The shared prompt is “Which detail can Watson observe?”

### Left window

- Observation: “Glass panes sit inside a stone frame.”
- Choices: “Glass panes are visible.” (correct); “Closed wooden shutters cover it.” (incorrect).
- Correct feedback: “Yes. Glass panes are visible in this window.”
- Retry feedback: “Look at the opening again. Glass panes are visible here.”

### Middle window

- Observation: “Closed wooden shutters cover the window inside its stone frame.”
- Choices: “Closed wooden shutters cover the opening.” (correct); “Glass panes are visible.” (incorrect).
- Correct feedback: “Yes. The closed shutters are visible. Their operation has not been tested here.”
- Retry feedback: “Look at the opening again. Wooden shutters cover it.”
- Context action: “Look more closely at the shutters”.
- Close action: “Hide shutter details”.

### Shutter detail

- Observation: “The visible wooden panels have several horizontal slats.”
- Question: “Which detail can Watson see on the panels?”
- Choices: “They have horizontal wooden slats.” (correct); “Clear glass fills the panels.” (incorrect).
- Correct feedback: “Yes. The horizontal slats are visible in the image.”
- Retry feedback: “Look at the panels again. They are made of horizontal wooden slats.”

### Right window

- Observation: “Glass panes sit inside a stone frame.”
- Choices: “Glass panes are visible.” (correct); “Closed wooden shutters cover it.” (incorrect).
- Correct feedback: “Yes. Glass panes are visible in this window.”
- Retry feedback: “Look at the opening again. Glass panes are visible here.”

The copy above was submitted as draft learning text for the initial review. The author later approved and locked it for this isolated prototype in M10.2.1; none of the English text was changed for that approval. The preview shows no window-to-room/person assignments and contains no outcome from Holmes's shutter test. It does not alter the locked `ch03.activity.map-windows` activity or its answer choices.

## Boundaries

The prototype reuses the M10.1 investigation renderer and styling with optional location titles, progress wording, marker labels, a back-button label, observation timing, marker styling, and one optional contextual activity. M10.1 defaults remain intact: its back button still says “Back to the room”, its observations appear on open, and its markers retain their approved appearance.

For M10.2.1, the close action says “Back to the windows”. Compact check markers sit on each target's upper edge; the original normalized rectangles and full-size hit areas are unchanged. Main and shutter-detail observations stay hidden from both sight and the accessibility tree until a player selects either answer. Correct and incorrect answers reveal the existing feedback and observation. Reopening a window restores each answer, feedback, and observation. Opening without answering records only `Examined`; an incorrect answer does not block another window.

Exploration and answers stay in component memory and reset on reload. There are no evidence IDs, grant events, save writes, or Chapter III navigation changes in this preview.

## M10.2.1 interaction and presentation changes

- The shared renderer exposes `backLabel`, `observationTiming`, and `markerStyle` options. Defaults retain the M10.1 UX lock; the facade preview opts into `Back to the windows`, `after-answer`, and `compact-top-edge`.
- Compact markers are a facade-only style. They do not change the hotspot rectangles, 44 px minimum target size, focus outline, selected-window highlight, or the alternative list's examined/answered text.
- Deferred main and contextual observations stay empty and hidden before an answer, so the answer is absent from the accessibility tree. Selecting an answer fills and reveals a screen-reader status after feedback. The facade image alternative text is neutral and does not announce the answer.
- The contextual shutter action remains separate from the main middle-window question. Its observation follows the same answer-first rule. Nothing changes the locked `ch03.activity.map-windows` activity or reveals assignments/test outcomes.
- English learning copy is unchanged and is now `AUTHOR APPROVED – PROTOTYPE LEARNING COPY LOCKED`.

## Verification

- Approved master hash, PNG signature, and 1536 × 1024 dimensions verified.
- Pre-change baseline: **66/66 passed**.
- M10.2.1 full project regression suite: **66/66 passed**, including Chapter I–II, save-v3, Evidence Board, M10.1, and all nine Three Windows checks. Focused M10.1 and Three Windows suites: **19/19 passed**.
- Screenshot capture check: **1/1 passed** and refreshed the six listed review images.
- Browser checks covered desktop, tablet, and mobile geometry; exact normalized window targets and 44 px minimum hit regions; compact marker alignment; M10.1 button/observation defaults; M10.2 answer-first observations and correct/incorrect feedback; reopening and state restoration; keyboard/focus behavior; contextual shutter exploration; transient state; and no evidence/save effects. The static request handler test served both the preview route and approved master. `git diff --check` passed.
- The development server started at `http://127.0.0.1:58701/previews/m10.2-three-windows/index.html`. Direct localhost navigation from the app browser was blocked by its browser policy, so screenshots and interaction tests used the Playwright fixture route; direct app-browser HTTP rendering is not claimed as verified.
- Review screenshots: `artifacts/m10.2-three-windows/facade-default.png`, `facade-points-of-interest.png`, `left-window-before-answer.png`, `left-window-after-answer.png`, `middle-window-shutters-detail.png`, and `mobile-middle-window-detail.png`. The older `middle-window-detail.png` remains as an earlier M10.2 review artifact.
- Screenshots are review artifacts only and are not part of source control.
