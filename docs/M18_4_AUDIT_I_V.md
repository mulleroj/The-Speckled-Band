# M18.4 · Průchod případem The Speckled Band

Místní autorská verze dovolila dohrát případ od otevření knihy po Watsonův poslední zápis. Před předáním žákům doporučuji doplnit chybějící svědectví, sjednotit pokračování v případu a opravit obnovu závěrečného cvičení. Toto je audit. Příběh, kód hry, obrázky ani zvukové soubory jsem neměnil.

## Co upravit nejdřív

### 1. Dát hráči stopu dřív, než ji má vysvětlit

V I Helen říká, že Julia několik nocí slyšela pískání. Při závěru I zmíní její poslední slova. Co sama slyšela v noci Juliiny smrti, se hráč dozví až v rekapitulaci V, která to připisuje kapitole I. Watson se pak na kovový zvuk ptá Holmese a poslední cvičení tuto větu řadí mezi svědectví. V II je slyšet o kovu v souvislosti s pohrabáčem a ve IV ho Watson cítí. Jde o jiné situace.

Do Heleniny řeči v závěru I před její stávající repliku navrhuji vložit krátkou větu v úrovni B1.

> On the night Julia died, I heard a low whistle. Then I heard a noise like metal falling.

Zachovat oddělené zdroje obou výpovědí a promítnout Heleninu vlastní zkušenost do spisu. Nenaznačovat, co zvuk způsobilo. Stávající tři nahrané odpovědi v rozhovoru zůstanou použitelné. Zároveň bych v úvodu případu nechal Helen výslovně říci, proč přišla právě dnes. Ve III už Holmes mluví o zvuku, který ji vyrušil.

Kontrolní místa jsou [závěr I](../src/content/ch01.js), [přepisy rozhovoru](../src/view/ch01-view.js), [spis V](../src/content/ch05.js) a [vysvětlení a cvičení](../src/content/ch05-ending.js). Jde o návrh ke schválení.

### 2. Umožnit otevření všech kapitol z jednoho místa

V [přehledu kapitol](../src/content/case.js) jsou I a II dostupné, III až V vedené jako plánované. [Vstup do hry](../src/main.js) zpřístupňuje pozdější kapitoly jen v místním režimu. Při přechodu z II se ukáže technický název „Open Chapter III production route · Developer only“. Po dohrání V základní adresa v obou průchodech otevřela „The Journey Begins“ v II. Přímý odkaz na V obnovil „The last page“. Uložená data zůstala zachována.

Doporučuji nejdřív v místní verzi připravit volbu „Continue my case“ podle poslední hrané kapitoly, běžné tlačítko mezi II a III a společný přehled pěti kapitol. Zachovat oddělené zkoušky dabingu a podmínku odevzdání Watsonova zápisu před odhalením řešení. Před zveřejněním ověřit, že přechod ze starší uložené verze uchová stopy.

### 3. Uchovat odpovědi při opakovaném čtení

1. Na poslední stránce V přiřadit Observation, Report a Inference. Běžné obnovení této stránky odpovědi zachová.
2. Vybrat „Read the explanation again“, obnovit stránku s vysvětlením a zvolit „Close the case“.
3. Všechna tři pole jsou prázdná. [restoreFinal](../src/engine/ch05.js) obnovuje odpovědi jen při indexu 4.

Při opakovaném čtení zachovat platné hodnoty i na předchozí stránce. Vymazat je při výslovném restartu. Doplnit regresní test pro oba případy.

## Další doporučení

- **Poslech v I.** „Listen to Julia’s last words“ otevře psanou scénu, ve které Helen vypráví o své sestře. V aktuální hře jsou pro I pouze tři Heleniny odpovědi. Prozatím zvolit „What did Julia say?“ a případný další dabing začít závěrečnou Heleninou výpovědí. Objednání nového zvuku nebylo součástí kontroly.
- **Přechod I → II.** Po větě „Your next destination: Stoke Moran“ pokračuje návštěva ještě na Baker Street. Přesnější závěr by byl „Holmes has one more question for Helen.“ Počet ve spisu přejde ze 7 na 1, protože počítá novou kapitolu. Starší stopy zůstávají dostupné. Doplnit „this chapter“.
- **Čitelnost na telefonu.** V II se při šířce 390 px dlouhý nadpis přes postavy opakuje hned pod obrazem. Zvážit ponechání nadpisu pouze pod ilustrací podle vzoru III–V. [Scéna II](../artifacts/m18-4-390-7.jpg) a [scéna III](../artifacts/m18-4-390-16.jpg).
- **Ilustrace IV.** První dvě scény používají stejný pohled z hostince. Dává to smysl pro místo rozhovoru. Pro „The bed and the rope“ by se hodil detail Watsonovy vzpomínky na pokoj. Přednost mají úpravy příběhu a ukládání.

## Co zachovat

- V III hráč rozlišuje pozorování a výpověď, přiřazuje okna, hledá polohu detailů a třídí poznámky. Rozpracovaná mapa se obnovila se správně přiřazeným Juliiným oknem.
- Signál v prostředním okně na konci III připravuje rozhodnutí na začátku IV. Noční pořadí světla, zvuku, zápalky s písknutím a výkřiku odpovídá úloze ve V. Za zavřenými dveřmi se rozuzlení načetlo až po odevzdání zápisu a otevření dveří.
- V závěrečném spisu bylo všech 18 stop z I–III (7 + 4 + 7) i poznámky ze IV. Závěrečné rozlišení vlastního pozorování, svědectví a úsudku vrací hráče k cíli vyšetřování.

## Rozsah a doklady

Kontrolována byla pracovní verze větve `feat/m06-visual-integration` nad `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390` včetně místních nezapsaných změn. Přesné otisky vybraných vstupů jsou v [seznamu souborů](../artifacts/m18-4-inputs.json).

- [Celá sada](../artifacts/m18-4-audit-tests.log) prošla 188/188 bez přeskočených testů. Příkaz `node --test --test-concurrency=2 --test-reporter=spec "tests/*.test.*"`.
- [Souvislý průchod](../artifacts/m18-4-playthrough.mjs) od prázdného úložiště v Chromu. [1366 × 860](../artifacts/m18-4-1366.json) a [390 × 860](../artifacts/m18-4-390.json). V obou průchodech bez vodorovného přesahu v měřených stavech, bez zachycených HTTP chyb a výjimek stránky. Přes ovládání spuštěna Helenina odpověď v I a první dostupná replika v každé z 24 scén II–V. Na hlavní cestě se objevilo 174 různých ovladačů replik II–V. Další dvě repliky byly ověřeny volbou druhé odpovědi ve III v izolované kopii postupu.
- [Technická kontrola médií](../artifacts/m18-4-media.json) v Chromu dekódovala 179 MP3 (3, 53, 70, 30 a 23 podle kapitol), 5 WAV a 29 různých hlavních obrazových souborů včetně hodin. Všechny zvuky obsahovaly signál. Neproběhl poslech každé repliky v celé délce, kontrola na fyzickém telefonu, se čtečkou obrazovky ani na veřejném webu.
