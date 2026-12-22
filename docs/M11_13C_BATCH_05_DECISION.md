# M11.13C — Batch 05 author decision and preflight

**Date:** 2026-10-22  
**Scope:** Author decision for the next 20 uncovered queue moments only. This addendum does not revise the broader M11.2 voice lock or authorize paid generation.

## Author decision recorded

- Production route: GPT → ElevenLabs connection.
- Requested model: `eleven_v3`.
- Holmes: James, Voice ID `lUTamkMw7gOzZbFIwmq4`.
- Watson dialogue and narration: Joshua, Voice ID `XcewRAiLXNhG1QTvdTFl`.
- Requested settings, if supported: Stability 0.5; MP3 44.1 kHz / 128 kbps.
- Previously imported 111 MP3 remain author-selected. Do not regenerate or re-evaluate them.
- The existing voice-use-rights status remains **UNVERIFIED**.

The author's model choice is recorded for Batch 05. The M11.2 general lock remains unchanged. The GPT → ElevenLabs speech-generation interface exposes `model_id`, `voice_id`, `prompt`, and `generations_count`; it exposes no Stability, bitrate, or sample-rate controls. The read-only `eleven_v3` TTS schema likewise exposes no such settings. The requested historical settings therefore cannot be confirmed or applied through this connector.

## Batch 05 scope

Use only these 20 currently uncovered IDs from `artifacts/audio-sprint-20261020/M11_4_TTS_PRODUCTION_QUEUE.jsonl`, in this order:

1. `ch03.s05.holmes.cat-in-safe` (sequence 39)
2. `ch03.s05.holmes.milk-notice` (40)
3. `ch03.s05.holmes.chair-intro` (41)
4. `ch03.s05.holmes.chair-result` (42)
5. `ch03.s05.holmes.notice-lash` (43)
6. `ch03.s05.holmes.ask-lash` (44)
7. `ch03.s05.holmes.leave` (45)
8. `ch03.s06.holmes.advice` (46)
9. `ch03.s06.holmes.crown-question` (47)
10. `ch03.s06.holmes.window-visible-question` (48)
11. `ch03.s06.holmes.watch-plan` (50)
12. `ch03.s06.holmes.withhold` (51)
13. `ch02.s05.watson.02` (55)
14. `ch02.s06.watson.03` (56)
15. `ch03.s02.choice-group.helen-response.listen.watson` (57)
16. `ch03.s02.choice-group.helen-response.stay-near.watson` (58)
17. `ch03.s04.watson.no-bell` (59)
18. `ch03.s05.watson.lash-answer` (60)
19. `ch02.s05.narration.s05Opening.01` (75)
20. `ch02.s06.narration.s06Opening.01` (76)

The canonical queue remains the source for exact TTS text. Total input is 1,238 characters: 12 Holmes lines, 6 Watson dialogue lines, and 2 Watson narration passages. Each planned output pair uses `<Audio Moment ID>__A.mp3` and `<Audio Moment ID>__B.mp3`. The IDs remain `NOT_GENERATED` until paid production completes. Selection of the new takes remains pending author listening.

## Cost preflight and authorization gate

The ElevenLabs connector's `estimate_only` preflight was run for each exact queue text, approved voice ID, `eleven_v3`, and two requested generations. The 20 estimates totaled **2,475.7524 credits** and **USD 0.4501368**. Each estimate explicitly reported that nothing was generated and nothing was charged. Each estimate response also returned a newly created Flow container (`flow_created=true`); these are estimate containers, not generated audio.

For a simple whole-credit ceiling, the author approved a maximum of **2,476 credits** in the M11.13C follow-up. The connected tools do not expose the current account credit balance. Per-item estimate-only and actual generation charges will be tracked against the approved cap; stop before any item whose estimate would exceed the remaining authorization.

**Paid generation: AUTHORIZED up to 2,476 credits.** Production and local import status are recorded in the completion report when available. Until an author selects the new takes, these outputs remain unselected and coverage remains 68/123. `FULL_DECODE_QA = PENDING` unless a full decoder check is actually completed.

## Git and preservation

Recorded on existing branch `feat/m06-visual-integration`, HEAD `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`. Existing WIP, audio archive, and M11.12G backup were preserved. This new document is unstaged; no commit or push was made.
