# Etapa B · Watsonův deník v kapitole III

**Stav k autorské přejímce** · Pilot běží ve scéně 4 *Unusual Details*. Vychází ze schváleného [návrhu A](AUDIT_A_DETEKTIVNI_CTENI.md). Pracovní větev `feat/detective-reading-audit-a` obsahuje i původní místní rozpracované soubory nad `d7b137c`. Bez publikace, sloučení nebo změn nahrávek a obrázků.

## Jak vyzkoušet pilot

[Otevřít přímo Watsonův deník](http://127.0.0.1:53924/?pilot=book) · [Začít v pokoji před zkouškou](http://127.0.0.1:53924/?pilot=room)

Obě adresy používají stejný prohlížečový prostor na vyhrazeném portu. První návštěva v prázdném profilu připraví ukázkovou pozici. Další návštěvy zachovají uloženou práci. Druhou výchozí pozici lze současně vyzkoušet v samostatném čistém profilu nebo anonymním okně. Po postupu do další scény se k deníku vrátíte v kapitole III přes **Case File and Evidence Board → Watson’s notebook · Unusual Details**. Po vypnutí místního serveru jej z kořene pracovní kopie spustí `node tools/preview-reading.mjs`.

1. V pokoji před zkouškou si můžete přes **Note my first idea** zapsat původní domněnku. Pokračujte původním průzkumem, vyberte detaily a Helenin předpoklad. Po návratu do příběhu je u původního pokračování volba **Find the evidence**. Pokud úkol přeskočíte, deník zůstane ve spisu.
2. V **Find a line** vyberte podtrženou větu. Vyzkoušejte Heleninu domněnku, popis pokusu a jeho výsledek. Každý úryvek má vlastní reakci. **Keep this line** uloží citaci. Lze si ponechat i slabší vodítko. Tlačítka **Play audio** přehrávají původní blok včetně okolních slov.
3. V **My notes** porovnejte automatické stopy a vlastní citace. Napište úsudek do **Now I think …** a důvod do **I think so because …**. Doplňte libovolné další pole. Při opravě úsudku a opuštění pole se uchová starší verze. **Read in context** přesune pozornost na původní větu v přepisu scény.
4. V **My board** zvolte vztah mezi citací a názorem. Lze ho opravit nebo vrátit na **Choose a link**. Tlačítko **Unpin** odepne citaci z osobní práce. Zdrojová stopa zůstane ve hře.
5. Zavřete deník pomocí **Close** nebo Escape. Zapněte **Teacher Mode** v záhlaví. Po opětovném otevření deníku je dostupný **Teacher guide**. Řešení se objeví až po **Show answer key**. Opuštění karty nebo zavření deníku klíč opět skryje.

[Výběr věty](../artifacts/pilot-b-review-1366-line.jpg) · [Vlastní zápis](../artifacts/pilot-b-review-1366-notes.jpg) · [Tabule v mobilním rozložení](../artifacts/pilot-b-review-390-board.jpg)

## Didaktické rozhodnutí

Watsonovo *No bell rang.* dokládá výsledek pokusu. Holmesovo *It is not attached to any wire.* dává důvod pochybovat o spojení se zvonkem. Obě věty jsou samostatně přijatelné. Výpověď Helen a popis zatažení umožňují určit předpoklad a postup. Účel šňůry zůstává otevřený. Čtyři postupné nápovědy žádnou větu automaticky nevyberou.

Žák může zvolit **Continue** bez vyplnění deníku. Volně napsaný úsudek neposuzuje algoritmus. Vztah k dokladu má žák obhájit spolužákovi či učiteli. Pilot se soustředí na jeden měnitelný názor, několik dokladů a jednu scénu. Ostatní oddíly celopříběhového deníku i práce napříč kapitolami patří až do další etapy.

## Technická předávka

- [Obsah a hranice viditelnosti](../src/content/room-reading.js) používají stávající bloky III/4, čtyři vymezené úryvky a skutečný stav úlohy. [Zapojení do kapitoly](../src/view/ch03-production-view.js) zachovává původní události a ovládání. Nové zobrazení se načítá na vyžádání.
- [Zobrazení](../src/view/room-reading.js) a [styly](../src/view/room-reading.css) používají dialog, původní ilustraci, zvýraznění, textové vztahy a ovládání bez nutnosti přetahovat. Tlačítko zvuku je oddělené od citace. Nové hlasové repliky nevznikly.
- [Úložiště](../src/engine/notebook.js) používá samostatný klíč `baker-street.case01.notebook.v1`. Zápis nevyžaduje převod stávajícího formátu hry. Pamatuje výběr, citace, nápovědu, pole do 400 znaků, posledních 20 předchozích verzí názoru a vztahy. Kontroluje změnu z jiné karty. Při chybě zápisu nabídne opakování. Neuložený text lze ztratit opuštěním stránky. Restart III po potvrzení odloží předchozí stránku do místního archivu bez uživatelského rozhraní pro obnovu. Při neúspěšném zápisu archivu se hra pokusí obnovit původní pozici.
- Ukládání platí pro stejný profil a adresu včetně portu. Na školním počítači se společným profilem jsou poznámky společné. Učitelský přepínač slouží k ochraně před nechtěným promítnutím. Nezajišťuje autentizaci.
- [Náhledový nástroj](../tools/preview-reading.mjs) běží na místní smyčce. V běžném vstupu do hry se žádná pozice nevytváří z ukázkových dat. Při přímém prohlížení na lokálním serveru si Chrome vyžádal také chybějící ikonu `/favicon.ico`. Funkci hry to neovlivnilo.

## Ověření

| Kontrola | Výsledek |
|---|---|
| [Výběr stávajících regresních testů](../artifacts/pilot-b-regression.log) | 79/79 úspěšných. Obsah, pozice, průzkum, návaznost, média a finále. |
| [Finální běh](../artifacts/pilot-b-final.log) po úpravě ochrany restartu | 22/22 úspěšných. Z toho 13 opakovaných stávajících a 9 [nových testů pilotu](../tests/reading-pilot.test.mjs). Celkem 88 různých testů. |
| Průchod od obálky po konec | [1366 × 860](../artifacts/pilot-b-journey-1366.json) i [390 × 860](../artifacts/pilot-b-journey-390.json). Při obou průchodech použita první domněnka, citace, nový úsudek a vazba. Ve V všech 18 stop. Bez chyb stránky a vodorovného přesahu v měřených stavech. |
| Trvalé uložení | Zavření celého izolovaného Chromu a opětovné spuštění s týmž dočasným profilem a adresou. Zachována rozepsaná poznámka, citace i vazba. |
| Rozhraní | Tři žákovské listy bez vodorovného přesahu na šířkách 320, 390, 820 a 1366 px v Chromu. Ověřena volba dotykem v emulaci, Enter, mezerník, Escape, návrat fokusu, čtyři nápovědy, obě přijatelné věty, odložení klíče a opakovaný poslech. |
| Chybové stavy | Oddělené zápisy, poškozený nebo novější formát, konflikt karet, nedostupná média, chyba načtení deníku, selhání a opakování zápisu i odmítnuté uložení archivu. |

Po změně restartu byly zopakovány příslušné testy kapitoly III. Oba průchody I–V a širší výběr 79 testů proběhly před touto poslední úpravou. Kompletní regresní sada projektu, výkon na fyzickém telefonu, školní tabule, čtečka obrazovky a práce se třídou zůstávají k ověření. Bez změny děje, hlasových výběrů nebo obsahu dalších kapitol.

**K rozhodnutí autorky** · Stačí žákovi předložené vodítko k nalezení věty? Pomáhá přiřazení vazby ústní obhajobě? Je práce s deníkem dostatečně krátká, aby nerušila čtení? Etapa C čeká na schválení pilotu.
