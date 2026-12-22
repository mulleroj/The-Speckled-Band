# Jeden spis pro celou knížku

[Otevřít hru na místním serveru](http://127.0.0.1:53936/) · [Dřívější úprava I–III](SJEDNOCENI_SPISU_I_III.md)

## Co žák najde v každé kapitole

Za vzor slouží dvouzáložkové okno z kapitol I–III. U dlouhého spisu se posouvají záznamy, takže žák může kdykoli přepnout pohled nebo se vrátit k příběhu. Všech pět kapitol teď používá [stejné záhlaví a okno](../index.html), [ovládání lišty](../src/view/chapter-menu.js) a [společný seznam záznamů pro obě záložky](../src/view/evidence-board.js).

- V horní liště jsou ve stejném pořadí *Chapters*, *Teacher Mode*, *Case File* a *Restart*. Od III zůstává přímý návrat do předchozí kapitoly.
- **Case File** začíná tlačítkem *My case notebook*. Následují záznamy právě čtené kapitoly a potom starší kapitoly. V III je po dosažení příslušné scény dostupný i původní zápisník *Unusual Details*.
- **Evidence Board** seskupuje tytéž záznamy podle významu. Původní spojení z I je později dostupné ke čtení. Otázky, plány a vlastní odpovědi se nezapočítávají mezi 18 původních stop.
- Záložky lze přepnout dotykem, myší nebo klávesami ←, →, Home a End. Escape zavře nejvyšší otevřené okno a vrátí fokus k jeho tlačítku.

## Co znamená číslo u Case File

| Kapitola | Co se počítá | Co je vidět |
| --- | --- | --- |
| I–III | Získané stopy aktuální kapitoly | U každé je název, druh, popis a původ. Při samostatném vstupu do II zůstává případná rekapitulace oddělená od skutečných nálezů. |
| IV | Zápisy noční hlídky viditelné v aktuální scéně | Plán, Holmesovo sdělení, pozorování a otevřená otázka mají odlišné označení. Vynechaný úkol nepřidá poznámku. Návrat v čase skryje pozdější záznamy. |
| V | Vyplněné části Watsonovy výpovědi od 0 do 3 | Vlastní hypotéza, vybraný fakt a otázka jsou označeny *Draft* nebo *Submitted*. Ve spisu zůstává shrnutí *The case so far*, poznámky z IV a dřívější důkazy. Zpráva s citacemi i pozdější reflexe jsou dál v deníku. |

## Snímky z ukázkových pozic

| Kapitola | Horní lišta | Case File | Evidence Board |
| --- | --- | --- | --- |
| I | [Telefon](../artifacts/case-file-book/ch1-390-header.png) | [Telefon](../artifacts/case-file-book/ch1-390-Case.png) · [Počítač](../artifacts/case-file-book/ch1-1366-Case.png) | [Telefon](../artifacts/case-file-book/ch1-390-Evidence.png) · [Počítač](../artifacts/case-file-book/ch1-1366-Evidence.png) |
| II | [Telefon](../artifacts/case-file-book/ch2-390-header.png) | [Telefon](../artifacts/case-file-book/ch2-390-Case.png) · [Počítač](../artifacts/case-file-book/ch2-1366-Case.png) | [Telefon](../artifacts/case-file-book/ch2-390-Evidence.png) · [Počítač](../artifacts/case-file-book/ch2-1366-Evidence.png) |
| III | [Telefon](../artifacts/case-file-book/ch3-390-header.png) | [Telefon](../artifacts/case-file-book/ch3-390-Case.png) · [Počítač](../artifacts/case-file-book/ch3-1366-Case.png) | [Telefon](../artifacts/case-file-book/ch3-390-Evidence.png) · [Počítač](../artifacts/case-file-book/ch3-1366-Evidence.png) |
| IV | [Telefon](../artifacts/case-file-book/ch4-390-header.png) | [Telefon](../artifacts/case-file-book/ch4-390-Case.png) · [Počítač](../artifacts/case-file-book/ch4-1366-Case.png) | [Telefon](../artifacts/case-file-book/ch4-390-Evidence.png) · [Počítač](../artifacts/case-file-book/ch4-1366-Evidence.png) |
| V | [Telefon](../artifacts/case-file-book/ch5-390-header.png) | [Telefon](../artifacts/case-file-book/ch5-390-Case.png) · [Počítač](../artifacts/case-file-book/ch5-1366-Case.png) | [Telefon](../artifacts/case-file-book/ch5-390-Evidence.png) · [Počítač](../artifacts/case-file-book/ch5-1366-Evidence.png) |

## Ověření

- [Kompletní regrese](../artifacts/case-file-book-final.log) prošla ve 215 z 215 testů, bez vynechaných nebo zrušených testů. V prvním běhu jsem zachytil chybný výběr záhlaví při načtení knihy. Po přechodu na společné ID jsem celou sadu zopakoval v čistém procesu.
- [Testy spisu](../tests/case-journal.test.mjs) kontrolují shodu získaných stop a vlastních zápisů, aktivní záložku, zachování uloženého postupu i návrat fokusu. Nové scénáře ověřují opravu, přeskočení a návrat v IV i odevzdání a úpravu výpovědi v V.
- [Průchod od obálky na poslední stránku](../artifacts/case-book-journey.mjs) v Chromu na [1366 × 860](../artifacts/case-book-game-1366.json) a [390 × 860](../artifacts/case-book-game-390.json) prošel v obou případech 31 scénami a 68 kontrolními body. V každém průchodu se spustilo 30 ukázek zvuku. Nebyly zjištěny chyby stránky, chybné HTTP odpovědi, vodorovný přesah ani předčasné načtení závěrečných zdrojů.
- [Edge](../artifacts/case-file-book-edge.log) ověřil při 390 × 844 ve všech pěti kapitolách ovládání dotykem, učitelskou příručku, zachování pracovní vazby a návrat ze zápisníku bez změny uloženého stavu.
- Rozložení jsem kontroloval v oknech 320 × 568, 390 × 844, 667 × 375, 820 × 1180, 1366 × 768 a 1920 × 1080. Jde o emulaci v prohlížeči. Skutečná školní tabule a fyzická mobilní zařízení nebyly součástí tohoto ověření.

Úprava používá stávající formáty uložení. Hlasové nahrávky, ilustrace, pořadí scén a specifické úkoly zůstaly zachované. Pracovní větev `feat/detective-reading-audit-a` zůstává místní, bez sloučení a nasazení.
