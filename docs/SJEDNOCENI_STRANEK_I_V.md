# The Speckled Band · Stránky příběhu v kapitolách I–V

[Srovnání pěti kapitol v místním náhledu](http://127.0.0.1:53936/artifacts/book-pages-final/index.html) · [Otevřít knížku](http://127.0.0.1:53936/)

## Společná sazba

Základem je dvojstrana z prvních dvou kapitol. Vlevo zůstává ilustrace s názvem scény a krátkým podtitulem, vpravo jsou text, dialogy, přehrávání a úkoly. Číslo scény a čas nebo místo mají vlastní řádek pod ilustrací, aby nezakrývaly obličeje. Od šířky 930 px směrem dolů následují popisek a text za obrázkem. V kapitole II se na úzké obrazovce shodný název scény zobrazuje jen jednou.

Kapitoly III–V používají přes `src/view/story-page.js` stejné prvky z `index.html`. Nové krátké anglické podtituly slouží jen ke čtení. Původní ilustrace, nahrávky a příběhové dialogy zůstaly zachované. Prohlídka místností, noční hodiny i závěrečná dedukce si zachovávají vlastní ovládání.

## Snímky obrazovky

| Kapitola | Scéna | Počítač | Telefon |
| --- | --- | --- | --- |
| I | The Words She Cannot Forget | [1366 px](../artifacts/book-pages-final/ch1-1366.jpg) | [390 px](../artifacts/book-pages-final/ch1-390.jpg) |
| II | The Price of Marriage | [1366 px](../artifacts/book-pages-final/ch2-1366.jpg) | [390 px](../artifacts/book-pages-final/ch2-390.jpg) |
| III | Roylott’s Room | [1366 px](../artifacts/book-pages-final/ch3-1366.jpg) | [390 px](../artifacts/book-pages-final/ch3-390.jpg) |
| IV | A light in the trees | [1366 px](../artifacts/book-pages-final/ch4-1366.jpg) | [390 px](../artifacts/book-pages-final/ch4-390.jpg) |
| V | Before we go in | [1366 px](../artifacts/book-pages-final/ch5-1366.jpg) | [390 px](../artifacts/book-pages-final/ch5-390.jpg) |

## Lokální ověření

Testována byla pracovní kopie větve `feat/detective-reading-audit-a` včetně rozpracovaných změn nad `d7b137c`. Snímky a protokoly jsou lokální soubory v adresáři `artifacts`.

- [Celá sada testů](../artifacts/book-pages-tests.log) prošla s výsledkem 216 z 216 bez přeskočených testů. Nová kontrola v `tests/case-journal.test.mjs` porovnává rozměry, typografii, titulky, dialogy a ovládání zvuku mezi kapitolami.
- Chrome a Edge zobrazily všech pět kapitol bez vodorovného přetečení při šířkách 320, 390, 667, 820, 931, 1366 a 1920 px. Pro srovnávací snímky byly připraveny ukázkové pozice.
- Tři samostatné průchody v Chrome od obálky po poslední stránku při šířkách [390](../artifacts/book-pages-game-390.json), [931](../artifacts/book-pages-game-931.json) a [1366 px](../artifacts/book-pages-game-1366.json) pokryly vždy 31 obrazovek a 68 kontrol rozložení. Spis obsahoval 18 záznamů a po novém otevření se obnovila poslední stránka. Protokoly obsahují děj včetně rozuzlení.
- Ve 30 obrazovkách s hlasovým doprovodem test spustil a pozastavil první dostupnou nahrávku. Poslech na fyzickém zařízení, čtečka obrazovky, skutečný telefon a školní tabule nebyly součástí tohoto ověření.

Změny jsou místní. K publikaci nedošlo.
