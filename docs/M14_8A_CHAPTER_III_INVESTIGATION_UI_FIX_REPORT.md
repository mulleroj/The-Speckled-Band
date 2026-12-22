# M14.8A – Chapter III investigation UI fix report

**Projekt:** The Speckled Band
**Datum:** 2026-10-26
**Stav Chapter III:** `planned`; běžná navigace ji nadále nezpřístupňuje.

## Rozsah

Tato oprava řeší autorské hlášení k průzkumu prostředí v produkčním rendereru S03–S05: velký či oříznutý obraz místnosti a obtížně dostupné hotspoty a detaily. Rozsah zahrnuje diagnostiku načítání stylů, obnovení responzivního obrazu a ověření myší, klávesnicí a dotykem. Jde o opravu již schváleného způsobu průzkumu, ne o nový herní mechanismus.

Zachovány zůstaly schválené texty, IDs scén, hotspotů a odpovědí, normalizované souřadnice, master ilustrace, grant eventy, audio ID, save-v3 kontrakt i vývojová podmínka Chapter III. Nebyly upraveny MP3, audio manifest, `state.js`, Evidence Board ani datový lock.

## Zjištěná příčina a oprava

`mountChapterThree()` vkládá komponentu `investigation-room.js`, ale její pravidla z `src/view/investigation-room.css` nebyla načtena. Produkční renderer přidává vlastní inline styly pouze pro rozvržení Chapter III. Bez stylesheetu místnosti proto chyběly pravidla pro rámeček v poměru 3:2, responsivní velikost obrazu, oříznutí omezené na rámeček, vrstvu hotspotů a ovládací cíle. Obrázek místnosti pak neměl layout komponenty, pro který byly jeho souřadnice schválené.

Do `<head>` v `index.html` byl připojen existující stylesheet. Jeho selektory jsou omezené na `.investigation-room`; veřejný registr a navigace kapitol se nemění. Oprava nepřidává nové cíle ani nemění geometrii či obsah hotspotů.

## Změněné soubory

- `index.html` – načtení existujícího stylesheetu vyšetřovací místnosti.
- `tests/m14-8a-investigation-layout.test.cjs` – nový produkční Chromium kontraktový test.
- `docs/M14_8A_CHAPTER_III_INVESTIGATION_UI_FIX_REPORT.md` – tento report.

Ostatní změněné a dosud nesledované soubory byly v pracovním stromu již před touto opravou. Jejich WIP zůstal zachován.

## Automatizovaná QA

### AUTOMATED PASS

- Cílený test `node --test tests/m14-8a-investigation-layout.test.cjs` – 1/1.
- Plná sada `npm test -- --test-concurrency=1` – 154/154; zahrnuje produkční průchod S01–S06, M10 S03–S05 kontrakty, restore, evidence, audio i regresi Chapter I/II.
- Produkční průzkumná komponenta ověřena na šířkách 390, 768, 1280 a 1920 CSS px v S03, S04 a S05. Obraz se zmenšuje pod přirozenou šířku masteru, rámeček zůstává 3:2, stránka ani místnost horizontálně nepřetékají a hotspoty zůstávají v obraze.
- Všechny dostupné hotspoty v každé scéně otevírají detail a ponechávají prostředí viditelné. Textový seznam nabízí stejné položky a otevírá detail. Každý hotspot zachovává cílovou plochu alespoň 44 × 44 px.
- Produkční test pokrývá myš, dotyk (`tap`) i klávesnici (Enter na textové alternativě).
- Reload rozehrané S05 obnovil místnost a nezměnil serializovaný save. Tím je potvrzeno, že obnova nevyvolala nové interakce ani změnu evidence.
- Plná sada zachovala stávající Chapter I/II, Evidence Board a nepřístupnost Chapter III v běžné hře.
- `git diff --check` – PASS, bez whitespace chyb v kontrolovaných sledovaných změnách.

Skutečný prohlížečový zoom (např. Ctrl+-) se v headless Chromium nepodařilo ovládat jako funkci browser UI; viewportové rozměry výše jsou skutečné Chromium viewporty, nikoli náhrada za manuální nastavení zoomu. Kontrola při browser zoomu zůstává otevřená. Automatizovaná kontrola neprokazuje fyzický poslech audia ani kontrolu screen readerem.

## Postup pro autorské ověření

1. Spusťte `open-chapter-three-production-author-qa.cmd`. Launcher používá loopback, `devProduction=ch03`, syntetický save s dokončenou Chapter II a oddělený nový profil prohlížeče. Původní uložené pozice autorky se nepoužijí ani nepřepíší. Lokální checklist je `previews/m14.8-ch03-production/author-qa.html`; launcher jej otevře vedle hry.
2. Projděte S01 a S02 a vstupte do S03. Otevřete všechna tři okna nejprve kliknutím do obrazu a potom přes textový seznam. Po každém návratu ověřte, že zůstává vidět celá fasáda a že detail nevyžaduje hledání mimo očekávanou oblast.
3. Stejným způsobem projděte dva cíle v S04 a dostupné cíle/jejich odemykání v S05. Zkuste myš, klávesnici a dotykové zařízení, pokud je k dispozici. Sledujte obraz při šířce okna a při běžném browser zoomu, který autorka používá.
4. Zaznamenejte, zda měřítko a crop působí přirozeně, zda odpovídá detail správnému objektu a zda je přechod mezi příběhem, obrazem a aktivitou srozumitelný. Poznámky lze zapsat do existujícího lokálního checklistu a exportovat do JSON; export nic automaticky neodesílá.
5. Po testu ukončete izolovanou relaci přes existující `stop-full-game-author-playtest.cmd`.

Přiložený podklad obsahoval text hlášení, nikoli obrazový soubor ani export původního QA záznamu. Přesné rozlišení a crop autorčiny původní obrazovky proto nebylo možné znovu vytvořit ani připojit srovnávací screenshot. Automatizovaná geometrie byla místo toho ověřena při čtyřech zaznamenaných šířkách.

## Stavy schválení

- **AUTOMATED PASS:** layout a interakční kontrakty prošly uvedenými automatizovanými testy.
- **MANUAL PENDING:** autorčino opakované ověření S03–S05, reálný browser zoom, skutečné zařízení a screen reader čekají na provedení.
- **AUTHOR APPROVED:** nebylo uděleno; v této práci nebyla získána odpověď autorky.

Původní autorský nález zůstává otevřený do potvrzení autorkou. Nalezeným technickým problémem bylo nezapojení stylesheetu; je opraven a automatizovaně ověřen. Není zde zaznamenáno žádné nové blokující chování, ale etapa 7 ani vydání nesmějí považovat tento nález za autorsky uzavřený.

## Datový lock a další krok

`docs/M10_4_2_CH03_DATA_CONTRACT_LOCK.md` byl již při zahájení úlohy změněný v pracovním stromu. Tato oprava jej neupravila. Aktuální SHA-256: `D2164ED0B41E58165567B8CA49AB6EB469B6379A64418BF302438C9FB06DB4C7`.

Před dalším rozhodnutím o aktivaci musí autorka potvrdit opravené prostředí a dokončit zbývající manuální kontroly. Chapter III zůstává `planned`; nebyla přidána do veřejné navigace. Nebyl proveden commit ani push.
