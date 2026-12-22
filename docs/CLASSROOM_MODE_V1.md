# Classroom Mode v1 · Podklady k autorské přejímce

[Místní náhled knihy](http://127.0.0.1:53940/) · [Ukázka se zdůvodněnou chybnou hypotézou](../artifacts/classroom/wrong-final.pdf) · [Nedokončený pokus](../artifacts/classroom/incomplete.pdf)

Pracovní větev `feature/classroom-mode` vychází z `12f7bc3095699b86aabe4cbd5b223b08e38c929a`. Změny jsou místní, bez nového commitu, push, merge a nasazení. Obsah médií a příběhu se neměnil. Náhled používá existující statický server. Odkazy do `artifacts/classroom` jsou místní ověřovací podklady, které Git podle stávajících pravidel ignoruje.

## Výchozí stav a rozhodnutí

Před úpravami prošlo [216 ze 216 testů](../artifacts/classroom/baseline.log). Pro ověření původní chyby byl v novém profilu Chrome vložen zkušební postup až k páté kapitole, bez školního pokusu. Zápis a následující změny proběhly přes ovládání skutečné stránky.

| Pozorování před změnou | Volby v úložišti | Text uložené zprávy |
| --- | --- | --- |
| První odevzdání | 000 | First |
| Po vysvětlení, Review my account → Edit my account → Submit my account | 100 | Second |
| Obnovení, šipka zpět do IV a vpřed do V | 100 | Second |
| Odevzdání ze starší karty a obnovení první | 200 | Second |

[Záznam reprodukce](../artifacts/classroom/before.log). Z kódu je patrné, že poslední volby V a odevzdaná zpráva v deníku používaly dva různé zápisy. Nelze z nich určit původní odpověď před odhalením. Reading Mode dál dovoluje změny a takový zápis označuje jako poslední známou verzi.

## Školní postup

1. V Reading Mode otevřete **Classroom Mode**. Zadejte kód žáka nebo ponechte pole prázdné. V části Teacher setup zvolte úkoly I–IV. Závěrečná zpráva V je povinná v každém školním pokusu. Volba je součástí konkrétního pokusu.
2. **Start a new school attempt** založí samostatný pokus. V horním řádku otevřete přehled požadavků. Zpřístupněné úkoly lze upravit i přímo z V, bez opisování odpovědí. Označení Skipped neplní povinnost. Přepis je rovnocenný poslechu.
3. Ve V slouží tři volby jako pracovní hypotéza. Zpráva vyžaduje vlastní názor nebo zdůvodněnou nejistotu, dvě různé indicie se zdroji, vybraný vztah k alespoň jedné z nich, jeho vysvětlení a otevřenou otázku. Automat kontroluje přítomnost, dostupnost a strukturu odpovědí. Obsah hodnotí učitel.
4. **Save my original account and open the door** znovu zkontroluje povinnosti, uloží jeden samostatný záznam a ověří jej zpětným načtením. Až potom se načte rozuzlení. Při chybě nechte kartu otevřenou, použijte **Export draft**, obnovte přístup k úložišti nebo uvolněte místo bez mazání dat webu a pokus opakujte. Pokud druhá karta již originál uložila, obnovte stránku.
5. V přehledu otevřete **My original deduction**, **Holmes’s explanation** a **My reflection**. Reflexe se ukládá samostatně. **Preview my PDF → Print / Save as PDF** připraví zprávu na A4. Vypněte záhlaví a zápatí prohlížeče, soubor uložte a nahrajte ručně do Teams. Učitel může přidělit po bodu za zdroj, souvislost, alternativu či protidůkaz a meze poznání. Správný tip sám nepřináší bod.
6. **New attempt** nabídne export před založením nového pokusu. Původní pokus zůstane v seznamu podle kódu a ID. Pro obnovení použijte stejný počítač, profil, adresu a port. V Reading Mode zvolte Classroom Mode a uložený pokus.

## Změny v projektu

- `src/engine/classroom.js` spravuje oddělené klíče, nastavení, kontrolu konfliktů a uzavření originálu pomocí Web Locks. Hra i deníky dál využívají dosavadní formáty včetně save-v3. `src/engine/case-journal.js` zachovává doplněné pořadí při návratu k přeskočenému úkolu.
- `src/content/classroom-case.js` definuje úkoly povídky, jejich pravidla a obsah zprávy. `source-titles.js` sdílí popisky původu s tabulí důkazů.
- `src/main.js`, zobrazení kapitol, navigace, spis a deník předávají prostor pokusu a zpřístupňují úkoly. `src/view/classroom-entry.js`, `classroom.js`, `classroom-print.js` a `classroom.css` obsahují přepínání, přehled, práci před a po odhalení a tisk. Tisk sestavuje pouze povolená žákovská pole.
- `README.md`, `package.json`, nové testy `tests/classroom*.test.mjs`, `tests/fixtures/school-work.mjs` a nástroj `tools/check-classroom.mjs`. Žádný původní test nebyl odstraněn ani upraven.

## Výsledky ověření

[Závěrečná sada](../artifacts/classroom/full.log) prošla s výsledkem **228 z 228** za 175,15 s. Jde o 216 původních a 12 nových testů. Žádný nebyl přeskočen ani zrušen. Všech 36 kombinací tří úvodních voleb fungovalo s úplnou zprávou. Bez ní žádná kombinace neprošla. Ověřeno bylo i odmítnutí prázdného textu, opakované indicie a chybějícího vztahu.

[Čtyři celé průchody v Chrome](../artifacts/classroom/final-flows.log) začínaly každý v čistém kontextu na obálce. V každém bylo otevřeno 31 obrazovek včetně obálky, ověřeno 18 stop ve spisu a spuštěno i pozastaveno audio na 30 obrazovkách. Skript nehodnotí poslechovou kvalitu zvuku. Nebyla zaznamenána chyba stránky ani neúspěšná HTTP odpověď.

| Průchod | Šířka | Výsledek |
| --- | ---: | --- |
| [Volná četba](../artifacts/classroom/reading.json) | 1280 px | Dočteno, revize a obnovení fungují |
| [Správná hypotéza](../artifacts/classroom/correct.json) | 1280 px | [Koncept](../artifacts/classroom/correct-draft.pdf) · [Originál a reflexe](../artifacts/classroom/correct-final.pdf) |
| [Chybná hypotéza](../artifacts/classroom/wrong.json) | 390 px | [Před reflexí](../artifacts/classroom/wrong-before.pdf) · [Po reflexi](../artifacts/classroom/wrong-final.pdf) |
| [Zdůvodněná nejistota](../artifacts/classroom/unsure.json) | 768 px | [Před reflexí](../artifacts/classroom/unsure-before.pdf) · [Po reflexi](../artifacts/classroom/unsure-final.pdf) |

- U všech tří školních průchodů byl originál shodný před reflexí a po ní jak v aplikaci, tak při porovnání textu z PDF. [Kontrola tisku](../artifacts/classroom/pdf.log) ověřila A4, dvoustránkové příklady, českou diakritiku i [čtyřstránkovou zátěžovou zkoušku](../artifacts/classroom/long.pdf). [Tisk z otevřeného klíče](../artifacts/classroom/teacher-draft.pdf) neobsahuje řešení ani text klíče. Kontrolní snímky černobílého převodu jsou pro [první](../artifacts/classroom/wrong-report-1.png) a [druhou stranu](../artifacts/classroom/wrong-report-2.png).
- [Měření rozložení](../artifacts/classroom/geometry.json) v Chrome na 390, 768 a 1280 px ověřilo kontrolní seznam, závěrečný úkol a náhled bez vodorovného přesahu. [Ukázka nastavení](../artifacts/classroom/wrong-setup.jpg) a [mobilní náhled](../artifacts/classroom/preview390.jpg).
- V samostatné zkoušce Edge při 390 px se zkušební pozicí prošlo ovládání klávesnicí, všechny čtyři stavy úkolů, doplnění přeskočeného pořadí, nabídka exportu před resetem a návrat ke starému originálu. Automatické zkoušky také pokryly dvojí odeslání, dvě karty, návrat v historii, obnovení, nedostupné a plné úložiště, opakování a záchranný export.
- [Otisk testovaných zdrojů](../artifacts/classroom/tested-tree.json) pokrývá zdroje, nástroje, testy, vstupní HTML a soubory package. Základní commit sám nové změny neobsahuje.

## Omezení

Toto je lokální pilot k autorské přejímce. Pro uzavření pokusu je nutný aktuální prohlížeč s Web Locks na localhostu nebo HTTPS a funkčním místním úložištěm. Při výpadku před uložením může být část práce jen v otevřené kartě. PDF nelze importovat jako herní pozici. Sdílený profil zpřístupňuje uloženou práci ostatním. Používejte oddělené profily a jeden pokus v jedné kartě. Aplikace neověřuje identitu, nezamyká roli učitele heslem a nedokáže zabránit úmyslnému zásahu do dat nebo PDF. Nevyžaduje účet, serverovou službu ani externí analytiku.

Telefon a tablet byly simulovány v desktopových prohlížečích. Fyzický telefon, školní tabule, čtečka obrazovky, papírová tiskárna ani skutečné odeslání v Teams nebyly testovány. Ukázky používají anonymní zkušební data. Náhledy finále obsahují informace pro učitele a nejsou určeny k ukázání žákům před dočtením.
