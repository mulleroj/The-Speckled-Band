# M07.3 — First Evidence Connections Pilot

**Status:** AUTHOR APPROVED – LOCKED  
**Approval date:** 2026-10-12  
**Baseline:** `feat/m06-visual-integration` at `b2bedec46e46931d4bf12064b788551d2e502d61`  
**Scope:** One optional Chapter I connection between already-acquired `ticket` and `mud`, in `ch01.deduction`.

## Approved interaction

1. The learner enters The First Deduction after the existing observation gate. Holmes’s original question, answer choices, feedback, and Teacher Mode note remain hidden until the learner creates a link or skips the activity.
2. Two directly clickable, keyboard and touch operable cards show only the direct observations:
   - Ticket: “A small ticket is partly visible in Helen's glove.”
   - Mud: “Fresh mud marks are visible on Helen's left sleeve.”
3. Selecting both cards draws a subtle line between them and immediately records one provisional working connection labelled **question to verify**. It does not select a relationship, add evidence, or confirm an inference.
4. The original Holmes question appears after the link is created. The learner may instead skip the activity and continue to that question. Selecting a linked card again removes the link; the Evidence Board also allows removal.
5. Only the original deduction response provides correctness feedback. Its locked prompt and answers are unchanged.

The Evidence Board presents working links in their own section, separate from canonical evidence. Removing a link does not remove either observation. The registry descriptions remain unchanged for the canonical records and Evidence Board.

## State and compatibility

- Activity ID: `ch01.activity.connect-evidence`; fixed connection ID: `ch01.connection.ticket-mud`.
- Save envelope remains version 3 and retains the current storage key.
- A new link stores only the fixed evidence IDs and `question-to-verify` status. Previously saved valid v3 links with relationship and classification fields remain readable; validation normalizes them to the provisional status. Invalid IDs, malformed links, unreached scenes, or missing observations are discarded.
- The activity does not alter evidence IDs, clue arrays, `answer`, scene gates, completion, or Chapter II state. It adds no new canonical evidence.
- No Chapter II or III connections, new script, illustration, audio, or other gameplay feature is included.

## Final verification

- **Author decision:** M07.3 approved and locked on 2026-10-12, including direct card selection, the visual link, neutral observation copy, skip behavior, unchanged Holmes question, separate working links, and save v3 compatibility.
- **Automated suite:** `npm test` — **45 passed, 0 failed**. Includes Chapter I and II paths, Evidence Board, Teacher Mode, keyboard interaction, mobile touch targets and overflow, v3 round trips, and older-link normalization.
- **Diff check:** `git diff --check` — passed; only Git’s existing LF-to-CRLF working-copy notices were printed.
- Browser assertions and screenshots use the Playwright fixture route `m02.test` that serves local files in-browser. They are automated fixture evidence, not real HTTP verification.
- The approved scene PNGs, evidence registry, and locked Chapter I and II scripts are unchanged.
- Local commit is authorized for M07.3 files only. No push, merge, deploy, or SchoolLab integration is authorized.

## Future boundary

This pilot supports one fixed Chapter I pair. It is not a reusable Chapter II or III design. Any later chapter needs separate source and reachability rules, stable IDs, and a decision about actual acquired Chapter I evidence versus recap text. A narrative recap must not be represented as evidence that the learner acquired.
