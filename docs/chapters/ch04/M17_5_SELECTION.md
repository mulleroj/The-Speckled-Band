# M17.5 | Kapitola IV s vybraným dabingem

Autorka poslala kód `IV BB ABBB BBABBA BABB BBA BBBB BBBB` pro 27 replik z [M17.4](M17_4_PRODUCTION.md). Výběr obsahuje pět A a 22 B. V první scéně zůstávají i tři [dříve schválené nahrávky](M17_2_SELECTION.md). Tabulka uvádí pořadí podle mluvených bloků ve hře.

| Scéna | Nové volby | Včetně úvodu | Počet |
| --- | --- | --- | ---: |
| 1 | BB | ABABB | 5 |
| 2 | ABBB | ABBB | 4 |
| 3 | BBABBA | BBABBA | 6 |
| 4 | BABB | BABB | 4 |
| 5 | BBA | BBA | 3 |
| 6 | BBBB | BBBB | 4 |
| 7 | BBBB | BBBB | 4 |

Všech 30 souborů má dohromady 189,2 sekundy. Při přenosu do `assets/audio/case01/ch04/story` se zvuk nijak neupravoval. [Záznam výběru](../../../artifacts/audio-runtime/M17_5_CH04_SELECTION.json) obsahuje texty, hlasy, varianty, ID generování, cesty a otisky původních i herních MP3. U zkoušek zůstaly obě varianty. Žádné nové volání ElevenLabs ani publikace.

## Poslech

Na místním serveru otevři `/?chapter=ch04&devProduction=ch04&rehearsal=1&listen=confirmed`. Tento režim začíná od první scény bez změny uložené pozice. Hra i tento náhled načítají výběr ze společného herního manifestu. Na [stránce s porovnáním](../../../previews/dabing-IV.html) tlačítko **Schválená kapitola** přehraje stejných 30 souborů souvisle. Tlačítka **Scéna** a **Celý náhled** zohledňují dočasné volby v prohlížeči a doporučení pro nevyplněná místa.

## Kontrola

- [Zvukový audit](M17_5_AUDIO_QA.json) v Chrome ověřil přes HTTP všech 156 různých MP3 včetně tří nahrávek kapitoly I mimo společný manifest. Všechny se dekódovaly bez tichých souborů a bez vzorků na digitálním maximu.
- V dočasném profilu Chrome bylo spuštěno všech 30 tlačítek v sedmi scénách. SHA-256 odpovědí odpovídaly vybraným zdrojům, místní úložiště zůstalo beze změny.
- [Aktuální seznam zbývajících replik](../ch05/ELEVENLABS_REMAINING_M17_5.jsonl) obsahuje pouze 23 replik kapitoly V s 1 981 znaky vstupu. Výroba V nebyla spuštěna.
- Při souvislém poslechu v Chrome proběhlo všech 30 nahrávek ve správném pořadí při osminásobné rychlosti i s lokální volbou X. Opravené přiřazení scény podle ID pokrývá regresní test.
- Prošlo 15 cílených testů v `audio-runtime.test.cjs`, `m16-1-night-watch.test.mjs` a `m17-final.test.mjs`.
