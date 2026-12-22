# M11.7 — Pilot Take Selection Lock

**Status: AUTHOR LISTENING LOCK – APPROVED**

**FULL AUDIO TECHNICAL QA – PENDING**

**RUNTIME INTEGRATION – NOT APPROVED**

## Author decision

On 20 October 2026, the author listened to all six M11.6 pilot takes and selected take B for these three Audio Moment IDs. This is a per-moment decision; it does not establish a default preference for take B in future generations.

| Audio Moment ID | Canonical role | Voice / Voice ID | Model | Selected file (B) | SHA-256 | Size | Parsed duration |
|---|---|---|---|---|---|---:|---:|
| `ch03.s06.holmes.plan` | `HOLMES` | James / `lUTamkMw7gOzZbFIwmq4` | `eleven_v3` | `ch03.s06.holmes.plan__B.mp3` | `A281013AE3344642500CA86BABEF43F2695DCD114F4E7C5E66760CC39F386BE5` | 349214 bytes | 20.770 s |
| `ch02.s02.watson.03` | `WATSON_DIALOGUE` | Joshua / `XcewRAiLXNhG1QTvdTFl` | `eleven_v3` | `ch02.s02.watson.03__B.mp3` | `F47079CCD70E1C35688BA6D365EEFD388CA2ED18B4306457679759E6BDFBFE1B` | 164894 bytes | 9.250 s |
| `ch03.s03.narration.shutter-test` | `WATSON_NARRATOR` | Joshua / `XcewRAiLXNhG1QTvdTFl` | `eleven_v3` | `ch03.s03.narration.shutter-test__B.mp3` | `969951DFA77379CDDEE45D77FDEEE931B5A487DD3FA6EB7037A92A28DA4648AC` | 405221 bytes | 24.270 s |

## Preserved alternate takes

Variant A remains in `artifacts/audio-sprint-20261020/M11_6_PILOT/` as the alternate. It has not been deleted, renamed, or moved.

| Audio Moment ID | Alternate file (A) | SHA-256 | Size | Parsed duration |
|---|---|---|---:|---:|
| `ch03.s06.holmes.plan` | `ch03.s06.holmes.plan__A.mp3` | `77B1E5D42F5198013A03410CCB960802EFD6B635C3A8D03D9CC5150E60E588F9` | 408146 bytes | 24.450 s |
| `ch02.s02.watson.03` | `ch02.s02.watson.03__A.mp3` | `B5FCBB55040329036086DB55B1C767CBCDD96C43CDF9FB27A02A211118F34962` | 194151 bytes | 11.080 s |
| `ch03.s03.narration.shutter-test` | `ch03.s03.narration.shutter-test__A.mp3` | `7744E91287DAA6708E392040E1992D58AE207E1BC7524324231AFD84DD743F85` | 391428 bytes | 23.410 s |

## Technical evidence and limitations

- All six MP3 files exist in the pilot folder and their SHA-256 hashes match the M11.6 report.
- The local structural pass found ID3 headers, parsed sequential MP3 frame headers, zero parser warnings, and zero unparsed trailing bytes. Durations above are calculated from parsed frame counts and sample rates; they are not full decoder results.
- FFmpeg/ffprobe or another full audio decoder was unavailable. **Full audio decode QA remains pending.** Before any project playback integration, verify complete decoding, duration, sample rate/format, and playback compatibility in the project.
- Generation IDs were not visible in the ElevenLabs UI/history and remain unavailable.
- Pilot account evidence: 746 credits observed consumed in total; last observed balance was 65,587 credits. These figures describe the pilot only and do not authorize further generation.

## Authorization boundary

**AUTHOR LISTENING LOCK – APPROVED** for the three selected B takes above.

**FULL AUDIO TECHNICAL QA – PENDING.**

**RUNTIME INTEGRATION – NOT APPROVED.**

The A variants remain preserved alternatives. No automatic A/B selection rule is established for future audio moments. No additional audio moment is authorized by this selection lock.