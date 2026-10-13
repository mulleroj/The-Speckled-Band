# M07.4 — Helen Audio Assets QA

- **Status:** AUDIO: AUTHOR APPROVED – AUDIO LOCKED; RUNTIME: AUTHOR APPROVED – RUNTIME LOCKED
- **Author approval date:** 2026-10-13
- **Technical QA date:** 2026-10-13
- **Runtime approval and lock date:** 2026-10-13
- **Runtime integration:** AUTHOR APPROVED – RUNTIME LOCKED; see `M07_4_HELEN_LISTENING_DESIGN.md`.
- **Source:** Three Edge downloads in the user's Downloads folder, copied byte-for-byte.

## Assignment and checks

| File | Topic | Generation ID | MPEG format | Frame-derived duration | Size | SHA-256 | Author status |
|---|---|---|---|---:|---:|---|---|
| `ch01.testimony.helen.answer-01.v01.mp3` | Stoke Moran | `Ee6LbZOqNxHTH7pLqha7` | MPEG-1 Layer III, 492 frames | 12.85 s | 222,805 bytes | `A2CF1AA58DD81E0E34086E62901AF9C8AEF7B2280CEA37FAB29FC39503DCEBD2` | AUTHOR APPROVED – AUDIO LOCKED |
| `ch01.testimony.helen.answer-02.v01.mp3` | Julia's death | `MshAey2N8cWMUgnIUn1P` | MPEG-1 Layer III, 358 frames | 9.35 s | 166,799 bytes | `B30C894CFCD17F3ED0F943F4D29EF38FD681EF2C66F41C2C5FACE661A3226E67` | AUTHOR APPROVED – AUDIO LOCKED |
| `ch01.testimony.helen.answer-03.v01.mp3` | The whistle | `xVnK4sWRlO7WuHWfujnr` | MPEG-1 Layer III, 324 frames | 8.46 s | 152,588 bytes | `56D5DE9E066D33F5C752284455B2E4F9519BE8CEFEC0D4BC6C96EDAEA1BDBEA8` | AUTHOR APPROVED – AUDIO LOCKED |

All three files have an MP3 MPEG frame signature and a valid sequence of MPEG-1 Layer III frames. Durations are calculated from frame count and sample rate. Source and destination SHA-256 values match for each file, so the downloaded MP3 bytes were preserved unchanged.

The generic Edge filenames do not contain Generation IDs or embedded identifying metadata. The assignment above follows the three consecutive names `New tts node (1).mp3` through `(3).mp3` and their durations, which match the documented approximate durations (12.8 s, 9.3 s, 8.4 s). This is a consistent assignment, but the files alone do not independently prove the Generation IDs.

The author listened to and approved all three complete recordings on 2026-10-13. This supersedes the earlier pending-listening status for recordings 02 and 03; all three v01 files are now **AUTHOR APPROVED – AUDIO LOCKED**. The exact spoken script remains in `docs/M07_4_HELEN_AUDIO_SCRIPT_DRAFT.md` and has not been changed. This technical QA did not run speech transcription or an automated word-for-word parity check; the approval recorded here is the author's listening approval of these specific files. Their current local SHA-256 values were rechecked against this table.

No conversion, trimming, normalization, playback-rate adjustment, or new audio generation was performed. The asset approval by itself did not authorize runtime integration; separate implementation approval was subsequently given on 2026-10-13. The author then personally reviewed the inline testimony accordion in the live game and approved the final runtime on 2026-10-13. The runtime uses these unchanged audio bytes. The approved integration preserves the locked transcripts and Watson questions, existing Case File evidence, and save v3; it does not change other scenes or Chapter II.
