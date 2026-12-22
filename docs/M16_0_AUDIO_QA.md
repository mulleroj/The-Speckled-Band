# M16.0 | Zvuk kapitol I–III

## Technická kontrola

[Výsledky po jednotlivých souborech](M16_0_AUDIO_QA.json) vznikly spuštěním `node tools/audit-m16-audio.mjs` z kořene projektu. Skript vypisuje JSON na standardní výstup. Vyžaduje místní Chrome a Playwright.

- Všech 126 MP3 v assets/audio/case01 prošlo porovnáním SHA-256 na disku i po načtení přes HTTP. Každý soubor má vlastní otisk. Součet délek dekódovaných záznamů je 13 min 22,797 s.
- U 123 replik se porovnal identifikátor, cesta a text manifestu s M12.3 a otisk s runtimeSha256. U tří odpovědí Helen z I je zdrojem tabulka [M07.4](M07_4_HELEN_AUDIO_ASSETS_QA.md).
- Chrome dekódoval všech 126 záznamů přes OfflineAudioContext na 44,1 kHz. Každý měl nenulovou energii. Žádný dekódovaný vzorek nedosáhl absolutní hodnoty 1. Toto měření samo nevyloučí zkreslení při nahrávání.
- RMS přes celý soubor včetně pauz se pohybuje od −29 do −15,8 dBFS. Špičky jsou mezi −10,3 a −0,4 dBFS. RMS není měření vnímané hlasitosti LUFS. Před případným vyrovnáním hlasitosti porovnat s okolními větami v kontextu.
- Stavy výběru v M12.3 se nezměnily. Jde o 35 VERIFIED_FINAL, 53 AUTHOR_CONFIRMED a 35 AUTHOR_REVIEW_SELECTION_ONLY. Tři odpovědi v I mají vlastní schválení M07.4.

## Poslech

Při poslechu 35 čekajících replik z [listu II](../previews/m14.8-ch03-production/poslech-II.html) proti anglickému textu jsem nezachytil zřejmé vynechání ani záměnu. Čísla níže jsou pořadí od jedné v tomto listu. Navíc jsem poslechl pět krátkých replik Helen ze závěrečné scény III. Zbytek sady prošel technickou kontrolou. Reprodukce ve třídě a schválení autorkou zůstávají otevřené.

[Srovnávací poslech](../previews/poslech-srovnani.html) přehrává původní místní MP3 po skupinách bez úprav hlasitosti. Nezapisuje hodnocení.

| Výběr | Co posoudit |
| --- | --- |
| II 15 → 16 → 17 | Při přechodu z „As Helen gathered her veil…“ na „Helen covered her face…“ se u Watsona mění barva a přízvuk. Srovnat s otevřením další scény. Priorita pro autorský poslech. |
| II 5 a 10 | U desítky se mění rytmus vyprávění. |
| II 34 a 35 | Poslední Holmesova věta působí tišeji. Má RMS −25,6 dBFS. |
| III S06 Helen | „Yes, it is.“ je nejtišší podle RMS (−29 dBFS). Při poslechu srozumitelná. Ověřit na běžných reproduktorech. |

Neprováděla se výměna hlasu, úprava audia ani nové generování. Konečné rozhodnutí o 35 replikách II patří autorce. Stávající poslechový list lze dál použít k exportu výsledků.

## Ověření

`node --test --test-reporter=spec tests/audio-runtime.test.cjs tests/m16-0-preview.test.mjs`

Šest cílených testů prošlo. Dva pokrývají manifesty a HTTP odpovědi, jeden metadata deseti ukázek, přechod na další repliku a zastavení, tři [samostatný návrh IV](chapters/ch04/SCENE_MAP.md). Celá regresní sada nebyla v tomto kroku spuštěna.
