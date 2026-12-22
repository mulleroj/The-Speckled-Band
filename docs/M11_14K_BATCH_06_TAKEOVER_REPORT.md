# M11.14K — Batch 06: převzetí stažených nahrávek

**Aktuální převzetí:** 2026-10-23 (Europe/Prague)  
**Větev:** `feat/m06-visual-integration`  
**Stav:** 20 kopií v pracovním adresáři; import do kanonického archivu neproveden

## Výsledek aktuálního scanu

Tento report nahrazuje předchozí stav M11.14K z 22. 10. 2026. Downloads bylo načteno znovu dne 23. 10.; standardní Windows Downloads cesta z registru je `C:\Users\mulle\Downloads`, shodná se zadanou cestou. Rekurzivní scan našel **21 MP3 vytvořených 23. 10. 2026**, mezi 15:01:21 a 15:08:29 místního času. Časy vytvoření i poslední změny jsou uvedeny v inventáři. Původní soubory nebyly upraveny.

Všech 21 dnešních MP3 mělo `Zone.Identifier` URL s cestou ElevenLabs `content_generation/{session_id}/{generation_id}/content.mp3`. Po porovnání s výrobními záznamy odpovídá **21 souborů 20 unikátním Generation ID a 20 Flow/Audio Moment ID**. Generation ID, session ID a text sedí na výrobní záznam daného Flow. `New tts node (6).mp3` a `(7).mp3` jsou bitově shodné kopie téhož Generation ID; převzal jsem jednu kopii a druhou ponechal v Downloads.

Celý aktuální Downloads scan obsahoval 176 MP3. Kromě dnešních 21 našel dvě starší kopie se známými hashi již evidovaného výstupu; převzímací skript je podle stávajícího manifestu vyloučil. Starší soubory se nepočítají mezi dnešní výběr.

Původní výběr a nový potvrzovací export `(1)` obsahují stejné položky: 20 unikátních momentů/Flow ID, 3× karta 1 a 17× karta 2. Všechna potvrzení souhlasí s původní volbou. Vazbu vybraného výstupu na Generation ID eviduji jako **AUTHOR-ATTESTED SELECTED CARD**: autorka v požadavku potvrzuje stažení vybrané karty a JSON uvádí kartu pro každý Flow; místní soubor nese odpovídající Flow běhu přes Generation ID/session metadata. Není k dispozici nezávislý záznam ElevenLabs UI, který by u všech 20 karet přímo zobrazil Generation ID. Kartu jsem neurčoval podle pořadí v API ani podle pořadí souborů. U Flow 77 navíc dřívější ověřený pilot přiřadil Generation ID `akyEcZdHly2Azf3v3VQM` ke kartě 1; nově stažený `FPMHiH62AWeXhnVeTsoR` je druhý kandidátní výstup a autorka potvrdila kartu 2.

## Inventář všech dnešních MP3
| Seq. | Flow ID | Audio Moment ID | Volba | Generation ID | Stažený soubor | Vytvořeno | Změněno | Bajtů | SHA-256 | Záznam |
|---:|---|---|---|---|---|---|---|---:|---|---|
| 77 | `dnOzrNYCyE0P7sovR3Ms` | `ch02.s06.narration.s06Departure.01` | SELECTED_FLOW_OUTPUT_2 | `FPMHiH62AWeXhnVeTsoR` | `New tts node (6).mp3` | 2026-10-23 15:01:21 | 2026-10-23 15:01:22 | 417573 | `858ea19adbbae683791e3e7511a30146e3ce83d4d7178634a3f6a69ebc9b7ded` | Copied to Batch 06 work area |
| 77 | `dnOzrNYCyE0P7sovR3Ms` | `ch02.s06.narration.s06Departure.01` | SELECTED_FLOW_OUTPUT_2 | `FPMHiH62AWeXhnVeTsoR` | `New tts node (7).mp3` | 2026-10-23 15:01:41 | 2026-10-23 15:01:42 | 417573 | `858ea19adbbae683791e3e7511a30146e3ce83d4d7178634a3f6a69ebc9b7ded` | IDENTICAL DUPLICATE retained in Downloads |
| 78 | `FZ3oMrIm5acXFBeFovsS` | `ch03.s01.narration.arrival` | SELECTED_FLOW_OUTPUT_2 | `eQ70vCXcwdM04IMVjFDU` | `New tts node (8).mp3` | 2026-10-23 15:02:04 | 2026-10-23 15:02:04 | 369090 | `25586cf0f81f08ee8c78fe03c1fff59cb8376ec2d870c8dc276e2ce63b03c161` | Copied to Batch 06 work area |
| 79 | `FH184FFkECUCVnfrqD29` | `ch03.s01.narration.house` | SELECTED_FLOW_OUTPUT_2 | `VzjI9V0AbX0x1JjGlFxA` | `New tts node (9).mp3` | 2026-10-23 15:02:24 | 2026-10-23 15:02:25 | 233253 | `a488edea66f5e1b9305551cfcd97b2f1c274a5db7bb0f82b9c0bd1c001aa4ac5` | Copied to Batch 06 work area |
| 80 | `lhuetL4Cp90uBxRfz7QC` | `ch03.s01.narration.path` | SELECTED_FLOW_OUTPUT_2 | `OD4ZsIUFOcjmF3WLnXmG` | `New tts node (10).mp3` | 2026-10-23 15:02:49 | 2026-10-23 15:02:50 | 189786 | `a05192f9db2f73a17a41767306853ec6a40bc3df5e01aecd46b75570d92ac7af` | Copied to Batch 06 work area |
| 81 | `vVNL8RS0BY5FJvu4Ljwa` | `ch03.s02.narration.meet` | SELECTED_FLOW_OUTPUT_2 | `irLKsg6D4FLecDTsHyTT` | `New tts node (11).mp3` | 2026-10-23 15:03:06 | 2026-10-23 15:03:07 | 101596 | `65de9421ea118bcecde49c74ba50d49041f4542b47ed8a1d67a3a39fb0701024` | Copied to Batch 06 work area |
| 82 | `uGnS3SjzdryTCXZ6jK4t` | `ch03.s02.narration.exterior` | SELECTED_FLOW_OUTPUT_2 | `tbCV6HKxaZipsu4bMHm0` | `New tts node (12).mp3` | 2026-10-23 15:03:25 | 2026-10-23 15:03:25 | 328130 | `59790c27b03a1c5269001fd05bf332dc78b3083e49a7f81fe13ae14719ed9f3a` | Copied to Batch 06 work area |
| 83 | `YHoUe5Ji3Q6jxyqXCYVT` | `ch03.s03.narration.windows` | SELECTED_FLOW_OUTPUT_1 | `GMVhUPnhyiF501AL2ay1` | `New tts node (13).mp3` | 2026-10-23 15:04:18 | 2026-10-23 15:04:18 | 135869 | `6ba3ece594aa39d8a6b06328cf54729b024c652bb19e9ae40bdf212b1b40df8f` | Copied to Batch 06 work area |
| 85 | `WVXs59aLdMn6LLKXTTb2` | `ch03.s03.narration.entry` | SELECTED_FLOW_OUTPUT_2 | `DBDO8gwColx2emp04utw` | `New tts node (14).mp3` | 2026-10-23 15:04:36 | 2026-10-23 15:04:37 | 247464 | `6350a527dde66d5dd11a7a23568b8ce8c3b1db54f7789eeb6ca3840fbe8f546d` | Copied to Batch 06 work area |
| 86 | `VrbGgTfg0Db2Nhm4Biqz` | `ch03.s04.narration.room` | SELECTED_FLOW_OUTPUT_2 | `gWjIhoSqJUoPahnibAdn` | `New tts node (15).mp3` | 2026-10-23 15:05:10 | 2026-10-23 15:05:11 | 330638 | `2dd23aa8b7afb5adfab9215c57a903a2414093708edfc1172a83b3993500150d` | Copied to Batch 06 work area |
| 87 | `5g9Y6fIpkUiDqEzMmYFg` | `ch03.s04.narration.rope-test` | SELECTED_FLOW_OUTPUT_2 | `fhAQab9Er8kLlYlTU1vP` | `New tts node (16).mp3` | 2026-10-23 15:05:34 | 2026-10-23 15:05:34 | 63144 | `8d75087bf061a21ce3839f2f0db349e8a6454dd02aa0a335e560b86e3781a58e` | Copied to Batch 06 work area |
| 88 | `8OFtSgTzBRxoG4r9AGyB` | `ch03.s04.narration.question` | SELECTED_FLOW_OUTPUT_2 | `fxRrbJHnuutYXBfNX2AY` | `New tts node (17).mp3` | 2026-10-23 15:05:48 | 2026-10-23 15:05:49 | 191040 | `6c8846638ad044793dcd2e1cfa721873312f2e9cfd4e59233a5a4d42a5518999` | Copied to Batch 06 work area |
| 89 | `OeZxDdv5epUROuqNpz1i` | `ch03.s05.narration.enter` | SELECTED_FLOW_OUTPUT_2 | `O1jioReIKYu58Lnnpi49` | `New tts node (18).mp3` | 2026-10-23 15:06:06 | 2026-10-23 15:06:07 | 163036 | `d6ba67e53573a32e7d5a64f93df0d6b0d6acba755b6ef1592ac14349fca25d2a` | Copied to Batch 06 work area |
| 90 | `iAKHtr2OH4TSTHedf4bd` | `ch03.s05.narration.milk` | SELECTED_FLOW_OUTPUT_1 | `1Rpdjq9fzDc1RvxqXQ2N` | `New tts node (19).mp3` | 2026-10-23 15:06:22 | 2026-10-23 15:06:23 | 94909 | `f4039920d820fd37926121121708b6ecb1fed95e45ac557626483c42befdb9b9` | Copied to Batch 06 work area |
| 91 | `imYvsXF28klEfR7WK0Nb` | `ch03.s05.narration.chair` | SELECTED_FLOW_OUTPUT_2 | `BK3G94VYweoJmWCDWeGf` | `New tts node (20).mp3` | 2026-10-23 15:06:39 | 2026-10-23 15:06:40 | 107866 | `1d3ea4e1bfe5f0e124160a91d219fd3167cc85e2dd19424bdc6a7ce66c17f9dc` | Copied to Batch 06 work area |
| 92 | `TA01heItQRLGwCYc1zxl` | `ch03.s05.narration.chair-limit` | SELECTED_FLOW_OUTPUT_1 | `LhcUPoKlpHWNYzqOiqwP` | `New tts node (21).mp3` | 2026-10-23 15:06:57 | 2026-10-23 15:06:57 | 99924 | `5fdf413d2ca7b321d6943ddba4af7e64814d31976490d89ab3627a80997489b2` | Copied to Batch 06 work area |
| 93 | `QqeGqsVIjsrIMiwtiS8v` | `ch03.s05.narration.lash` | SELECTED_FLOW_OUTPUT_2 | `NOHJsxs42MjzxpZzMDP3` | `New tts node (22).mp3` | 2026-10-23 15:07:21 | 2026-10-23 15:07:22 | 181844 | `adbca35e67400f8827cedab990e44c52495fe4ae2961baf9d95cc8940ccbaaf8` | Copied to Batch 06 work area |
| 94 | `faYeGRAa7yr1cc7w0Nen` | `ch03.s06.narration.lawn` | SELECTED_FLOW_OUTPUT_2 | `o27GH4JS4f53KelvHj1L` | `New tts node (23).mp3` | 2026-10-23 15:07:37 | 2026-10-23 15:07:38 | 169306 | `3778ee87300633ea83e50e73ff3840d9769e23730189a44e65027e653fd6f4d1` | Copied to Batch 06 work area |
| 95 | `6CJYxXiDt22Nh8pfNR4A` | `ch03.s06.narration.crown` | SELECTED_FLOW_OUTPUT_2 | `ZFPIbjTUk6Q254ShGP1z` | `New tts node (24).mp3` | 2026-10-23 15:07:57 | 2026-10-23 15:07:58 | 173067 | `bfefd602b473020f32895cd5a29410782cee59a4482eb174b0d7fabf43cc60d2` | Copied to Batch 06 work area |
| 101 | `JFm7b3FScDyZCIXsWJQ5` | `ch03.s02.helen.realizes` | SELECTED_FLOW_OUTPUT_2 | `9pfvyQL8XmpXcBNkZTmW` | `New tts node (25).mp3` | 2026-10-23 15:08:12 | 2026-10-23 15:08:13 | 138377 | `ec14326ce3d63c3c74e8444c778842b25e6d33cc4721865263981880aa53cc86` | Copied to Batch 06 work area |
| 102 | `qxyIva77s9MsPTHTwB6K` | `ch03.s02.choice-group.helen-response.listen.helen-reply` | SELECTED_FLOW_OUTPUT_2 | `ey20SXcGLB4tAdgV8k3j` | `New tts node (26).mp3` | 2026-10-23 15:08:29 | 2026-10-23 15:08:29 | 48933 | `ca69b3d3ec2f4f500977060ef674d0533d69d7de277eb5cf488f84ac729103f2` | Copied to Batch 06 work area |
## Převzaté soubory a technické QA
| Seq. | Audio Moment ID | Generation ID | MPEG Layer III | Snímků | Hz | Zdroj/kopie SHA-256 | FULL_DECODE_QA |
|---:|---|---|---|---:|---:|---|---|
| 77 | `ch02.s06.narration.s06Departure.01` | `FPMHiH62AWeXhnVeTsoR` | PASS | 958 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 78 | `ch03.s01.narration.arrival` | `eQ70vCXcwdM04IMVjFDU` | PASS | 842 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 79 | `ch03.s01.narration.house` | `VzjI9V0AbX0x1JjGlFxA` | PASS | 517 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 80 | `ch03.s01.narration.path` | `OD4ZsIUFOcjmF3WLnXmG` | PASS | 413 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 81 | `ch03.s02.narration.meet` | `irLKsg6D4FLecDTsHyTT` | PASS | 202 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 82 | `ch03.s02.narration.exterior` | `tbCV6HKxaZipsu4bMHm0` | PASS | 744 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 83 | `ch03.s03.narration.windows` | `GMVhUPnhyiF501AL2ay1` | PASS | 284 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 85 | `ch03.s03.narration.entry` | `DBDO8gwColx2emp04utw` | PASS | 551 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 86 | `ch03.s04.narration.room` | `gWjIhoSqJUoPahnibAdn` | PASS | 750 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 87 | `ch03.s04.narration.rope-test` | `fhAQab9Er8kLlYlTU1vP` | PASS | 110 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 88 | `ch03.s04.narration.question` | `fxRrbJHnuutYXBfNX2AY` | PASS | 416 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 89 | `ch03.s05.narration.enter` | `O1jioReIKYu58Lnnpi49` | PASS | 349 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 90 | `ch03.s05.narration.milk` | `1Rpdjq9fzDc1RvxqXQ2N` | PASS | 186 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 91 | `ch03.s05.narration.chair` | `BK3G94VYweoJmWCDWeGf` | PASS | 217 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 92 | `ch03.s05.narration.chair-limit` | `LhcUPoKlpHWNYzqOiqwP` | PASS | 198 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 93 | `ch03.s05.narration.lash` | `NOHJsxs42MjzxpZzMDP3` | PASS | 394 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 94 | `ch03.s06.narration.lawn` | `o27GH4JS4f53KelvHj1L` | PASS | 364 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 95 | `ch03.s06.narration.crown` | `ZFPIbjTUk6Q254ShGP1z` | PASS | 373 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 101 | `ch03.s02.helen.realizes` | `9pfvyQL8XmpXcBNkZTmW` | PASS | 290 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
| 102 | `ch03.s02.choice-group.helen-response.listen.helen-reply` | `ey20SXcGLB4tAdgV8k3j` | PASS | 76 | 44100 | SHODNÉ | UNAVAILABLE: ffmpeg not found |
Souhrn: 20/20 zdrojových a pracovních SHA-256 se shoduje; všech 20 prošlo strukturální kontrolou MPEG Layer III (44,1 kHz, bez trailing bytů). Úplné dekódování přes FFmpeg: **0/20 PASS**. U všech 20 je `PENDING_FULL_DECODE_QA_NOT_IMPORTED`.

FFmpeg/ffprobe nejsou dostupné v PATH ani v prověřeném workspace runtime; nebyla nalezena ověřená lokální dočasná kopie. Žádný dekodér nebyl instalován ani stažen. Proto jsou soubory připravené v pracovním adresáři s čekajícím plným dekódováním.

## Vstupy a nástroj

- Výběr: `C:\Users\mulle\Downloads\speckled-band-batch-06-20261022-flow-selection-author-selections.json` (originál beze změny).
- Potvrzení: `C:\Users\mulle\Downloads\speckled-band-batch-06-20261022-download-confirmations (1).json` (použito jako aktuální export; originál beze změny).
- Spuštěný nástroj: `artifacts/audio-batch-06-recovery-20261022/TAKEOVER_BATCH_06_DOWNLOADS.ps1`, s explicitním `-ConfirmationPath` pro nový export. Syntaxe byla před spuštěním ověřena. Drobně byl opraven počet kandidátů na Flow tak, aby identické kopie se stejným Generation ID a SHA-256 byly zaznamenány jako jedna varianta; záznam dekódování `UNAVAILABLE` nyní zůstává `PENDING_FULL_DECODE_QA_NOT_IMPORTED`.
- Manifest: `artifacts/audio-batch-06-recovery-20261022/BATCH_06_SELECTED_FILES_MANIFEST.json`. Obsahuje 20 převzatých výstupů a samostatný záznam duplicitní kopie.

## Ochrana a další krok

Žádný MP3 soubor v Downloads nebyl smazán, přepsán, přesunut ani přejmenován. Oba JSON exporty zůstaly beze změny. Změny se omezily na Batch 06 recovery skript, pracovní manifest, 20 pracovních MP3 kopií a tento report. Kanonický archiv, zálohy ani ostatní WIP nebyly upraveny; kanonický stav zůstává 131 MP3 / pokrytí 88/123. Nebyla spuštěna generace, nebyly čerpány kredity, nic nebylo importováno, nebyl vytvořen commit ani push.

Další technický krok je plné dekódování 20 pracovních kopií přes ověřený FFmpeg. Import do kanonického archivu vyžaduje pozdější výslovné schválení autorky.
