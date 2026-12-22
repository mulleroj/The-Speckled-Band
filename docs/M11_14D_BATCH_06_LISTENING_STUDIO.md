# M11.14D — Batch 06 recovery studio

**Branch:** `feat/m06-visual-integration`  
**Studio:** `artifacts/audio-batch-06-recovery-20261022/BATCH_06_LISTENING_GUIDE.html`  
**Selection namespace:** `sherlock-holmes:speckled-band-batch-06-20261022:selection:v1`

## Scope and audio status

The interface is based on M11.13F / Batch 05 HTML layout and selection behavior. The original Batch 05 files were not edited. Batch 06 lists all 20 planned moments with exact `tts_input_text`, voice and scene, and the 40 recorded Generation IDs. Generation IDs are connected to each moment as recorded in M11.14B, but none are assigned to A/B by ordering. The one local MP3 was copied byte-for-byte from Downloads into this batch's quarantine directory. Its SHA-256 remains `536A774551C69EB3519979006481EE1909BD7AE67552A09B53790A925FB033D5`; generation ID `akyEcZdHly2Azf3v3VQM` is evidenced by the original Zone.Identifier, while A/B remains UNKNOWN. Original file in Downloads was retained.

Current counts:

- 1 MP3 available in the recovery folder; 0 assigned to A/B and playable.
- MPEG-1 Layer III structure checked for that file: 930 contiguous frames at 44.1 kHz, no trailing bytes.
- Full decode was unavailable in the shell (no ffmpeg/ffprobe/mpg123/mpg321). The guide will attempt full decode with browser Web Audio when imported.
- 39 output files are still absent locally; their A/B labels remain unknown.
- The M11.14C connector recovery found completed Flow results only for sequence 77 because its session IDs were available. Signed download failed in browser with `ERR_BLOCKED_BY_CLIENT`. The current browser is not authenticated to ElevenLabs. No further recovery download was attempted.

## Manual file matching

Use the guide's MP3 chooser. It checks extension, size, SHA-256, ID3 and contiguous Layer III frames, and attempts full browser decode. Exact known SHA-256 can identify the one recovered Generation ID. For all other files, the author must choose a Generation ID from the 40-item list and confirm both ID and A/B against the official ElevenLabs record. The same Generation ID cannot replace an existing mapped file; duplicate hashes are refused. Invalid/ambiguous inputs remain in quarantine and cannot play or be selected.

Local audio blobs are stored in IndexedDB in the browser profile; selections and notes use the Batch 06 localStorage namespace. Both are scoped to this guide/browser profile and do not write to the canonical audio archive. JSON import requires the exact Batch 06 ID set and `import_authorized=false`; selected A/B rows are accepted only when the corresponding playable file is loaded and confirmed. Export always includes all 20 IDs.

## Tests and limits

- `node --check` on the Batch 06 JavaScript: PASS.
- Data contract check: 20 unique Audio Moment IDs, 40 unique Generation IDs, two IDs per moment, queue sequences 77–83, 85–95, 101–102: PASS.
- Recovered file hash, MPEG frame scan: PASS as described above.
- Live browser execution and clicking controls were blocked by the computer-use browser URL policy for local `file://` pages; no policy workaround was attempted. Therefore IndexedDB persistence, localStorage autosave, chooser workflow, JSON import/export, media playback, and offline reload were not interactively verified in this run.
- No paid generation or credits were used in M11.14D. No import to canonical archive, commit, or push occurred.

