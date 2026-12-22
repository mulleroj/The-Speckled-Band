# M12.3 – Runtime audio manifest a integrace

**Projekt:** The Speckled Band  
**Datum:** 2026-10-24  
**Rozsah:** vybraná audio z archivu M11, runtime manifest a aktivní scény kapitoly II. Žádné nové generování.

## Výsledek

- Připraveno **123 runtime MP3** (53 pro Chapter II, 70 pro Chapter III), každá ve vlastní unikátní cestě z M11.4 fronty.
- **123/123** záznamů registru M12.2 má konkrétní výběr; všechny zdrojové soubory existují a jejich SHA-256 odpovídá důkaznímu kandidátovi.
- Po bezpečném kopírování se SHA-256 všech **123/123 runtime souborů** shoduje se zdrojem. Žádný existující cíl nebyl přepsán; cíle byly před kopírováním prázdné.
- Ve veřejném runtime manifestu je **123 unikátních ID → cest** bez lokálních cest počítače autorky. Interní audit zachovává status, zdrojovou cestu/hash, batch, variantu, Generation/Flow/Session ID, zdroj textu a vazbu na herní data.
- **Skutečně připojeno v aktivní hře: 53/123 událostí Chapter II.** Zbývajících 70 patří Chapter III, která zůstává `planned`, nemá registrované herní scény ani runtime view. Jejich MP3 a přesné vazby na autorská data jsou připravené, ale nejsou hráčům zpřístupněné.

| Výběrový status | Počet |
|---|---:|
| `VERIFIED_FINAL` | 35 |
| `AUTHOR_CONFIRMED` | 53 |
| `AUTHOR_REVIEW_SELECTION_ONLY` | 35 |

Status 35 nových R1 voleb zůstává `AUTHOR_REVIEW_SELECTION_ONLY`; nebyl povýšen. Žádný nevybraný kandidát ani fallback se nepoužívá.

## Kontrola výchozího stavu a provenience

- M12.1 i M12.2, M12.2 JSON registr, M11.4 fronta a aktuální `SHERLOCK_AUDIO_MASTER_MANIFEST.csv` byly načteny. Queue má **123 unikátních ID**; archivní CSV má 140 řádků obsahu (zahrnuje historické/pilotní a duplicitní záznamy, proto není počet řádků počtem runtime položek).
- V registru M12.2: **123 unikátních ID**, statusy 35 / 53 / 35 / 0 / 0 a 123 `recommendedFinalMp3` cest.
- Pro každý moment sedí přesný `approvedText` registru s `source_text` fronty. Všechny zdroje jsou pod `artifacts/audio-sprint-20261020/`; SHA-256 souhlasí s konkrétním kandidátem v registru. Součet zvolených MP3 je **14 509 121 B**.
- Cílové cesty jsou přesně unikátní `proposed_mp3_path` z fronty, pod `assets/audio/case01/ch02/story/` a `ch03/story/`. Všechny byly před kopírováním neexistující.
- Historické tři MP3 Chapter I zůstaly nedotčené. Runtime nyní obsahuje 123 nových souborů plus tyto původní tři.

## Vazby na události a hráčské přehrávání

**Chapter II:** všech 53 položek se přesně páruje se schváleným textovým blokem v `src/content/ch02.js` (jednoznačný výskyt textu). `src/view/ch02-view.js` pro tyto bloky přidává přístupné tlačítko Play/Pause. Text zůstává viditelný a postup hry na zvuku nezávisí.

Přehrávání vznikne pouze po kliknutí. Sdílený přehrávač zastaví předchozí repliku při spuštění jiné, při překreslení/scénovém přechodu i při opuštění stránky; po skončení nebo chybě uvolní audio zdroj. Chyba načtení či odmítnuté `play()` zobrazí stavovou zprávu a zachová text.

**Chapter III:** 70/70 queue záznamů odkazuje na přesný obsah v `src/content/ch03.js`: 66 stabilních story block ID a čtyři přesné větve odpovědi v `dialogueChoiceGroups` (Watsonova replika a odpověď Helen pro dvě volby). Audit je označuje `SOURCE_EVENT_IDENTIFIED_CHAPTER_PLANNED`; žádný z nich není předstírán jako skutečně napojená událost. Hratelný Chapter III vyžaduje budoucí autorizovanou práci na scénách/view/routeru.

**Nejednoznačné nebo nezmapované zdrojové vazby: 0.** **Blokované herní události: 70** kvůli stavu kapitoly III, ne kvůli chybějícímu výběru nebo textové shodě.

## Manifesty a velikost

- Veřejný manifest: `assets/audio/case01/audio-runtime-manifest.json`, `speckled-band-runtime-audio-manifest` v1. Obsahuje ID, kapitolu/scénu, mluvčího, text a root-relative `audioPath`; neobsahuje interní archivační cesty ani auditní status.
- Interní audit: `artifacts/audio-runtime/M12_3_AUDIO_PROVENANCE_AUDIT.json`. Zachovává důkazní statusy a původ každé kopie včetně obou SHA-256 a mapování na zdrojový textový blok.
- Runtime MP3 přidávají **14 509 121 B (~13,84 MiB)**; veřejný JSON manifest je **43 932 B**. Celkový přírůstek nasazení je tedy nejméně **14 553 053 B** bez dalších HTTP/build metadat.
- `package.json` nemá produkční build script (nabízí `test` a `start`), takže produkční build nebylo možné spustit ani ověřit výslednou velikost balíčku. Velikost výše je přesný přírůstek souborů, nikoli odhad komprese CDN.

## Testy a ověření

- `node --test --test-concurrency=1`: **84 passed, 0 failed**. Sériové spuštění je použito kvůli stabilitě existujících Playwright browser testů při práci s více souběžnými Chromium procesy.
- `node --test tests/audio-runtime.test.cjs tests/ch02.test.cjs`: audio manifest, 123 HTTP zdrojů a browser testy Chapter II prošly před doplněním finálního testu dostupnosti; finální kompletní běh zahrnuje celý projekt i tento test.
- `node --test --test-name-pattern="remains readable when browser audio" tests/ch02.test.cjs`: **1 passed**.
- Nové kontroly potvrzují 123/123 unikátních ID a cest, správné rozdělení statusů, 123/123 zdrojových a runtime SHA-256, 123/123 HTTP `200` s `audio/mpeg` a neprázdným tělem přes projektový statický server.
- Browser testy potvrzují žádné autoplay, spuštění pouze kliknutím, zastavení předchozí repliky před novou a zastavení/uvolnění při překreslení scény. Odmítnuté přehrávání nechává příběhový text dostupný.
- `git diff --check`: bez whitespace chyb; Git pouze upozornil na standardizaci LF → CRLF při příští práci v pěti upravených textových souborech.
- `package.json` nabízí pouze `test` a `start`; produkční build příkaz není nakonfigurován. Produkční hosting/preview, HTTP Range na hostingu a komprimovaný build nebyly dostupné, takže nejsou ověřeny.
## Změněné soubory

- `assets/audio/case01/audio-runtime-manifest.json` — veřejný runtime manifest.
- `assets/audio/case01/ch02/story/` — 53 zvolených MP3.
- `assets/audio/case01/ch03/story/` — 70 zvolených MP3.
- `artifacts/audio-runtime/M12_3_AUDIO_PROVENANCE_AUDIT.json` — interní provenience a mapování událostí.
- `src/audio/audio-player.js` — sdílené klikací ovládání a lifecycle přehrávače.
- `src/view/ch02-view.js` — zvuková tlačítka na 53 existujících blocků Chapter II.
- `tools/serve.mjs` — správný JSON MIME type pro ES module manifest.
- `index.html` — styl zvukového ovládání.
- `tests/audio-runtime.test.cjs`, `tests/ch01.test.cjs`, `tests/ch02.test.cjs` — manifest/HTTP/browser kontroly a JSON MIME v test fixture.
- `docs/M12_3_RUNTIME_AUDIO_INTEGRATION_REPORT.md` — tento report.

## Blokátory před publikací

1. **Chapter III není hratelná.** Všech 70 zvuků má doloženou vazbu na autorská data, ale aplikace má kapitolu `planned`, bez registrovaných scén a view. Je nutné buď odložit její přehrávání až po samostatné implementaci a QA Chapter III, nebo pro ni nepublikovat runtime soubory. Současná sada záměrně nemění chapter status ani router.
2. **Produkční build a hosting nejsou nakonfigurované/ověřené.** Před nasazením ověřit skutečný build, distribuci přibližně 13,84 MiB nového audia, MIME/cache/Range a limity hostingu.
Nebyla spuštěna generace ElevenLabs ani čerpány kredity. Kanonický archiv a zálohy nebyly měněny. Nebyl změněn scénář, scény kapitoly III, save/game-state logika, commit ani push. Původní pracovní WIP zůstalo zachováno.


