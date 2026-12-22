# M07.1 Activity Contracts and M07.2 Visual Audit

**Date:** 2026-10-12  
**Baseline:** `feat/m06-visual-integration` at `b2bedec46e46931d4bf12064b788551d2e502d61`  
**Scope:** Documentation and visual audit for `ch01.observations`. No runtime implementation.

## M07.1 — Pilot activity contract

### Existing contract at the audited source

| Action ID | Runtime scene / trigger | Existing control and source | Evidence effect | Contract for any future visual layer |
|---|---|---|---|---|
| `ticket` | `ch01.observations` / `inspect-ticket` | “Look at the glove”; a partly visible ticket fragment | Adds existing `ticket` observation once; supports travel by train | Only point to the ticket itself if it can be seen clearly at the rendered size. Keep the existing button as the equivalent control. |
| `mud` | `ch01.observations` / `inspect-mud` | “Examine the left sleeve”; marks described as fresh mud | Adds existing `mud` observation once; supports possible road travel | Only point to marks that can be identified as mud in the displayed image. Keep the existing button as the equivalent control. |
| `fear` | `ch01.observations` / `inspect-fear` | “Watch her expression”; scene dialogue: “I am afraid.” | Adds existing `fear` record once | No image hotspot. Keep access through the dialogue/text action. Distinguish the visible trembling (Watson’s observation) from Helen’s stated fear (her testimony); do not imply that trembling alone proves its cause. |

The controls are generated from `chapterOne.evidenceChoices`; each action calls `acquireEvidence` with its existing stable ID and reveal trigger. `acquireEvidence` is idempotent, so repeated activation does not duplicate a clue. The existing deduction gate requires `ticket` and `mud`. This pilot contract does not change that gate, the script, scene order, evidence IDs, save format, or progression.

### Chapter II continuity question — unresolved

How should Chapter II distinguish Chapter I evidence the learner actually acquired from a narrative recap when the learner enters Chapter II independently? A recap must not be represented as an acquired evidence card. Decide separately whether Chapter I records are carried only from a real Chapter I history, how they are presented in a direct Chapter II entry, and whether Evidence Connections may use each kind. Until that decision, do not add links, seed Chapter II with Chapter I clues, or change save v3. The current Chapter II `entryFacts` and `seedEvidenceIds` are empty; Chapter II’s narrated recap does not itself grant Chapter I evidence.

## M07.2 — Rendered-size visual audit

### Asset and method

- Approved original: `assets/visual/variants/scenes/baker-street/scene.case01.ch01-s03.first-observations__v01__approved.png`, 1536 × 1024, SHA-256 `cd32f276a3076e778632cb0b53b02ecf60e4d9647c7ec5d19991605092d9a4d2` (from the approved LOCK).
- Reviewed the unchanged original and the full-page Chapter I observations captures at all requested viewport dimensions. The captures below predate this documentation update and are existing working-tree audit artifacts; no screenshot files were altered.
- The existing layout uses a 3:2 stage, `object-fit: cover`, gradient shading, and a large bottom-aligned scene title. Therefore image visibility must be judged in the composed scene, including title overlay, not from the source PNG alone.

| Viewport | Capture | Ticket | Sleeve marks | Hotspot decision |
|---|---|---|---|---|
| 1440 × 900 | `artifacts/m06.2-approved-3-2/1440x900-03-observations.png` | Fragment is small and in the lower-left title overlay area; not reliably targetable as displayed. | Pattern is present but too subtle at this scale to identify confidently as mud. | Fail: neither region supports a precise, honest hotspot. |
| 1920 × 1080 | `artifacts/m06.2-approved-3-2/1920x1080-03-observations.png` | More pixels are available, but the title still overlaps the lower part of the scene and the ticket remains a small fragment. | Mud-like marks remain visually subtle against the detailed dark fabric. | Fail: enlarged viewport does not establish robust target boundaries or recognition. |
| 1024 × 768 | `artifacts/m06.2-approved-3-2/1024x768-03-observations.png` | Small fragment beneath/near the large title; not a reliable independent target. | Marks cannot be distinguished with confidence at the rendered scale. | Fail. |
| 390 × 844 | `artifacts/m06.2-approved-3-2/390x844-03-observations.png` | Small fragment is obscured by the lower title composition; precision tapping would be unsuitable. | Not reliably recognizable as mud on the narrow display. | Fail. |

**Result:** The visual audit does not justify either a ticket or mud hotspot. No interactive overlay was implemented. Retain the existing text/button controls for `ticket`, `mud`, and `fear`. Do not invent a hit region or edit/replace the approved illustration. Helen’s fear remains grounded only in the dialogue and must remain attributed to Helen’s words; trembling can be recorded as an observed manifestation without treating it as proof of why she trembles.

## Scope and verification boundary

- M07.1 contract and the Chapter II continuity question are documented here.
- M07.2 runtime pilot, hotspot markup, normalized coordinates, and save changes were not implemented because the visual audit failed the stated visibility threshold.
- No Chapter II–V activity, Evidence Connections, audio, script, illustration, or save-schema change is authorized or included.
- Per the instruction to stop after documentation when the audit is inconclusive, `npm test` and runtime visual regression checks were not run. The four existing captures are visual inspection evidence, not new browser captures from this turn and not real HTTP verification.
- No commit, push, merge, or deploy was performed.

## Author review requested

1. Confirm that text controls remain the appropriate M07.2 outcome for ticket and mud at the current approved layout.
2. Decide how a direct Chapter II entry should present Chapter I context without implying that recap text is acquired evidence, before designing Evidence Connections.
3. Resolve whether `fear` should remain a single mixed record or whether future content design should separately represent visible trembling and Helen’s spoken explanation. No runtime or save change is proposed here.
