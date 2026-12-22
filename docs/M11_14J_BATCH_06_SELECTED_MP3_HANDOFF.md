# M11.14J — Batch 06: bezpečné převzetí vybraných MP3

**Stav:** připravený lokální handoff; bez stažených nových souborů a bez importu  
**Větev:** `feat/m06-visual-integration`  
**Původní autorčin export:** `C:\Users\mulle\Downloads\speckled-band-batch-06-20261022-flow-selection-author-selections.json`

## Co je připraveno

- `artifacts/audio-batch-06-recovery-20261022/BATCH_06_SELECTED_DOWNLOADS.html` — checklist 20 již vybraných momentů. U každého zobrazuje přesný text, Flow, označenou kartu 1/2, stav a potvrzení stažení. Výběr je načten z původního JSON; stránka neukládá Generation ID podle pozice karty.
- `artifacts/audio-batch-06-recovery-20261022/TAKEOVER_BATCH_06_DOWNLOADS.ps1` — lokální, síť nepoužívající nástroj. Čte MP3 a jejich Windows `Zone.Identifier` v Downloads, porovnává Generation ID s kandidáty daného Flow, kontroluje zaznamenané session ID, validuje MPEG Layer III, počítá SHA-256 a spouští úplné dekódování přes `ffmpeg`, je-li dostupný. Zdrojové soubory pouze kopíruje do pracovního adresáře; nikdy je nepřejmenovává, nepřesouvá ani nemaže.
- `artifacts/audio-batch-06-recovery-20261022/BATCH_06_SELECTED_FILES_MANIFEST.json` — nový pracovní manifest s 20 záznamy čekajícími na stažení. Zahrnuje i záznam dříve známého, avšak nevybraného quarantined MP3, aby jej převzetí nepovažovalo za nový vybraný soubor.

## Postup pro autorku

1. Otevřít HTML checklist v prohlížeči.
2. U každé položky otevřít uvedený Flow a použít oficiální Download pouze na kartě označené **Stáhnout kartu 1** nebo **Stáhnout kartu 2**.
3. V checklistu potvrdit stažení této konkrétní vybrané karty. Není třeba znovu poslouchat ani měnit rozhodnutí.
4. Po stažení všech souborů kliknout na **Exportovat potvrzení ke skriptu**. Uložit export do `Downloads` s navrženým názvem `speckled-band-batch-06-20261022-download-confirmations.json`.
5. Ponechat MP3 v `Downloads`, bez přejmenování a bez přesouvání. Potvrzovací JSON může být uložen do stejné složky.
6. Spustit z PowerShellu:

   ```powershell
   & "C:\Users\mulle\source\The-Speckled-Band\artifacts\audio-batch-06-recovery-20261022\TAKEOVER_BATCH_06_DOWNLOADS.ps1"
   ```

Skript kopíruje jednoznačně přiřazené soubory do `artifacts/audio-batch-06-recovery-20261022/selected-mp3/`. Nejednoznačné, duplicitní či technicky neplatné soubory jsou zaznamenány jako karanténní stav a kopírovány do `quarantine-unmapped/`; soubor v Downloads se nikdy nemění. Zkontroluje se také soulad Generation ID a session ID s výrobním záznamem konkrétního Flow. Více neznámých MP3 z téhož Flow nepovažuje automaticky za vybranou kartu.

Pokud browser při stažení odstraní `Zone.Identifier`, skript soubor nepřiřadí jen podle jména, pořadí, času nebo textu. Zůstane třeba znovu stáhnout se zachovanými metadaty, případně předat soubor a doložený záznam ke kontrole. Potvrzení v HTML je autorské potvrzení, že byla použita označená karta; samo o sobě není kryptografickým důkazem.

## Počáteční stav a hranice

- Autorčin export: 20/20 momentů, 20 unikátních Flow ID, 3 karty 1, 17 karet 2, žádný nevybraný moment. Originál se nemění.
- Vybraných Generation ID při zahájení: 0/20 doložených. V Downloads jsou dva dříve stažené soubory s Gen ID `akyEcZdHly2Azf3v3VQM`; jejich SHA-256 je shodný (`536A7745…FB033D5`) a odpovídají již známému nevybranému výstupu. Nejsou považovány za nově vybranou kartu. Žádný nový MP3 nebyl stažen ani převzat při přípravě tohoto handoffu.
- Pracovní manifest: `import_authorized: false`, `archive_imported: false`. `READY_FOR_REVIEW_NOT_IMPORTED` není schválení kanonického importu.
- Stávající Recovery manifest, staré karanténní MP3, kanonický archiv, zálohy a ostatní WIP se tímto handoffem nemění.
- Pokud `ffmpeg` není dostupný, manifest to zaznamená jako `UNAVAILABLE`; MPEG strukturální kontrola a hash se provedou samostatně. Selhání dekódování znamená karanténu.
- Po spuštění skriptu lze manifest načíst zpět tlačítkem **Načíst stav ověření z manifestu** v checklistu.
- Nástroj nepoužívá ElevenLabs, síť, Generate ani Regenerate a nemůže čerpat kredity.

Po lokálním převzetí je nutné zkontrolovat výsledný manifest a každý z 20 stavů. Tento krok nepovoluje import. Kanonický archiv zůstává 131 MP3 / 88 z 123 momentů až do nového výslovného schválení autorky.
