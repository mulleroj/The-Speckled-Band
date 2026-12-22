# M11.15K – Batch 07, skupina 2: potvrzení autorky a finální QA

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Výsledek:** 7/7 souborů skupiny 2 je `AUTHOR_CONFIRMED` a prošlo MPEG Layer III i úplným dekódováním. Celých 15 momentů Batch 07 je unikátních, dohledaných v kanonické frontě, s ověřenými pracovními kopiemi, stavem QA PASS a potvrzeným výběrem autorky. **Batch 07 je technicky připraven pro budoucí samostatně autorizovaný import; import nyní není autorizován ani proveden.**

## Autorčino potvrzení

V pokynu M11.15K-R1 autorka výslovně potvrdila: **„Všech sedm MP3 Batch 07, skupiny 2, jsem osobně stáhla přímo z karet vybraných v původním výběrovém JSON.“** Potvrzení se vztahuje k sedmi souborům, které M11.15J jednoznačně spojil s konkrétními momenty, Flow a Generation ID. Původní výběrový JSON z `C:\Users\mulle\Downloads\speckled-band-batch-07-group-2-selection.json` nebyl změněn; jeho SHA-256 zůstává `35635666CDBA15990649F3D05F2A031DBCE381CCA17D6296D9F0AFAE30C02B6F`.

U všech sedmi záznamů je nyní `SELECTED_CARD_IDENTITY = AUTHOR_CONFIRMED`. Jde o autorčino potvrzení konkrétních MP3 a zvolených karet; **nejde o nezávislý kryptografický důkaz mapování Generation ID na pozici karty**. Generační identita souboru je nezávisle technicky doložena NTFS `Zone.Identifier` URL odpovídající Session ID a Generation ID z výrobního manifestu M11.15I.

| Queue | Audio Moment ID | Flow ID | Generation ID | Session ID | Karta | MP3 ve stažených souborech | SHA-256 | MPEG III | FULL_DECODE_QA |
|---:|---|---|---|---|---:|---|---|---|---|
| 110 | `ch03.s05.helen.safe-memory` | `JRB79B7nUef0Z9xTGRJU` | `ix5oLsOhoV06UcqvnudA` | `TPj6AeqnHQe6AZ0LQpLB` | 2 | `New tts node (35).mp3` | `0C9679966688793FDFE65C0F6E3B3A2C7C8FD2B7EE9C45266A161DE7416367E2` | PASS | PASS |
| 111 | `ch03.s05.helen.cat-in-safe` | `bR5aDG3uKxWAh3jF6HEC` | `koSvTioNpyvlXPDxFN5u` | `e9U5PifcyZPIoOjNJBep` | 2 | `New tts node (36).mp3` | `020CC88A96F6BAC70E1FB51CF6164432F70793FC98220475F0A260D6BB8CB240` | PASS | PASS |
| 112 | `ch03.s05.helen.animals` | `ls5FH40forMmAW08KeLg` | `FlGHgLYD8sE9MoR2SwFy` | `aVE4DtwwpVIO7mBh8yRA` | 2 | `New tts node (37).mp3` | `0C282AC3389C6E3B6E82040A2F9D3443654C0E34FDEA7D14AF9836A971E9D408` | PASS | PASS |
| 113 | `ch03.s06.helen.agrees` | `RltLhrxeBJu1Yf4NMBsY` | `ifDtET4IfDqtECxKTwCn` | `L6UscjvS1obsuxJcqQnh` | 1 | `New tts node (38).mp3` | `C21EA04F889555A7478B4AD0C0558D6266B1AED94FF70CEC5377552CF93A7CDE` | PASS | PASS |
| 114 | `ch03.s06.helen.crown` | `YifF9TjuBcwCCTRpGlAU` | `Ss8wINEIsCPc7N6RLr6I` | `dBSH1OmFgaI2oQppVTLe` | 1 | `New tts node (39).mp3` | `7B2B644EDBB38EAE98D496A9FEB7089B6310235D7666CB4C51542E56F60339BE` | PASS | PASS |
| 116 | `ch03.s06.helen.move` | `mBKJnfP4RS7oJweJFeff` | `cPhcU4R0j4iOkSmjcb6Z` | `sWz45JjDlAGnHOF5urcy` | 1 | `New tts node (40).mp3` | `2ADCF1BEBBD32AE2D1F147ED8CD98849CC6A2268CD6AE30466F2CD0F3D381464` | PASS | PASS |
| 117 | `ch03.s06.helen.ask-cause` | `ioeFSAMNm2Rvjefxhpz3` | `OxSsCdLd582JyFig0DkS` | `WxG6fDx6FPkpsxLBufno` | 1 | `New tts node (41).mp3` | `73F531B30C16A57FA1C31BE213393F2D8BD5C59F96ECD9557D51182E81E01DFA` | PASS | PASS |

U všech kopií souhlasí konečný SHA-256 s manifestem i zdrojovým MP3 (7/7). Každá má jedinečný hash (bez duplicit uvnitř skupiny ani mezi všemi 15 kandidáty). Metadata potvrzují `MP3 (MPEG audio layer 3)`, 44 100 Hz, mono. `ffprobe` vrátil kód 0 u 7/7. Úplné dekódování přes `ffmpeg -hide_banner -v error -xerror -nostdin -i <soubor> -f null -` skončilo kódem 0 bez diagnostiky u 7/7. Zdrojové soubory v Downloads ani pracovní audio kopie nebyly upraveny.

## FFmpeg: původ a ověření

V PATH ani v prověřených známých lokálních adresářích nebyla důvěryhodná instalace dostupná. Byl použit dočasně FFmpeg **9.0.2 Essentials**, získaný z Gyan.dev, které oficiální stránka FFmpeg uvádí jako zdroj Windows buildů. ZIP měl 114 768 076 B a jeho SHA-256 `60F467265B1E312373DBCD92200C2618A74850F98D3D078E94296BB3FA2047BA` odpovídá publikovanému checksumu již načtenému a ověřenému v postupech M11.14L/M11.15G. Aktuální přímé načtení checksumového endpointu selhalo na DNS (`www.gyan.dev` nebyl rozpoznán); nepoužil jsem jiné zrcadlo ani neověřený binární soubor. Hash archivu byl ověřen před rozbalením a spuštěním. `ffmpeg -version` a `ffprobe -version` potvrdily build `9.0.2-essentials_build-www.gyan.dev`. Instalace ani změna PATH neproběhla.

## Souhrnná kontrola všech 15 momentů

| Část | Momentů | Identita / výběr | Technické QA | Import |
|---|---:|---|---|---|
| Pilot, seq. 115 | 1 | `AUTHOR_CONFIRMED`, karta 1 | PASS | Neproveden |
| Skupina 1, seq. 103–109 | 7 | 7/7 `AUTHOR_CONFIRMED` | PASS 7/7 podle M11.15G | Neproveden |
| Skupina 2, seq. 110–114, 116–117 | 7 | 7/7 `AUTHOR_CONFIRMED` | PASS 7/7 tímto M11.15K | Neproveden |
| **Celkem** | **15** | **15/15** | **15/15 PASS** | **Neautorizován** |

Read-only porovnání všech 15 Audio Moment ID s `M11_4_TTS_PRODUCTION_QUEUE.jsonl` našlo právě 15 shod, všech 15 ID je unikátních. SHA-256 pracovních souborů se znovu ověřil u všech 15; všechny soubory existují a jejich hash odpovídá příslušnému manifestu. Unikátní je i všech 15 hashů.

Kanonický archiv zůstává **151 MP3 / 108 ze 123 momentů**. Žádný audio soubor nebyl importován. M11.15K neautorizuje import, novou generaci, čerpání kreditů, commit ani push; žádná z těchto operací neproběhla.

## Záznamy

- Skupina 2 manifest: `artifacts/audio-batch-07-group-2-20261024/BATCH_07_GROUP_2_TAKEOVER_MANIFEST.json`.
- Samostatné autorčino potvrzení: `artifacts/audio-batch-07-group-2-20261024/GROUP_2_AUTHOR_CARD_ATTESTATION.json`.
- Potvrzovací pracovní JSON odkazuje na samostatné potvrzení: `artifacts/audio-batch-07-group-2-20261024/AUTHOR_FILE_CARD_CONFIRMATION.json`.
- Původní výběrový JSON z Downloads zůstal beze změny.

**STOP:** M11.15K dokončeno. Batch 07 je QA připraven pro pozdější samostatně autorizovaný import. Import samotný stále vyžaduje samostatné výslovné schválení.
