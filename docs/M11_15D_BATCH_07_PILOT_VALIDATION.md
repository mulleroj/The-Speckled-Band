# M11.15D – Batch 07: Ověření pilotu, poslech a bezpečné stažení

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Checkout:** `C:\Users\mulle\source\The-Speckled-Band`  
**Aktuální výsledek (dodatek M11.15D-R2):** PILOTNÍ SOUBOR TECHNICKY OVĚŘEN A AUTORKOU POTVRZEN JAKO KARTA 1; NEIMPORTOVÁN. Skupiny 1 a 2 zatím nemají výrobní autorizaci.

## 1. Ověření dokončení

Read-only kontrola `creative_get_flow_run_status` pro Flow `RAQNEW74B61snNEYNOHT` a obě session potvrdila `all_completed=true`, `has_failures=false`. Obě generace jsou `completed`, model `eleven_v3`, text `Certainly.`, modalita audio, hlas Megan / `45Ax8wdajmGTaLOJAJwK`.

| Generation ID | Session ID | Stav | Délka | Konektorem vrácená konečná cena |
|---|---|---|---:|---:|
| `lwLuOPu9r8xwHRHoH0Ri` | `pol8qlJhN22ixfvLhxj8` | `completed` | 1,20 s | 9,998999999999999 kreditů / $0.1818 |
| `E6VU37CmUyGqvOxpAS6x` | `187dVS57pdRByJdhEm58` | `completed` | 0,96 s | 9,998999999999999 kreditů / $0.1818 |

Celkem konektor vrací **19,997999999999998 kreditů** (19,9980 při zobrazení na čtyři desetinná místa) a **$0.3636**. Tyto hodnoty pocházejí z dokončených záznamů `price`, nikoli pouze z dřívějšího odhadu. Generation ID jsou zde vedena odděleně; jejich pořadí nepřiřazuje kartu 1/2.

## 2. Poslech a autorský výběr

Dokončené audio výstupy jsou dostupné v [oficiálním pilotním Flow](https://elevenlabs.io/app/flows/RAQNEW74B61snNEYNOHT). Odpověď konektoru obsahovala audio media a historii pro obě dokončené generace. Živý poslech v prohlížeči nebyl proveden.

Připraven je samostatný výběrový nástroj `artifacts/audio-batch-07-pilot-20261024/BATCH_07_PILOT_SELECTION.html` a počáteční záznam `artifacts/audio-batch-07-pilot-20261024/PILOT_SELECTION.json`. Nástroj otevře Flow, zaznamená autorčinu volbu **karty 1 nebo 2** a stáhne JSON. Výchozí stav je `UNSELECTED`; při výběru zůstane `generation_id: null` a `generation_id_mapping: UNKNOWN_BY_DESIGN`. Výběr nepovoluje import (`import_authorized: false`).

**Autorčin výběr:** karta 1 (`selected_card_index: 1`), potvrzený přiloženým souborem `speckled-band-batch-07-pilot-selection.json`. Záznam uvádí správný Audio Moment ID a Flow ID, zdroj `AUTHOR_LISTENING_IN_OFFICIAL_FLOW` a stav `SELECTED`. Generation ID zůstává `null` a mapování `UNKNOWN_BY_DESIGN`; kartu proto nespojuji s žádnou z generací podle pořadí. Výběr neautorizuje import (`import_authorized: false`). Kopie tohoto výběrového záznamu je uložena jako `artifacts/audio-batch-07-pilot-20261024/PILOT_SELECTION.json`.

## 3. Stažení a technické QA

Provider v read-only výsledku vrátil krátkodobé podepsané MP3 URL vázané na jednotlivá Generation ID. Byly provedeny jednorázové pokusy o jejich přímé stažení do odděleného stagingu podle těchto URL; oba skončily `HttpRequestException` bez HTTP statusu. Opakování nebylo provedeno. Neúplné pracovní soubory byly odstraněny; ve stagingu nezůstal žádný MP3 ani `.partial` soubor. Podepsané URL se do reportu neukládají.

Proto přímé převzetí z těchto URL nebylo ověřeno. Použije se ruční postup Batch 06: autorka poslechne obě karty ve Flow, zvolí kartu, stáhne ji oficiálním tlačítkem Download a předá stažený soubor Codexu. Karta se zaznamená jako autorčin výběr podle její pozice ve Flow; Generation ID se k ní nepřiřadí bez samostatného důkazu.

Při první kontrole `Downloads` se nacházel kandidátní `New tts node (27).mp3` (33 469 B; 2026-10-24 00:31:09 místního času). Jeho název sám identitu nedokládá. M11.15D-R1 znovu ověřil hash a metadata původu a provedl úplné dekódování; výsledek níže.

## 4. Archiv a připravenost další skupiny

Poslední kanonický stav v M11.14M je **151 MP3 / 108 z 123 Audio Moment ID**. Tento pilot nebyl do archivu importován; žádná kanonická MP3 ani předchozí záloha nebyla v tomto milníku změněna. Import, commit a push neproběhly.

**Připravenost na další výrobní skupinu: NE.** Kandidátní MP3 prošel technickým QA a jeho download metadata odkazují na Generation ID `E6VU37CmUyGqvOxpAS6x`, které read-only záznam potvrzuje v tomto Flow. Není však doloženo, že Generation ID E6 odpovídá kartě 1 vybrané autorkou. Je nutné výslovné potvrzení autorky vztahující právě tento soubor k vybrané kartě, případně přímý důkaz mapování karty na Generation ID. M11.15D neautorizuje další generaci ani další skupinu Batch 07.

## STOP

Provedena byla pouze read-only kontrola Flow, dva neúspěšné jednorázové pokusy o stažení již hotových souborů a příprava lokálního výběrového nástroje. Žádná nová generace, retry, import, commit ani push nebyly provedeny.

## Dodatek M11.15D-R1 — převzetí a QA kandidáta

- Ověřený výběrový JSON potvrzuje `selected_card_index: 1`, ale neobsahuje jméno souboru ani Generation ID.
- Soubor `C:\Users\mulle\Downloads\New tts node (27).mp3` má 33 469 B; vytvořen 2026-10-24 00:31:08 +02:00, změněn 00:31:09 +02:00. NTFS `Zone.Identifier` obsahuje `HostUrl` s cestou objektu `storage.googleapis.com/.../content_generation/187dVS57pdRByJdhEm58/E6VU37CmUyGqvOxpAS6x/content.mp3`; `ReferrerUrl` chybí. Read-only stav Flow potvrzuje Generation ID `E6VU37CmUyGqvOxpAS6x`, Session ID `187dVS57pdRByJdhEm58`, Flow ID `RAQNEW74B61snNEYNOHT`, text `Certainly.`, model `eleven_v3` a Megan / Voice ID `45Ax8wdajmGTaLOJAJwK`. Tím je zdrojová Generation ID doložena metadaty stažení a záznamem Flow. Metadata ani výstup uzlu však nepřiřazují toto ID ke kartě 1; vazba vybraného souboru na kartu zůstává **UNRESOLVED**. Nebylo získáno výslovné potvrzení autorky, že právě tento soubor stáhla z vybrané karty.
- SHA-256 zdrojového souboru odpovídá předchozímu reportu: `7D80B3699B5C498633A13C56036B8695F315EE889A8B2D96D935E7E775B081B8`. ID3 v2.4; tag encoder `Lavf63.1.102`. FFprobe: MP3, 44 100 Hz, mono, 0,960 s, 33 469 B, 278 908 bit/s.
- FFmpeg 9.0.2 essentials build byl stažen z [Windows buildů Gyan.dev](https://www.gyan.dev/ffmpeg/builds/), na které odkazuje [oficiální stránka FFmpeg](https://ffmpeg.org/download.html). SHA-256 archivu `60f467265b1e312373dbcd92200c2618a74850f98d3d078e94296bb3fa2047ba` se shodoval s [publikovaným checksumem](https://www.gyan.dev/ffmpeg/builds/packages/ffmpeg-9.0.2-essentials_build.zip.sha256). FFmpeg byl použit dočasně bez instalace a po QA odstraněn.
- Úplné dekódování zdroje i pracovní kopie pomocí `ffmpeg -hide_banner -v error -xerror -nostdin -i <file> -f null -`: návratový kód `0` pro oba běhy, bez diagnostiky/chyb. **TECHNICAL_QA: PASS.** SHA-256 pracovní kopie se shoduje se zdrojem.
- Původní soubor v Downloads zůstal zachován. Technicky ověřená kopie, stále s nevyřešenou identitou karty, je oddělena v `artifacts/audio-batch-07-pilot-20261024/candidates/SEQ115_ch03.s06.helen.window-visible_GEN_E6VU37CmUyGqvOxpAS6x_CARD1_UNRESOLVED.mp3`. **SELECTED_CARD_IDENTITY: UNRESOLVED.** Podrobnosti jsou v `artifacts/audio-batch-07-pilot-20261024/PILOT_CANDIDATE_MANIFEST.json`.
- Kanonický archiv zůstává 151 MP3 / 108 z 123 Audio Moment ID. Import neautorizován ani proveden; žádné nové audio, kredity, commit ani push.

## Dodatek M11.15D-R2 — autorčino potvrzení konkrétního souboru

Autorka v zadání M11.15E výslovně potvrdila: **„Soubor `New tts node (27).mp3` jsem osobně stáhla přímo z vybrané karty 1 ve Flow `RAQNEW74B61snNEYNOHT`.“** Jde o konkrétní soubor, vybranou kartu 1 i konkrétní Flow. Proto je `SELECTED_CARD_IDENTITY = AUTHOR_CONFIRMED`; potvrzení není nezávislým kryptografickým mapováním karty na Generation ID.

Původní export `PILOT_SELECTION.json` zůstává nezměněn a stále obsahuje `selected_card_index: 1`, `generation_id: null`, `generation_id_mapping: UNKNOWN_BY_DESIGN` a `import_authorized: false`. Samostatný záznam potvrzení je `artifacts/audio-batch-07-pilot-20261024/PILOT_AUTHOR_CARD1_ATTESTATION.json`. Autorčino potvrzení vztahuje pracovní kopii se shodným SHA-256 ke kartě 1. Metadata stažení a read-only Flow evidence ukazují Generation ID `E6VU37CmUyGqvOxpAS6x`; Generation ID → pozice karty nadále není kryptograficky prokázáno.

Finální pracovní kopie: `artifacts/audio-batch-07-pilot-20261024/candidates/SEQ115_ch03.s06.helen.window-visible_GEN_E6VU37CmUyGqvOxpAS6x_CARD1_AUTHOR_CONFIRMED.mp3`. `TECHNICAL_QA = PASS` (plný FFmpeg decode exit 0 bez chyb; kopie/source hash se shodují). Pilot je dokončen na úrovni výroby, výběru, převzetí a technického QA. **Import zůstává neautorizován.** Archiv zůstává 151 MP3 / 108 z 123; žádná další generace, import, commit ani push neproběhly.
