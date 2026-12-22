# The Speckled Band | Opravy M14.8B–D a interní návrh M14.9–M15.0

20. 12. 2026 · pracovní kopie `C:\Users\mulle\source\The-Speckled-Band` na `feat/m06-visual-integration` · lokální základ `d7b137c` s rozpracovanými změnami

Kapitola III zůstává v běžné navigaci nedostupná. Pracovní verzi lze zkontrolovat přes [spouštěč kapitoly III](../open-chapter-three-production-author-qa.cmd). Používá izolovaný profil a připravenou pozici po dokončení II. Po skončení zavřít testovací okna a použít [ukončení lokálního serveru](../stop-full-game-author-playtest.cmd). Poznámky před zavřením exportovat.

## M14.8B | Ochrana postupu

- [Záloha před úpravami](../backups/M14.8B-before-20261220/snapshot.zip) obsahuje 380 souborů včetně pracovních zdrojů, testů, dokumentace, náhledů, médií a auditních dat pro test audia. Každý soubor byl porovnán s originálem a znovu přečten ze ZIPu podle [seznamu SHA-256](../backups/M14.8B-before-20261220/sha256.json). SHA-256 ZIPu je `9EEA03AA11233DE240E60229C6F955AF1CCC3FDE7892721DB13E27B1072547D5`. Historie Gitu, starší archivy, pracovní varianty v artifacts mimo audio-runtime, prohlížečové profily a node_modules zůstávají mimo zálohu.
- Pro obnovu rozbalit do nové složky, porovnat s kontrolními součty a použít závislosti z package-lock.json. Při obnově na stejné verzi Node a s dostupným Chrome lze zopakovat celou sadu. Nevracet soubory přes živou pracovní kopii bez porovnání.
- Uložená pozice v3 zachová ověřený stav III během opakování II. Podmínka dokončení II pro vstup do III a zápis z III zůstala zachována. Dříve smazané pozice se tím neobnoví.
- Při selhání zápisu v I nebo III lze pokračovat v aktuální kartě a zkusit uložení znovu. Do potvrzeného uložení může zavření nebo obnovení karty ztratit poslední změny. Restart III při nedostupném úložišti nepřepíše právě hranou scénu.

## M14.8C | Opravy příběhu a přehrávání

- Výpadek či neplatný formát audio manifestu neblokuje text. Přehrávač při změně repliky sjednotí nápis a přístupné jméno obou tlačítek. III páruje bloky podle ID a textu. II ponechává jednoznačnou shodu textu, protože původní číslování replik a nahrávek se liší.
- V II/S03 se karta objeví až po zobrazení události. Opravena i obnova staré pozice s předčasnou kartou. Ve spisu II se zobrazují čitelné názvy scén.
- Integrovaná III při vstupu i obnovení vychází ze stejného seznamu textových bloků. Nové stopy vznikají až po zobrazení zdrojových bloků při herní akci. Restart vrátí šest bloků S01, S02 zobrazí zvolenou repliku a Heleninu odpověď, S03 nezopakuje chodbu, S05 zpřístupní poslední předmět bez reloadu. Závěrečnou otázku S06 lze změnit před pokračováním. Dokončený stav přežije obnovení. Otevřený spis se aktualizuje nebo zavře.
- Nezměnily se schválené příběhové texty, MP3, manifest, ilustrace, souřadnice ani datový dokument M10.4.2.

## M14.8D | Ověření

- [Sedm nových testů](../tests/m14-8d-regressions.test.cjs) zahrnuje zámek při opakování II, chyby zápisu, nedostupný manifest, časování stopy, přepnutí audia, průchody a ovládání. Obě větve S02 společně pokrývají 70 jedinečných ID III, jedna cesta má 68. Kontrola ovladačů nehodnotí kvalitu nahrávky.
- Úplná sada v oddělené lokální kopii prošla **161/161**, bez přeskočení nebo selhání. Node 24.11.1, Chrome přes Playwright, `node --test --test-concurrency=3 --test-reporter=spec`, 132,6 s. Oddělená kopie chrání původní snímky. [Výpis testů](../backups/M15.0-internal-20261220/tests.log).
- Kontrola rozměrů průzkumu v prohlížeči od 320 do 1920 CSS px, simulace dotyku a klávesnice, vizuální kontrola běžného a zvětšeného zobrazení. `git diff --check` prošel pro sledované změny.

## M14.9 a M15.0 | Návrhy k vyzkoušení v interní III

Sjednocená hlavička, ukazatel postupu, dialogy, učitelské poznámky a vysvětlení již zmíněných slov. Na šířkách od 931 CSS px tlačítko *Enlarge investigation view* rozšíří prozkoumávaný obraz. Návrat zachová průzkum. Na úzkých displejích zůstává jeden sloupec. *Compare your notes* nabízí dobrovolné otázky k ústnímu srovnání pozorování, svědectví a ověřování. Pořadí odpovědí se mezi úlohami liší a po návratu zůstává stabilní. Při opakované chybě se zobrazuje jen poslední vysvětlení.

## M15.1 | Co má autorka ověřit

1. Projít I a II, ověřit spis těsně před volbou a po volbě v II/S03. Pro samostatný [poslech 35 replik II](../previews/m14.8-ch03-production/poslech-II.html) otevřít soubor přímo v prohlížeči. Součet délek je přibližně 3 minuty a 25 sekund. Chrome načetl metadata všech 35 místních souborů. Ověřen zkušební export JSON. Výsledky vyžadují autorské posouzení i v kontextu hry, formulář sám nemění stav schválení.
2. V odděleném testovacím profilu projít III, po restartu vyzkoušet druhou odpověď Helen. Ověřit zobrazení, ořez, tlačítka v obraze i v seznamu, porovnání poznámek, učitelský režim a závěrečnou otázku. Exportovat vyplněný kontrolní seznam.
3. Zbývá lidský poslech, běžné nastavení zoomu, fyzické dotykové zařízení, čtečka obrazovky a autorské rozhodnutí o rozhraní a aktivaci. Kapitola IV, souvislé přehrávání celé scény a další rozšíření poslechu jsou budoucí práce. Bez commitu, push, nasazení nebo placené generace.
