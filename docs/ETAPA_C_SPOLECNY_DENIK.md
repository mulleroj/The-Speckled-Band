# Etapa C · Jeden spis od Baker Street po závěrečnou zprávu

**[Hrát od začátku nebo pokračovat v uloženém případu](http://127.0.0.1:53936/)**

Pro kontrolu návaznosti používejte tuto adresu. Ve spisu otevřete **My case notebook**. Nové detektivní úkoly jsou dobrovolné. Původní postup, rozhovory, obrázkové úlohy, hlasy i závěrečné rozhodnutí zůstaly zachované.

## Pět krátkých ukázek pro autorku

Každá adresa má vlastní místní úložiště. První návštěva v prázdném profilu připraví ukázkovou pozici. Další návštěva ponechá vlastní postup. Po přechodu dál najdete dostupné předchozí zápisy přes spis a **Index**. Uložení z jedné zkratky se nepřenáší do jiné zkratky. V souvislé hře se přenáší automaticky.

| Ukázka | Co vyzkoušet | Smysl pro čtení v B1 |
|---|---|---|
| [I · Who heard the whistle?](http://127.0.0.1:53931/?review) | Přehrát tři Heleniny repliky. Přiřadit posluchače a dobu, použít *Keep this line* a otevřít *Index → Timeline*. | Rozlišit vlastní zkušenost od převyprávění. Čas události se liší od pořadí vyprávění. |
| [II · The blue sheet](http://127.0.0.1:53932/?review) | Po původní otázce na motiv označit podmínku platby a zapsat úsudek. Na *Board* vybrat, co znamená zvolená věta pro vlastní názor. | Vyhledat konkrétní údaj v Holmesově zprávě. Oddělit motiv od důkazu viny. Modrý list je Watsonův výtah. |
| [III · Then and now](http://127.0.0.1:53933/?review) | Zjistit, jak stará je Helenina vzpomínka. Po zavření deníku pokračovat do další scény a použít *Write a letter to myself*. Zapečetit vlastní popis signálu. | Kriticky posoudit časovou platnost výpovědi a předvídat, jak se pozná správný okamžik. |
| [IV · In the dark](http://127.0.0.1:53934/?review) | Porovnat dva zvuky a ponechat dvě věty o sluchu a zraku. V části *Signal* lze porovnat plán s tím, co se skutečně stalo. | Rozlišit pořadí, současnost a příčinu. Celou úlohu lze vyřešit i bez zvuku. |
| [V · My investigation report](http://127.0.0.1:53935/?review) | Přiložit doklady, uvést nejistotu a zavádějící stopu. Zavřít deník, vyplnit původní tři volby a použít *Submit my account*. Po otevření dveří a přečtení vysvětlení vybrat *Compare my report*. | Obhájit vlastní argument, pojmenovat meze důkazů a dodatečně vysvětlit opravu názoru. |

**Doporučená krátká zkouška návaznosti** · Otevřete ukázku III a v témže okně pokračujte do IV. Po zaznamenání skutečného světla v prostředním okně použijte *Check the signal*. Tady se objeví vlastní dopis. Samostatná zkratka IV ukazuje původní plán, pokud na jejím portu žádný dopis nevznikl.

[Snímek I](../artifacts/case-c-review-1366-1.jpg) · [Modrý list II](../artifacts/case-c-review-1366-2.jpg) · [Tabule na telefonu](../artifacts/case-c-review-390-board.jpg) · [III](../artifacts/case-c-review-1366-3.jpg) · [IV](../artifacts/case-c-review-390-4.jpg) · [Zpráva V](../artifacts/case-c-review-390-5.jpg)

## Co propojuje jednotlivé části

- **Index** nabízí devět oddílů *Evidence, Observations, Hypotheses, Suspects, Witnesses, Locations, Timeline, Unanswered questions, Conclusions*. Zobrazuje jen dosažené zdroje, vlastní zápisy a dostupné hypotézy. Osoba v zápisníku znamená otázku k ověření. Při přímém vstupu do II se rekapitulace I nevydává za žákovy objevy.
- **Investigate** pracuje s dvanácti úseky z aktuální adaptace. U vybraných replik je možné opakovat původní zvuk. Čtyři úrovně nápovědy postupně zpřesňují, kde hledat. Slabší doklad lze uchovat k diskusi. U přiřazení ve výpovědi I je potřeba nejprve určit správného posluchače a čas.
- **Board** propojuje aktuální hypotézu s dostupnými kartami a citacemi, včetně starších kapitol. U vztahu lze zvolit podporu, pochybnost či otevřenou otázku. Osobní význam stopy lze změnit bez přepsání jejího zdroje. Vyvrácení hypotézy vyžaduje důvod. Změna názoru uchovává až 20 předchozích znění. Tabule používá významové vazby ke kartám. Volné rozmisťování postav po plátně ani vymyšlená alibi nejsou součástí tohoto řešení.
- **Původní pilot III/4** funguje dál na stejné pozici. Jeho citace a poznámky se ve společném deníku zobrazují čtením původního záznamu. Úpravy pilotu zůstávají na jeho vlastním listu.
- **Časové karty IV a V** se nadále vybírají kliknutím. Zapsané položky lze přeuspořádat tažením nebo tlačítky *Earlier / Later*. Správnost kontroluje původní herní logika.
- **Teacher Mode** zapněte v horní liště hry před otevřením deníku. *Teacher guide* nabízí krátkou aktivitu, čas, podporu a náročnější variantu. Klíč vyžaduje samostatný krok. V závěru lze ocenit uvedení zdroje, vysvětlení vazby, práci s protidůkazem a přiznání nejistoty. Čtyři položky jsou sebehodnocení. Význam vlastních vět hodnotí žák s učitelem.
- **Report** uchovává návrh a odevzdané znění odděleně od reflexe. Oprava před otevřením dveří je možná přes *Edit my account*. Zpětný pohled se objeví teprve na stránce s Holmesovým vysvětlením. Pozdější obsah zůstane skrytý i po návratu k dřívějšímu čtení.

## Technická předávka

Nové [definice aktivit](../src/content/case-reading.js) odkazují na stávající bloky textu. [Helenin přepis](../src/content/whistle-answer.js) a jeho MP3 nyní používají obě zobrazení ze stejného zdroje. [Datová vrstva](../src/engine/case-journal.js), [vstupy a restart](../src/view/journal-entry.js), [deník](../src/view/case-journal.js), [styly](../src/view/case-journal.css) a [řazení](../src/view/movable-order.js) používají stávající moduly ES. Otevření zdroje nepřehrává dějové události. Nevznikla závislost na AI, účtu nebo nové službě.

Samostatné klíče začínají `baker-street.case01.journal.v1.ch0` a končí číslem kapitoly. Dosavadní herní pozice a klíč pilotu B zůstávají ve svých formátech. Při potvrzeném restartu se práce z příslušné kapitoly odkládá do místního archivu bez zvláštní obrazovky pro jeho správu. Záznamy jsou omezeny na konkrétní prohlížeč, profil a adresu včetně portu. Na sdíleném profilu může další čtenář otevřít stejné poznámky. Nepoužívejte jména žáků. Při chybě zápisu postupujte podle zprávy v deníku. Neuložený text může při opuštění stránky zmizet.

Po ukončení místních serverů lze z kořene repozitáře spustit dvě samostatné relace PowerShellu. V první nastavte `$env:PORT='53936'` a spusťte `node tools/serve.mjs`. Ve druhé spusťte [nástroj ukázek](../tools/preview-case-journal.mjs) příkazem `node tools/preview-case-journal.mjs`. Zkratky s ukázkovými daty jsou dostupné jen přes tento pomocný server.

## Výsledky kontroly etapy C

- [Širší regrese](../artifacts/case-c-regression.log) prošla ve 165 ze 165 testů. Po úpravě pořadí odpovědí a nové kontrole odevzdání prošel [závěrečný výběr](../artifacts/case-c-final.log) ve 30 ze 30 testů. Celkem 181 různých testů podle názvu, včetně [osmi nových testů C](../tests/case-journal.test.mjs). Nejde o kompletní sadu etapy D. Testy zapisující do starších snímků byly ze záběru vynechány.
- Souvislá hra v Chromu na [1366 × 860](../artifacts/case-c-final-1366.json) i [390 × 860](../artifacts/case-c-final-390.json) dospěla z obálky na poslední stránku. Při obou průchodech použity všechny nové kapitoly a původní pilot. Ve spisu 18 původních stop, navíc vlastní citace, přenos dopisu, zpráva a samostatná reflexe. V každém průchodu 68 vzorků bez zjištěného vodorovného přesahu nebo chyb stránky. Závěrečné zdroje se před otevřením dveří nenačetly.
- V odděleném trvalém profilu Chromu při šířce 820 px byla použita testovací pozice z úplného průchodu. Po úpravě reflexe, úplném zavření a opětovném spuštění Chromu se obnovily zpráva, reflexe i dřívější hypotézy. Návrat do I nezobrazil pozdější obsah. Další test ověřil přepsání zprávy, načtení stránky a opakované odevzdání.
- Zbývají fyzická zařízení a interaktivní tabule, čtečka obrazovky, práce s třídou, nezávislá jazyková a příběhová kontrola a výkon celé hry v etapě D.

Místní pracovní verze ve větvi `feat/detective-reading-audit-a` zahrnuje i původní necommitované a nesledované soubory. Samotný výchozí commit hru v tomto stavu neobsahuje. Bez sloučení, odeslání či nasazení.
