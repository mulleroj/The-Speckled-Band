# M19 · Pět kapitol jednoho případu

Úpravy po [auditu M18.4](M18_4_AUDIT_I_V.md) jsou v místní pracovní verzi. [Běžné spuštění](http://127.0.0.1:53888/) obnoví poslední hranou kapitolu. [Poslech kapitoly I](http://127.0.0.1:53888/previews/dabing-I.html) umožňuje vybrat A, B nebo X a zkopírovat kód. Adresy vyžadují běžící místní server na uvedeném portu.

## Rozhodnutí

- I. Helen v rozhovoru vysvětlí, co ji přimělo přijít právě dnes. Před Juliinými slovy popíše písknutí a kovový zvuk z noci, kdy Julia zemřela. Ve spisu je nová informace součástí výpovědi o posledních slovech. Záznam o tom, co Julia slýchávala dříve, zůstal samostatný. Původní tři odpovědi včetně MP3 se nezměnily. Tlačítko vede k otázce „What did Julia say?“. Na konci I pokračuje rozhovor s Helenou na Baker Street.
- I a II. Číslo ve spisu patří aktuální kapitole. Na úzké obrazovce jsou titulky pod ilustrací a ve II se neopakuje název a číslo scény. Na počítači zůstává původní rozvržení.
- III až V. Nabídka Chapters používá uložené dokončení předchozí kapitoly. I a II zůstávají dostupné přímo. Pro běžný průchod stačí základní adresa. Poslední otevřenou kapitolu sleduje samostatná záložka `baker-street.case01.last-chapter.v1`. Při prvním otevření starší pozice se zohlední dostupné záznamy III až V i podmínky jejich odemknutí. Zkušební poslech IV a V nemění záložku. Původní uložené pozice ani identifikátory stop se nepřepisují při migraci na jiný formát.
- IV. Ve druhé scéně si Watson vybavuje denní návštěvu pokoje. [Nová ilustrace](../assets/visual/variants/scenes/night-watch/02-v01.png) z vestavěného ImageGen používá [zadání a předlohu](M19_ILLUSTRATION_IV.json). Původní výhled z hostince zůstal v první scéně.
- V. Po návratu na vysvětlení a obnovení stránky se zachovají odpovědi z volitelného cvičení. Restart V je nadále vymaže. Poslední tři ilustrace a závěrečný dabing zůstávají za odevzdáním zápisu a otevřením dveří.

## Dabing I k autorskému výběru

Eleven v3, 23 textů ve dvou variantách. Joshua namluvil 14 bloků, James 4 a Megan 5. Celkem 46 dokončených nahrávek bez placeného opakování. Součet cen uvedených u generování byl 1 915,8084 kreditu při schváleném limitu 1 916. Jde o součet cen z konektoru. Nezávislé vyúčtování účtu jsem nekontroloval.

Repliky 9 a 10 se vzájemně vylučují podle Watsonovy reakce. V poslechu jsou obě. Kód výběru má šest skupin včetně obálky, po 2, 3, 5, 3, 4 a 6 písmenech. Výchozí A je pracovní sada bez autorského schválení. Na místním serveru se po načtení kapitoly uplatní vlastní volby ve stejném prohlížeči. Prázdné místo znamená A, X skryje ovladač a zachová text. Poslech ani volba nevyžadují další generování. Trvalý autorský výběr zatím chybí.

- [Záznam vstupů, cen a původu MP3](../artifacts/m19-ch01-voices/manifest.json)
- [Pracovní sada pro hru](../assets/audio/case01/ch01/audio-runtime-manifest.json)
- [Kontrola dekódování](../artifacts/m19-ch01-voices/decode.json) a [porovnání souborů při poslechu](../artifacts/m19-ch01-voices/review-qa.json)

## Ověření

- [Kompletní sada](../artifacts/m19-tests-full.log) prošla 191/191. Po odstranění dvojího číslování nabídky a doplnění poznámky pro učitele prošlo znovu [47 cílených testů](../artifacts/m19-interface.log). Nové testy jsou v [m19-linked.test.mjs](../tests/m19-linked.test.mjs).
- Chrome přes Playwright, čisté úložiště, běžná adresa, postup od obálky po konec bez vývojářských parametrů. [1366 px](../artifacts/m19-1366.json) i [390 px](../artifacts/m19-390.json) dospěly k závěru s 18 stopami z I–III. Ověřen návrat k vysvětlení, obnovení cvičení, přechod menu V → III → V a obnova ze základní adresy. V měřených stavech bez vodorovného přesahu.
- Na šířce 320 px se ze staré testovací pozice M18.4 otevřela poslední stránka. Po výběru každé kapitoly obnovila hlavní adresa její scénu. Ověřeno oddělení obou poslechových náhledů a [finální nabídka](../artifacts/m19-chapters-320-final.jpg).
- Všech 46 odlišných souborů se dekódovalo a obsahovalo signál. Na šířce 320 px se přes všechna tlačítka A/B načetly očekávané soubory. Kontrolní součty odpovídaly i u 23 pracovních souborů hry. Proběhla technická kontrola. Umělecký výběr, poslech všech replik v celé délce, test na fyzickém telefonu a se čtečkou obrazovky zůstávají otevřené. Bez publikace.
