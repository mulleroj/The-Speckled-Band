# M18.3 · Ilustrace kapitoly V

Kapitola *The Final Deduction* má pět samostatných ilustrací v01. Nahrazují dočasné výjevy z kapitoly IV popsané v M17. Jde o místní verzi ke kontrole autorkou. Předlohy postav a lokací, herní texty, nahrávky a uložený postup se nezměnily.

| Scéna | Výjev |
| --- | --- |
| 01 · Before we go in | Holmes u zavřených dveří v chodbě. Světlo a dveře navazují na závěr IV. |
| 02 · My account | Watsonův náčrtek pokoje zachycuje polohu postele, šňůry a otvoru. |
| 03 · Beyond the door | Roylott v křesle v okamžiku, kdy se páska pohne. |
| 04 · On the way back | Holmes vysvětluje případ při ranní cestě s Watsonem. |
| 05 · The last page | Watson pokládá ruku na zavřený zápisník. |

Pro cestu zpět jsem zvolil vlakové kupé a pro poslední stránku pracovnu v bytě na Baker Street. Obě prostředí jsou výtvarnou volbou. Hra je nepoužívá jako důkazy.

## Prohlížení a soubory

- [Místní galerie](../../../previews/ilustrace-V.html) se otevírá přes server projektu. Poslední tři obrazy se načtou až po volbě „Ukázat rozuzlení“. Kliknutí na ilustraci otevře originál.
- [Pět souborů PNG](../../../assets/visual/variants/scenes/final-deduction/) má rozměr 1536 × 1024 px. [Zadání, předlohy a kontrolní součty](M18_3_PROMPTS.json) patří k této verzi.
- Hra, galerie i poslechový náhled sdílejí odkazy z dat scén. V herním průchodu se modul s rozuzlením včetně alternativních popisů načte až po odevzdání zápisu a přechodu za dveře. Když se obrázek nenačte, jeho plocha se skryje a příběh pokračuje.

## Ověření

Prošlo 23 testů v `tests/m17-final.test.mjs`, `tests/m16-1-night-watch.test.mjs` a `tests/audio-runtime.test.cjs`. Kontrolují i pořadí obrázků, chybějící média a oddělení rozuzlení. Kopie v projektu se shodují s výstupy ImageGen podle SHA-256.

Na místním serveru v Chromu přes Playwright při šířkách 320 a 1366 px prošlo otevření galerie, odkrytí konce, průchod všemi pěti scénami s vybraným dabingem a kontrola úvodního obrázku v poslechovém náhledu. V galerii ani ve hře nebyl vodorovný přesah. Fyzický telefon a čtečka obrazovky nebyly součástí této kontroly.
