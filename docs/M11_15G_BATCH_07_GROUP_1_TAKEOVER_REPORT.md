# M11.15G – Batch 07, skupina 1: převzetí stažených nahrávek a QA

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Výsledek:** 7 MP3 nalezeno, identita Generation ID a Flow doložena u 7/7, pracovní kopie 7/7; MPEG Layer III a úplné dekódování 7/7 PASS. Vazba konkrétního souboru na vybranou kartu zůstává u 7/7 nevyřešena.

## Výběr a stav Flow

Předaný export `C:\Users\mulle\Downloads\speckled-band-batch-07-group-1-selection.json` obsahuje přesně sedm unikátních momentů 103–109. Všech sedm má `download_confirmation.confirmed=true`, volbu karty podle tabulky níže a `import_authorized=false`. Původní export nebyl změněn.

Read-only kontroly všech sedmi Flow potvrdily všech 14 generací jako `completed`, bez selhání. U každého Generation ID se shoduje přesný text, `eleven_v3`, audio modalita a Megan / Voice ID `45Ax8wdajmGTaLOJAJwK`. Identifikátory nebyly přiřazovány ke kartám podle pořadí generací ani stažení.

Registry `HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders` uvádí Downloads jako `C:\Users\mulle\Downloads`; přesměrování není nastaveno. Nové načtení našlo přesně sedm MP3 s datem vytvoření 24. 10. 2026 (13:28–13:33 +02:00). Další dvě WAV ve složce nejsou MP3 a nebyly součástí tohoto převzetí.

## Párování a převzetí

Každé MP3 má NTFS `Zone.Identifier` s cestou `content_generation/<Session ID>/<Generation ID>/content.mp3`. Session ID a Generation ID se přesně shodují s jedním výsledkem M11.15F v příslušném Flow; každému momentu odpovídá právě jeden nově stažený soubor. Tím je **zdrojová identita Generation ID / Session ID / Flow technicky ověřena** bez použití pořadí souborů. Podepsané query části URL nejsou ukládány.

| Seq. | Audio Moment ID | Vybraná karta dle JSON | Downloads soubor / B | Generation ID / Session ID | Flow ID | SHA-256 (zdroj = kopie) | Karta ↔ konkrétní soubor |
|---:|---|---:|---|---|---|---|---|
| 103 | `ch03.s02.choice-group.helen-response.stay-near.helen-reply` | 2 | `New tts node (28).mp3` / 70 667 | `f2x2RdstGm8TITgQZj7P` / `BoAClZQ1x0wNtl9Gu360` | `x5rAQcjMbzaUIQGVpYUD` | `981839C7D219A94C711570C0223AD109BAA4668447DF709F5988B655F9EB5737` | **UNRESOLVED** |
| 104 | `ch03.s02.helen.repairs` | 2 | `New tts node (29).mp3` / 91 147 | `Jf3cWtWER98IpsjyxvuA` / `9WnkRfn2YZ1rYrTyAAXn` | `oph6zzVuyJVM7YW7ghw6` | `DB6A34FD5E250DE72B23CAD8C7DC3D5119B7B7217456DF2D3616F81123A86410` | **UNRESOLVED** |
| 105 | `ch03.s03.helen.map` | 1 | `New tts node (30).mp3` / 56 457 | `OogKduYyUYVDJW7KA0PI` / `5U5eCWrBg4n18AldCeYG` | `rI3gaj0Jn3Mx9cJwMGuB` | `B5E02F983195073EDD51091E28EEF29934B4257C55FFCA65409DD6FB8A2EA48E` | **UNRESOLVED** |
| 106 | `ch03.s03.helen.corridor` | 2 | `New tts node (31).mp3` / 81 116 | `sBce22mkUItTuZT0OPuO` / `ZnYmQ7XfFUGIxQL7Lh31` | `0TRQmG6a7repJQrppEBk` | `7528A3F2104704DE231384DB1FECB144161946B8B395D2A5E53A34430759E0D8` | **UNRESOLVED** |
| 107 | `ch03.s04.helen.rope-belief` | 2 | `New tts node (32).mp3` / 142 556 | `DBou9XY2iOKalNHhs6bF` / `0YJKSbmAmejcusiQxjbT` | `XHmBf0q6cvL0cHe0sTHL` | `1F4F1BCA6634D68624B7BCC2C78EC288CE7EBE497D020D6D90494C3D457A2074` | **UNRESOLVED** |
| 108 | `ch03.s04.helen.ventilator-date` | 1 | `New tts node (33).mp3` / 99 924 | `w851aRr7EMZHwEjWG9y7` / `0pqs5BJTXAVZzyN4ovow` | `VmhvrihRSyHU6rHrsZLc` | `DDA96595F2042BD51DF5FE8B1D36280C960BB2A4113EDCDA7437D1BC8FE96DF3` | **UNRESOLVED** |
| 109 | `ch03.s05.helen.safe-report` | 2 | `New tts node (34).mp3` / 50 187 | `xbTHAgVQHH52l0nIM4F7` / `ewfDoa3xvohvxVSPlWy2` | `i1FVAsaB57L62pcJSgtG` | `86D0084AD71112DA19FA961E57A43C73C639646340BD3583E0968BCD1EB91A4E` | **UNRESOLVED** |

Stažené originály v Downloads zůstaly nedotčené. Každá pracovní kopie je v `artifacts/audio-batch-07-group-1-20261024/candidates/` s názvem obsahujícím sekvenci a ověřené Generation ID a příponou `CARD_UNRESOLVED.mp3`. SHA-256 zdroje a kopie se shoduje u 7/7.

Výběrový JSON eviduje kartu a potvrzuje stažení, ale nemá názvy souborů. Metadata prokazují, že konkrétní soubor je výstupem jednoho ze dvou Generation ID v daném Flow; Flow evidence Generation ID nepřiřazuje ke konkrétní kartě. Autorčino sdělení potvrzuje stažení vybraných nahrávek na úrovni skupiny, ale nespojuje názvem každý konkrétní MP3 s kartou 1/2. Proto je vazba soubor–vybraná karta konzervativně **UNRESOLVED (0/7 VERIFIED)**. Připravil jsem `artifacts/audio-batch-07-group-1-20261024/AUTHOR_FILE_CARD_CONFIRMATION.json`, který žádá potvrdit každý přesný název souboru proti vybrané kartě. Do potvrzení zůstávají kopie kandidáty, nikoli importní podklady.

## Technické QA

- Prozatímní FFmpeg 9.0.2 essentials build byl získán z Gyan.dev, na jehož Windows buildy odkazuje [oficiální stránka FFmpeg](https://ffmpeg.org/download.html). SHA-256 archivu byl `60f467265b1e312373dbcd92200c2618a74850f98d3d078e94296bb3fa2047ba`; odpovídá staženému [publikovanému checksumu](https://www.gyan.dev/ffmpeg/builds/packages/ffmpeg-9.0.2-essentials_build.zip.sha256) i předchozímu ověřenému postupu M11.14L. Nespouštěly se neověřené binárky.
- Po QA byla odstraněna pouze ověřená dočasná složka `C:\Users\mulle\AppData\Local\Temp\m11_15g_ffmpeg_20261024`; FFmpeg nebyl instalován.
- `ffprobe` u každé kopie vrátil `format_name=mp3`, `codec_name=mp3`, `codec_long_name=MP3 (MPEG audio layer 3)`, 44 100 Hz, mono. **MPEG Layer III: PASS 7/7.**
- Úplné dekódování každé kopie: `ffmpeg -hide_banner -v error -xerror -nostdin -i <file> -f null -`; návratový kód **0 u 7/7**, bez diagnostiky. **FULL_DECODE_QA: PASS 7/7.**
- Kontrola duplicit SHA-256 v převzaté sedmičlenné skupině: **7 jedinečných hashů, žádná duplicita**.
- Zdrojová a pracovní kopie se shodují velikostí i SHA-256 u **7/7**. Technické `QA_PASS` není důkazem výběru karty.

## Souhrn a ochrana projektu

| Kontrola | Výsledek |
|---|---:|
| Nové MP3 nalezené v Downloads, vytvořené 24. 10. | 7 |
| Generation ID / Session / Flow odpovídá M11.15F | 7/7 |
| Bezpečné pracovní kopie se shodným hashem | 7/7 |
| MPEG Layer III | 7/7 PASS |
| Úplné dekódování | 7/7 PASS |
| Unikátní SHA-256 v této skupině | 7/7 |
| Konkrétní vazba vybraného souboru na kartu nezávisle ověřena | 0/7; 7 čeká na autorské potvrzení |

Přesné údaje jsou v `artifacts/audio-batch-07-group-1-20261024/BATCH_07_GROUP_1_TAKEOVER_MANIFEST.json`; výběrový JSON z Downloads zůstává zachován.

Kanonický archiv zůstává podle posledního ověřeného M11.14M **151 MP3 / 108 z 123 momentů**. Pilot sekvence 115 nebyl změněn. Neproběhl import, placená generace, retry, commit ani push. Zálohy a existující WIP zůstaly nedotčené.

**STOP:** technické převzetí je hotové. Všechny soubory jsou oddělené kandidáty. K uzavření vazby výběru zbývá autorčino potvrzení v připraveném JSON; import ani další výroba nejsou součástí M11.15G.
