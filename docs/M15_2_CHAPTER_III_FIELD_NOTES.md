# M15.2 | Watsonovy terénní poznámky v kapitole III

20. prosince 2026 · pracovní kopie `C:\Users\mulle\source\The-Speckled-Band` · lokální základ M15.0 s autorkou schválenou ukázkou `previews/stoke-moran-activities.html`.

## Rozsah a spuštění

Autorka schválila nahrazení původního průzkumu třemi aktivitami. Změny jsou součástí [integrované kapitoly III](../src/view/ch03-production-view.js). Pro nový izolovaný průchod použít [spouštěč pro kapitolu III](../open-chapter-three-production-author-qa.cmd). Vývojová cesta vyžaduje místní server, dokončenou II a `devProduction=ch03`. Původní samostatná demonstrace a historický náhled `devPreview` slouží dál ke srovnání. Kapitola III zůstává v běžné navigaci ve stavu `planned`.

## Zařazení do příběhu

| Scéna | Kde se úkol objeví | Činnost žáka |
| --- | --- | --- |
| S03 · The Three Windows | Po *Continue to the shutter test* | Žák přiřadí pokoje ke třem oknům. Jména lze přesouvat i klávesnicí. Ověření vychází z Helenina svědectví. |
| S04 · Unusual Details | Po rozhovoru o vybavení pokoje | Dvě prostorové indicie vedou k nalezení detailů. Po druhém nálezu žák určí, z čeho vychází Helenino tvrzení. Holmesův test následuje až poté nebo po přeskočení. |
| S05 · Roylott’s Room | Po *Continue to the lash* | Žák roztřídí čtyři výroky podle přímého pozorování, svědectví nebo otevřené otázky. Obsah zavřeného trezoru v současnosti zůstává neznámý. |

Úkoly jsou pod textem. Tlačítko *Open Watson’s field notes* na ně přesune fokus. *Try again* vymaže jen rozpracované řešení daného úkolu. *Skip activity* umožní pokračovat bez vyřešení. *Return to the story* po úspěchu naváže na odpovídající původní příběhovou aktivitu. Učitel může použít procesní otázky a slovní zásobu z již zobrazené části příběhu. Textový popis je dostupný i při chybě ilustrace. Na širokých obrazovkách zůstalo zvětšení.

## Data a kompatibilita

- [Data úloh](../src/content/ch03-field-notes.js), [zobrazení](../src/view/ch03-field-notes.js) a [styly](../src/view/ch03-field-notes.css) používají stávající tři schválené ilustrace. Scénář, zvukové soubory, jejich manifest a registr důkazů se oproti M15.0 nezměnily.
- Pozice v3 může obsahovat `resume.explorationState.field`. Ukládá rozložení jmen a výběr, poslední dosažený krok a nápovědu. Kontrola odfiltruje neplatný typ, nesprávnou fázi, opakovaná jména a kroky mimo rozsah. Záznamy starého průzkumu zůstávají čitelné. Staré dílčí kliknutí samo nevyřeší nový úkol. U již dokončené aktivity se nadále zobrazí možnost pokračovat.
- Všechny tři úlohy využívají dosavadní identifikátory a pravidla pro přechod. Rozpracované řešení, nápověda ani správné přiřazení přímo neudělují žádný důkaz. Sedm záznamů vzniká po odpovídajících blocích příběhu. Při načtení se události neopakují.
- Pro návrat k výchozí verzi existuje [úplná záloha M15.0](../backups/M15.0-internal-20261220/snapshot.zip). Rozbalit do nové složky, aby se nepřepsala živá pracovní kopie.

## Ověření

- Kompletní běh v oddělené kopii prošel 163/163 za 149 sekund. Po finálním doplnění názvu právě přiřazovaného pokoje nad obrázek proběhl znovu cílený běh 20/20 včetně kontroly této instrukce po obnovení. [Výpis celé sady](../backups/M15.2-field-notes/tests.log).
- Vizuální průchod v Chrome na šířkách 1366 a 360 CSS px. Automatizované měření na 320, 390, 768, 930, 931, 1280 a 1920 CSS px, emulovaný dotyk, klávesnice, nápovědy, oprava chyby, restart aktivity, uložení a obnovení ve všech třech úlohách, výpadek ilustrací, přeskočení a kompletní příběhová cesta včetně sedmi důkazů. Testy původního integrovaného ovládání byly upraveny pro nový způsob práce.
- Ověřen vstup přes místní server v odděleném testovacím profilu. Ruční kontrola skutečnou čtečkou obrazovky, fyzickým dotykovým zařízením a autorská přejímka zbývají. Žádné zveřejnění, odeslání na GitHub ani placená generace.
