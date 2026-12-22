# Etapa D · Ověření detektivního čtení v kapitolách I–V

**Výsledek** · Všech 212 regresních testů prošlo. Obě souvislé hry dospěly na poslední stránku. Zůstává ověření na školním vybavení, zejména kvůli kolísání času vykreslení. Ověření proběhlo v místní pracovní kopii větve `feat/detective-reading-audit-a` nad `d7b137c`. Součástí jsou původní rozpracované a nesledované soubory. Samotný výchozí commit tuto podobu hry neobsahuje. Bez sloučení, odeslání na vzdálený server nebo nasazení.

[Souvislá hra](http://127.0.0.1:53936/) · [Ukázka I](http://127.0.0.1:53931/?review) · [II](http://127.0.0.1:53932/?review) · [III](http://127.0.0.1:53933/?review) · [IV](http://127.0.0.1:53934/?review) · [V](http://127.0.0.1:53935/?review) · [Spuštění náhledů a návod](ETAPA_C_SPOLECNY_DENIK.md)

## Co se při kontrole změnilo

- **Kapitoly I a II**. Pokyn v I směřuje k cestě návštěvnice. Učitel může nejprve žádat popis pozorování. Konkrétní rozbor v I a klíč k odpovědím v II se po pokusu zobrazí až přes *Show teaching notes*. Po přepnutí nebo načtení jsou opět zavřené. V deníku jsou stále oddělené *Teacher guide* a *Show answer key*.
- **Práce s textem**. Tabule i zpráva uvádějí u výpovědí z I celou větu nebo repliku. Původní zvýraznění najdete přes *Read in context*. Tlačítka nahrávek v těchto oddílech se připraví až při rozbalení. Výběrová pole odkazují na posuzovanou větu také přes `aria-describedby`.
- **Časová osa**. Pořadí hlášení z I odpovídá událostem. V IV se objeví plán, informace od Holmese a jediný záznam o světle v prostředním okně. Závěrečná otázka zůstává mezi otázkami. Při přímém vstupu do II se v místech automaticky nepřipisuje návštěva v I.
- **Oprava hypotézy**. První změna textu uloží předchozí názor i případný protidůkaz a zruší vazby a příznak vyvrácení předchozího názoru. Změna se zachová i při obnovení před opuštěním textového pole. Osobní hodnocení stop zůstává. Prázdné vazby na ostatní stopy se při načtení nevytvářejí.
- **Obnova a restart**. Chybně přiřazená výpověď z dřívějšího záznamu se nepřenese mezi platné citace. Při selhání archivace společného deníku během restartu III se hra pokusí obnovit pilotní zápisník i původní pozici. Změnu z jiné karty při obnově pilotu nepřepisuje. Další chybu při obnově oznámí.

## Příběh, stopy a jazyk

Kontrola podle [Doylovy povídky ve vydání z roku 1892](https://en.wikisource.org/wiki/The_Adventures_of_Sherlock_Holmes_%281892%2C_US%29/The_Adventure_of_the_Speckled_Band), [registru stop](../src/content/evidence.js), [pilotu](../src/content/room-reading.js) a [aktivit deníku](../src/content/case-reading.js). Tabulka je určena vyučujícím. Závěr případu mohou žáci číst až ve hře.

| Kapitola | Ověřená návaznost | Co žák dokládá |
| --- | --- | --- |
| I | Jízdenka a bláto podporují úsudek o cestě. Helen vypráví o Juliiných dřívějších nocích, noci úmrtí a poslední noci ve starém pokoji. | Kdo slyšel zvuk a kdy. Učitelský klíč připomíná bouřku a Heleninu nejistotu v předloze. Namluvená zjednodušená výpověď zůstává beze změny. |
| II | Stopy na zápěstí, výhrůžka a ohnutý pohrabáč mají omezenou vypovídací hodnotu. Předloha udává nynější roční příjem nejvýše 750 liber, adaptace přibližně 750. Každé dceři při sňatku připadá 250 liber ročně. | Podmínku a částku dokládá Holmesova zpráva. Ztráta peněz je možný motiv. Sama neurčuje viníka. |
| III | Od hlavní části domu následuje Roylottův pokoj, Juliin a původní Helenin. Zkouška okenic, nefunkční šňůra a průduch mají vlastní zdroje. Helen viděla obsah trezoru před lety. | Odlišit vzpomínku a současné pozorování. U šňůry uznat výsledek pokusu i chybějící drát. Zapečetěná předpověď se v IV ukáže až u signálu. |
| IV | Světlo v obývacím pokoji předchází signálu v prostředním okně v jedenáct. Po světle u průduchu a zápachu přichází s odstupem tichý zvuk. Škrtnutí zápalky a hvizd jsou současné. Následuje křik a dvojí zaklepání. | Watson slyší hvizd, ale nevidí cíl úderů. Současnost sama nevysvětluje příčinu. |
| V | Před otevřením dveří je prostor pro vlastní zprávu i přiznání nejistoty. Až po vysvětlení lze porovnat vlastní verzi s Holmesovou. | Rozlišit pozorování, sdělení a úsudek. Učitelský text zachází s chováním zvířete jako s fikcí a upozorňuje na chybu úsudku založeného na předsudku. |

**Angličtina přibližně B1**. Kontrola se zaměřila na zadání, větné začátky, časové výrazy, podmínku *if*, význam *as* a zpětnou vazbu. Otázka na peníze teď jmenuje Roylotta. Volitelná *Word help* v I–IV vysvětluje například *account, earlier, income, will, safe, saucer, steady* a *match*. Zpráva v V doplňuje k *motive* otázku *Why do it?* Učitelské termíny a původní dobová slovní zásoba mohou vyžadovat vysvětlení. Posouzení je redakční. Porozumění skutečné třídy ani formální úroveň CEFR tím nejsou doloženy.

## Co ověřily testy

| Zkouška | Rozsah a výsledek |
| --- | --- |
| [Úplná regrese](../artifacts/stage-d-regression.log) | 33 testovacích souborů, 212 úspěšných testů, žádný vynechaný ani zrušený, celkem 163 s. Součástí je migrace starších pozic, skryté a dosud nezískané stopy, aktivity, vazby, oddělení učitelského režimu, ovládání klávesnicí, dotyk, zachování textu při výpadku médií a kontrola 176 cest k MP3. |
| [Souvislá hra 1366 × 860](../artifacts/stage-d-game-1366.json) a [390 × 860](../artifacts/stage-d-game-390.json) | Dva samostatné průchody v Chromu. V každém 31 scén, 68 kontrolních bodů, 30 spuštění zvuku ve scénách. V původním spisu 7 + 4 + 7 stop. Bez chyb stránky, chybných HTTP odpovědí a zjištěného vodorovného přesahu. |
| [Uložení po ukončení Chromu](../artifacts/stage-d-reopen.log) | Samostatný dočasný profil při 820 × 980 s uložením z širokého průchodu. Změna reflexe v V, uzavření prohlížeče, nový proces, kontrola upravené reflexe, zprávy a dřívějších hypotéz. Návrat do I nezobrazil pozdější obsah. |
| [Odolnost deníku](../tests/case-journal.test.mjs) a [pilotu](../tests/reading-pilot.test.mjs) | Neplatná data, souběžná změna z jiné karty, nedostatek místa, oprava vazeb ještě před opuštěním pole a návrat po nezdařené archivaci v III. Ověřen také průchod IV bez médií a úprava odevzdané zprávy v V. |
| Ochrana závěru | Před otevřením dveří v obou průchodech 64 kontrolních bodů bez vybraných výrazů pro řešení v textu či alternativním popisu. Do kontrolního bodu před otevřením dveří nepřišel požadavek na modul konce, závěrečné ilustrace ani příslušnou zvukovou mapu. Při prohlídce aktivit zahrnuty i nápovědy, přístupné názvy a učitelské klíče. |

První běh obsahoval jeden neúspěšný nový test časové osy. Hledal druhý deník uvnitř již otevřeného. Po opravě výběru nadpisu proběhla samostatná kontrola a celá sada znovu, včetně nového testu výpadku při restartu. Původní kontroly zůstaly aktivní. Test II přesměroval výstupní snímek do vlastní složky.

## Rozložení a rychlost

| Prohlížeč | Kontroly | První načtení ukázek I–V | Další otevření, medián / maximum |
| --- | --- | --- | --- |
| [Chrome 159.0.8154.108](../artifacts/stage-d-final-chrome.json) | 156 bez nálezu | 207–264 ms | 14 / 34 ms |
| [Edge 160.0.4443.27](../artifacts/stage-d-final-msedge.json) | 156 bez nálezu | 239–283 ms | 11 / 670 ms |

V kontrolovaných stavech byl vodorovný přesah 0 px. Nejmenší naměřená výška prvků v otevřeném deníku byla 44 px. [Výchozí běh před úpravami D](../artifacts/stage-d-baseline-chrome.json) měl v Chromu medián 13 ms a maximum 322 ms. Jednotlivé běhy kolísají. Rozdíl mediánů 1 ms nedokládá změnu rychlosti. Objem načtených dat v okamžiku měření byl přibližně 2,23 až 3,46 MB včetně ukázky a ilustrací.

**Ojedinělá prodleva na začátku měření**. Při [50 dalších otevřeních v Edge](../artifacts/stage-d-edge-repeat.json) v deseti oddělených kontextech trvalo 49 vzorků nejvýše 70 ms. První trval 1 258 ms. [Doplňující měření](../artifacts/stage-d-frames.json) oddělilo vznik obsahu v DOM od následného čekání na dva snímky. Při 16 otevřeních v obou prohlížečích vznikl obsah za 6 až 10 ms. Celkový čas dosáhl až 1 307 ms v Edge a 1 122 ms v Chromu. Při kontrolním měření v Chromu bez jakékoli akce trvaly samotné dva snímky až 1 138 ms. Příčina kolísání v automatizovaném prostředí není určená. První otevření na skutečné školní tabuli vyžaduje praktickou zkoušku.

Šest velikostí okna v CSS pixelech od 320 × 568 přes 390 × 844, 667 × 375, 820 × 1180 a 1366 × 768 po 1920 × 1080. Na každé obálka, vybrané herní scény I–V a dostupné oddíly deníku včetně rozbalených vysvětlivek a učitelských klíčů. Kontrola šířky dokumentu, dialogu a papíru, vodorovných hran ovládání, popisků a návratu fokusu po Escape. Emulované dotyky při 820 a 1920 px. [Ukázka úzké tabule](../artifacts/stage-d-final-chrome-320.jpg) · [Telefon na šířku](../artifacts/stage-d-final-msedge-667.jpg)

Časy jsou z místního serveru bez omezení sítě. První otevření zahrnuje načtení ukázkové pozice od začátku navigace po vytvoření obsahu otevřeného deníku. Opakované otevření měří čas od programového kliknutí po dvě volání `requestAnimationFrame` v již načtené kapitole. V hlavním běhu každého prohlížeče proběhlo pět měření na kapitolu. Dva snímky samy o sobě nezaručují načtení obsahu, proto doplňující zkouška měřila také jeho přítomnost v DOM. Jde o orientační údaje pro tento počítač. Nepředpovídají dobu načítání přes školní Wi-Fi.

## Jak zkoušky zopakovat

V kořeni místní pracovní kopie v PowerShellu s nainstalovanými závislostmi projektu, Chromem a Edge. U dalšího měření výkonu použijte nové jméno běhu. Pro zkoušku obnovení musí běžet běžná hra na portu 53936.

```powershell
$env:CASE_SCREENSHOTS='artifacts/stage-d-recheck-images'
node --test --test-concurrency=2 --test-reporter=spec "tests/*.test.*"
node tools/audit-reading.mjs recheck chrome
node tools/audit-reading.mjs recheck msedge
```

[Průchod hrou](../artifacts/stage-d-journey.mjs) s argumenty `1366 390` vytváří místní testovací pozice a snímky. Při opakování změňte předponu výstupů, pokud chcete zachovat původní snímky. [Zkouška zavření prohlížeče](../artifacts/stage-d-reopen.mjs) čte širokou testovací pozici. [Kontrola rozložení](../tools/audit-reading.mjs) používá čerstvé testovací kontexty.

## Meze ověření

Chrome a Edge používají stejné jádro Chromium. Zkoušky nezahrnovaly fyzický telefon, tablet, školní interaktivní tabuli, Safari, Firefox, skutečnou čtečku obrazovky ani výuku ve třídě. Vhodné je ověřit čitelnost ze zadní lavice, práci s dotykovou klávesnicí, hlasové čtení citací a zvládnutelnost úloh bez pomoci. Kontrola předčasných odhalení platí pro testované herní cesty. Statické soubory projektu lze otevřít ručně a žák může sám napsat správný odhad. Učitelský režim je přepínač pro společnou práci bez přihlašování. Uložené zápisy se vážou na profil prohlížeče a konkrétní adresu včetně portu.
