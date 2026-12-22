# M11.9 — Production Take Selection Lock

**AUTHOR APPROVED — 2026-10-20**

## Status

**8 AUDIO MOMENTS AUTHOR APPROVED**

**115 AUDIO MOMENTS NOT YET GENERATED**

**FULL TECHNICAL QA PENDING**

**RUNTIME INTEGRATION NOT AUTHORIZED**

The five M11.8B take selections below are individual author decisions. A/B choices do not establish an automatic preference for future audio.

## M11.8B selected takes

| Audio Moment ID | Selected take | Voice / Voice ID | Model | Selected MP3 | SHA-256 | Alternate MP3 | Alternate SHA-256 |
|---|---|---|---|---|---|---|---|
| `ch02.s03.roylott.04` | A | Julian / `7p1Ofvcwsv7UBPoFNcpI` | `eleven_v3` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch02.s03.roylott.04__A.mp3` | `433EF57D501586AA334E307276ED1019FF76C6ADA0BECA12B4059B2B81559850` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch02.s03.roylott.04__B.mp3` | `8A3AB00F32125F836DDF6011457A996ED1D516E478DAC64D1C94AB4B42783B3B` |
| `ch02.s03.roylott.07` | A | Julian / `7p1Ofvcwsv7UBPoFNcpI` | `eleven_v3` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch02.s03.roylott.07__A.mp3` | `DD62A0B3C50D7E59EBEB4953AD7695598D89C527D48A50D9F82D1C292A43C62A` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch02.s03.roylott.07__B.mp3` | `ADD2937A36792A60DDEF5AB51CA97762B47FF7D90C3313D08775C2AF61EF7124` |
| `ch03.s01.driver.confirm` | B | Hugh / `2UMI2FME0FFUFMlUoRER` | `eleven_v3` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch03.s01.driver.confirm__B.mp3` | `BE96529C70D5BE80B97AC4A2247AF92B8C5EF31DA0912ACC5EAFAAD3C1995D57` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch03.s01.driver.confirm__A.mp3` | `3F17445E8F9BCC5BBD9342C999F4344CA065733A7E6B48D3DC54D314AA32153F` |
| `ch03.s01.driver.path` | A | Hugh / `2UMI2FME0FFUFMlUoRER` | `eleven_v3` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch03.s01.driver.path__A.mp3` | `AC239A1ED0A245E213654C02C79EC2EBE571349B7F8B0A57FF25C452AD4E5937` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch03.s01.driver.path__B.mp3` | `11E34856FD8ABC221C99D1916C9E4BE338F9FB420585E2F5EEC37C0833BE20CC` |
| `ch03.s02.helen.welcome` | B | Megan / `45Ax8wdajmGTaLOJAJwK` | `eleven_v3` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch03.s02.helen.welcome__B.mp3` | `6C74DF1E24D5F8B70F566545B3CE97CEC76880E87A8EF6336A31F035C9DA2BFD` | `artifacts/audio-sprint-20261020/M11_8B_BATCH_01/ch03.s02.helen.welcome__A.mp3` | `31D7D43086552C3019AFAB36D6531F28CBAEB82803A44C7D9C3B887A01129B23` |

Every selected and alternate MP3 was present at verification; all ten current SHA-256 values matched `M11_8B_PRODUCTION_REPORT.md`. The byte sizes, frame-derived durations, and per-file technical results remain in that report. Both takes remain preserved; none was renamed, moved, or deleted.

## Technical QA and authorization

- The local structural scan parsed every MPEG Layer III frame at 44.1 kHz / 128 kbps with no trailing unparsed bytes.
- Full decode QA was not performed because FFmpeg/ffprobe were unavailable. It remains pending.
- Generation IDs were not exposed in the ElevenLabs interface.
- **AUTHOR LISTENING: APPROVED** for these five selected takes.
- **FULL TECHNICAL DECODE QA: PENDING.**
- **RUNTIME INTEGRATION: NOT AUTHORIZED.**

## Billing reconciliation

The read-only ElevenLabs account check showed **65,238 credits remaining**. The TTS history showed exactly two outputs for Helen's approved 98-character prompt and Megan voice. The balance decreased from the previously documented 65,336 to 65,238, confirming 98 credits. Together with the first four confirmed charges (251 credits), M11.8B consumed **349 credits** total, matching the 65,587 pre-batch and 65,238 post-batch balances. No unexplained discrepancy was found. Aggregate 7-day Usage analytics showed 1.09K credits and 16 billable requests; it is rounded and not a per-generation ledger.

## M11.7 pilot continuity

The three previously approved pilot takes remain locked by [M11.7 Pilot Take Selection Lock](M11_7_PILOT_TAKE_SELECTION_LOCK.md):

- `ch03.s06.holmes.plan` — James, `lUTamkMw7gOzZbFIwmq4`, `eleven_v3`, take B.
- `ch02.s02.watson.03` — Joshua, `XcewRAiLXNhG1QTvdTFl`, `eleven_v3`, take B.
- `ch03.s03.narration.shutter-test` — Joshua, `XcewRAiLXNhG1QTvdTFl`, `eleven_v3`, take B.

Those three plus the five M11.8B selections make eight author-approved audio moments. From the 123 approved coverage moments, 115 do not yet have a generated take. The three pilot selections and the five microbatch selections do not authorize runtime integration or additional generation.
