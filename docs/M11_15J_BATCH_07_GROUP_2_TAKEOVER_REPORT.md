# M11.15J – Batch 07, skupina 2: převzetí a technické QA

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Výsledek:** 7/7 stažených MP3 má technicky doloženou identitu Generation ID / Session ID / Flow a bylo bezeztrátově zkopírováno. Úplné dekódování zůstává neprovedené, protože není dostupný ověřený FFmpeg build. Vazba staženého souboru na vybranou kartu zůstává nevyřešena u 7/7.

## Předání a výběr

Windows Shell Downloads bylo znovu rozřešeno na `C:\Users\mulle\Downloads`. Nový inventář našel sedm MP3, jejichž NTFS `Zone.Identifier` URL obsahuje Generation ID ze skupiny 2. Pro každé ID současně souhlasí Session ID, Flow, sekvence, Audio Moment ID a výrobní záznam v M11.15I. Výběrový soubor obsahuje přesně sedm unikátních momentů, správné volby karet, `download_confirmation.confirmed=true`, ale `download_confirmation.filename=null` a `generation_id=null`. Soubor nebyl změněn; SHA-256: `35635666CDBA15990649F3D05F2A031DBCE381CCA17D6296D9F0AFAE30C02B6F`.

| Seq. | Moment ID | Text | Karta | Downloads soubor | Generation ID | Session ID | Flow ID | Zdroj SHA-256 |
|---:|---|---|---:|---|---|---|---|---|
| 110 | `ch03.s05.helen.safe-memory` | `Only once, years ago. It was full of papers.` | 2 | `New tts node (35).mp3` (74 429 B) | `ix5oLsOhoV06UcqvnudA` | `TPj6AeqnHQe6AZ0LQpLB` | `JRB79B7nUef0Z9xTGRJU` | `0C9679966688793FDFE65C0F6E3B3A2C7C8FD2B7EE9C45266A161DE7416367E2` |
| 111 | `ch03.s05.helen.cat-in-safe` | `No. What a strange idea!` | 2 | `New tts node (36).mp3` (50 187 B) | `koSvTioNpyvlXPDxFN5u` | `e9U5PifcyZPIoOjNJBep` | `bR5aDG3uKxWAh3jF6HEC` | `020CC88A96F6BAC70E1FB51CF6164432F70793FC98220475F0A260D6BB8CB240` |
| 112 | `ch03.s05.helen.animals` | `No, we don't keep a cat. But Dr Roylott has a cheetah and a baboon.` | 2 | `New tts node (37).mp3` (101 596 B) | `FlGHgLYD8sE9MoR2SwFy` | `aVE4DtwwpVIO7mBh8yRA` | `ls5FH40forMmAW08KeLg` | `0C282AC3389C6E3B6E82040A2F9D3443654C0E34FDEA7D14AF9836A971E9D408` |
| 113 | `ch03.s06.helen.agrees` | `I will do so.` | 1 | `New tts node (38).mp3` (34 723 B) | `ifDtET4IfDqtECxKTwCn` | `L6UscjvS1obsuxJcqQnh` | `RltLhrxeBJu1Yf4NMBsY` | `C21EA04F889555A7478B4AD0C0558D6266B1AED94FF70CEC5377552CF93A7CDE` |
| 114 | `ch03.s06.helen.crown` | `Yes, it is.` | 1 | `New tts node (39).mp3` (35 977 B) | `Ss8wINEIsCPc7N6RLr6I` | `dBSH1OmFgaI2oQppVTLe` | `YifF9TjuBcwCCTRpGlAU` | `7B2B644EDBB38EAE98D496A9FEB7089B6310235D7666CB4C51542E56F60339BE` |
| 116 | `ch03.s06.helen.move` | `Yes. I can manage there for one night.` | 1 | `New tts node (40).mp3` (57 711 B) | `cPhcU4R0j4iOkSmjcb6Z` | `sWz45JjDlAGnHOF5urcy` | `mBKJnfP4RS7oJweJFeff` | `2ADCF1BEBBD32AE2D1F147ED8CD98849CC6A2268CD6AE30466F2CD0F3D381464` |
| 117 | `ch03.s06.helen.ask-cause` | `You have already made up your mind, Mr Holmes. Please tell me what caused Julia's death.` | 1 | `New tts node (41).mp3` (105 358 B) | `OxSsCdLd582JyFig0DkS` | `WxG6fDx6FPkpsxLBufno` | `ioeFSAMNm2Rvjefxhpz3` | `73F531B30C16A57FA1C31BE213393F2D8BD5C59F96ECD9557D51182E81E01DFA` |

Výrobní manifest M11.15I potvrzuje u všech sedmi Generation ID stav `completed` a odpovídající text, `eleven_v3`, Megan / Voice ID `45Ax8wdajmGTaLOJAJwK`. Generation ID nebyla přiřazována podle pořadí variant, karet ani souborů. Časy a názvy slouží jen jako doplňková metadata, ne jako důkaz identity.

## Převzetí a QA

- Bylo vytvořeno 7 kandidátních kopií v `artifacts/audio-batch-07-group-2-20261024/candidates/`; názvy nesou Generation ID a `CARD_UNRESOLVED`. Všech 7 hashů kopií se shoduje se zdrojem; 7 unikátních SHA-256, bez duplicit v této skupině.
- Originály v Downloads zůstaly beze změny.
- **MPEG Layer III:** neověřeno. `ffmpeg`/`ffprobe` nejsou v PATH ani v dostupné dříve ověřené dočasné složce.
- **FULL_DECODE_QA:** blokováno, žádný výsledek ani návratový kód nebyl získán. Pokus o stažení přes ověřený M11.14L/M11.15G postup selhal, protože sandbox hlásil, že `www.gyan.dev` není známý hostitel. Opakovaný operation-scoped eskalační pokus vytvořil pouze 0-bajtový ZIP, bez publikovaného checksumu; archiv nebyl rozbalen ani spuštěn. Nebyl použit žádný neověřený binární program.
- Text/hlas/model jsou doloženy výrobními metadaty M11.15I, nikoliv dekódováním obsahu MP3.
- **TECHNICAL_QA:** INCOMPLETE (hash a integrita kopie PASS; MPEG/full decode neověřeno).
- **SELECTED_CARD_IDENTITY:** UNRESOLVED 7/7. Výběrový JSON dokumentuje kartu, ale neidentifikuje název staženého souboru; metadata poskytují Generation ID, avšak Flow/API záznamy je nepřiřazují ke kartě 1/2. Výslovné potvrzení konkrétních MP3 nebylo doloženo. Připraven je `AUTHOR_FILE_CARD_CONFIRMATION.json`; jeho vyplnění samo o sobě nepovoluje import.

## Souhrn

| Kontrola | Výsledek |
|---|---:|
| Aktuální MP3 jednoznačně přiřazená k výrobnímu Generation ID | 7/7 |
| Pracovní kopie se shodným SHA-256 | 7/7 |
| Unikátní soubory v této skupině | 7/7 |
| MPEG Layer III PASS | 0; neověřeno |
| FULL_DECODE_QA PASS | 0; blokováno |
| Vazba konkrétního MP3 na vybranou kartu | 0/7; UNRESOLVED |
| Import / další výroba / kredity / commit / push | žádné |

Kanonický archiv zůstává **151 MP3 / 108 z 123 momentů**. Pilot sekvence 115 i sedm kopií skupiny 1 nebyly změněny. Skupina 2 není plně technicky ověřena a Batch 07 není připraven k importu. Další kroky vyžadují obnovení ověřeného FFmpeg buildu a konkrétní potvrzení soubor–karta; žádná nová generace není potřebná ani povolená tímto reportem.
