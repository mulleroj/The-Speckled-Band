# Chapter III — Interaction Design and Technical Review

**Status:** DRAFT – AWAITING AUTHOR REVIEW\
M08.2 design only. No runtime, engine, save, or test edits.

## Five story-led activities

1. **Observe / report (S02):** note the scaffold as directly visible and Helen's explanation as her belief. Both accurate notes continue; unsupported certainty gets a source reminder and retry.
2. **Map three windows (S03):** use Helen's room order from the main block outward. This records testimony as testimony; answer is not a progression gate.
3. **Rope provenance (S04):** identify Helen's statement as her belief before Holmes tests the rope. Holmes's no-wire test is separately narrated.
4. **Record objects (S05):** capture the milk saucer and looped lash as observations while leaving purpose unknown. The chair is not part of this interaction because Watson does not know Holmes's result.
5. **Question to carry (S06):** choose a useful question for the night watch. All choices are valid, revisable, non-scored and add no evidence.

S01 has one optional “Look across the fields” interaction, not a quiz. S02's two Watson replies are supportive story choices, not an activity. These replace the former twelve check activities.

## Progressive room search and recovery

Present one room area/object at a time. Use a short authored event, then expose the neutral hotspot and matching action-list control. Important evidence is granted at the narrated sight/test event, never because of a correct answer or precise click. Before S03–S05 exit, Holmes naturally recaps any missed important observation; the same source event grants the record once. No penalty or interpretive hint.

All controls have equivalent real buttons in scene order. Keyboard/screen-reader/touch routes produce the same content, evidence and progression. A learner may skip any activity and read/hear no mandatory audio: narrative and dialogue are available as text. No timer, score, drag-only behavior, dead end, or canonical story branch.

## Access and mobile

Use semantic headings, visible focus and predictable focus order; Enter/Space activate. Every hotspot is duplicated in the ordered action list. On mobile, stack art, narration and large action buttons vertically; do not require zoom, horizontal pan, hover, or tiny taps. Announce acquired evidence without moving focus. Respect reduced motion; no key information depends on movement or audio.

## Evidence and save boundary

The seven evidence proposals are in EVIDENCE_PLAN.md. Keep direct observation, Helen's testimony, Holmes's test, and open questions distinct. Evidence Tray remains a view of Case File records, never another store. Do not disclose the fixed bed, Holmes's chair result, cause of death, or object purpose.

Chapter III remains planned; current scene registry and v3 restore cover Chapters I/II. Independent entry and durable restoration need a later technical decision. This design adds no hotspot state or save field. If implementation requires a schema bump, broad refactor, or second evidence store, pause for author review.
