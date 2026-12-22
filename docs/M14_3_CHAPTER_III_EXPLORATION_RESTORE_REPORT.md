# M14.3 — Obnova průzkumných aktivit S03–S05

**Projekt:** The Speckled Band
**Rozsah:** stabilní identifikace odpovědí a minimální view-level restore kontrakt pro komponentu průzkumné místnosti.
**Stav Chapter III:** izolované developer preview; `planned`, nepřístupná v běžném toku hry.

## Výchozí technický problém

`mountInvestigationRoom()` udržovala prozkoumané cíle, odpovědi a zpětnou vazbu jen v lokálních `Set`/`Map` instancích. Při přepnutí fáze nebo novém vykreslení se tento stav ztratil. Výstup komponenty poskytoval pouze seznam prozkoumaných hotspotů, zodpovězených hlavních hotspotů a aktivní výběr; nešlo jím rekonstruovat navštívené sekundární kroky ani zvolenou odpověď.

Hotspot odpovědi v S03, S04 a S05 obsahovaly text a příznak správnosti, ale žádné ID volby. Ukládání indexu tlačítka by bylo citlivé na pořadí a změny pořadí vykreslení.

## Provedený návrh

### Stabilní ID

- Každá odpověď hotspotů S03–S05 nyní nese explicitní ID ve tvaru `ch03.s0N.hotspot.<interakce>.<význam>`. Identita vychází ze scény, hotspotu a významu odpovědi; nezávisí na pořadí, náhodě ani čase.
- Hlavní a sekundární otázku jednoznačně rozlišuje stabilní klíč interakce `<hotspotId>::main|secondary`.
- Pro staré obecné callers komponenty, které zatím nemají explicitní choice ID, je zachován deterministický fallback odvozený z přesného textového štítku. Kolize nebo neplatné/duplicitní ID komponenta odmítne při mountu. S03–S05 tento fallback nepoužívají.
- ID nezměnila štítky, odpovědi, správnost, zpětnou vazbu, pořadí příběhu ani události důkazů.

### Restore API

`mountInvestigationRoom(root, { ..., initialState })` přijímá volitelný stav verze 1 a vrací `getState()` se stejným kontraktem:

```json
{
  "version": 1,
  "exploredIds": ["iron-safe", "milk-saucer"],
  "responses": [
    { "interactionId": "iron-safe::main", "choiceId": "ch03.s05.hotspot.iron-safe.helen-remembers-papers" }
  ]
}
```

Restore filtruje hotspoty, progress IDs, interakce a volby podle právě předaných definic; neznámé položky, chybné záznamy a neznámá verze jsou bezpečně ignorovány. Odpověď obnoví jako dokončený krok, označí její položku jako prozkoumanou a připraví zvolenou odpověď i odpovídající feedback při otevření detailu. Sekundární akce zůstává přístupná až po otevření rodičovského hotspotu, stejně jako před obnovou. Neobnovuje se dočasný výběr, otevřený modal ani focus.

Pouhé načtení/obnovení nevykonává click handlery, story bloky, callbacky ani granty důkazů. Komponenta zůstává bez závislosti na storage, save-v3, Evidence Board a produkčním game state. Volající nadále rozhoduje, která sada hotspotů/fáze je platná; komponenta sama neobnovuje vnější S05 `phaseIndex` ani pozici příběhového checkpointu.

## Změněné soubory

- `src/view/investigation-room.js` — validovaný `initialState`, `getState()`, ukládání odpovědí podle stabilních choice IDs a obnovení UI/progress stavu.
- `src/view/ch03-view.js` — explicitní stabilní choice IDs pro hotspoty S03–S05. Soubor byl již před M14.3 existujícím untracked Chapter III preview WIP; jeho existující obsah a preview tok byly zachovány.
- `tests/investigation-room-restore.test.cjs` — Chromium testy nové, částečné a plně zodpovězené místnosti, opětovného mountu, stabilního ID, sekundárního kroku, chybných/neúplných hodnot a nulového spuštění důkazních značek.
- `tests/ch03-s05.test.cjs` — kontrola unikátních a stabilních ID odpovědí v S03–S05.
- `docs/M14_3_CHAPTER_III_EXPLORATION_RESTORE_REPORT.md` — tento report.

Produkční `src/engine/state.js`, `src/content/evidence.js`, Evidence Board, registr kapitol, navigace, preview evidence dispatch, audio soubory/manifest, scénář a vizuály nebyly změněny.

## Testy a ověření

- Nové a rozšířené cílené Chromium kontroly: **10/10 PASS**.
- `npm test -- --test-concurrency=1` na finálním pracovním stromu: **136/136 PASS**. Zahrnuje plné Chapter I/II regrese, všechna S01–S06 preview ověření, M10.1–M10.3 investigation prototypy, save-v3/M14.2 kontrakty, 123 MP3 HTTP cest a Chromium journey přes I → II → developer preview.
- Předchozí sandboxový pokus skončil 133/136 kvůli loopback `EACCES`/`ERR_NETWORK_ACCESS_DENIED` a timeoutu launcheru PowerShellu. Opakování s jednorázovým loopback oprávněním proběhlo celé a prošlo; žádný neprošlý test nezůstává.
- `git diff --check`: ověřeno po úpravách; Git vypisuje pouze upozornění na konverzi LF/CRLF u již změněných souborů, nikoli chybu whitespace. (Untracked soubory Git do tohoto příkazu nezahrnuje.)

Testy běží s kontrolovanými audio mocky; nešlo o fyzický poslech.

## Kompatibilita a hranice M14.1

Tento výsledek navazuje na M14.1/M14.2 bez změny uložených her: žádná data se nezapisují ani nemigrují a starší callers mohou dál volat komponentu bez `initialState`. Komponenta zůstává dočasnou průzkumnou vrstvou. M14.1 etapa 2 stále vyžaduje samostatně schválenou implementaci save-v3 a přesná pravidla pro chapter snapshot, oprávněný phase/story checkpoint a resume. Produkční evidence a Case File zůstávají etapou 3; routing, aktivace a odemykání nebyly zahájeny.

## Zbývající blokátory a další etapa

- View API nyní umí obnovit stav pouze z validního snapshotu předaného volajícím; zatím není žádný caller, který by jej ukládal a obnovoval přes reload.
- Pro S05 musí budoucí chapter-level checkpoint uložit i oprávněnou fázi/story hranici a odpovídající množinu dostupných interakcí. Restore komponenty nepovoluje přeskočit fázi ani pozdější hotspoty.
- Před změnou save-v3, produkčních důkazů nebo navigace je nutné dodržet samostatné schválení a pořadí etap z M14.1. Chapter III zůstává `planned` a běžnému hráči nedostupná.

M14.3 řeší technický předpoklad stabilních ID a obnovitelného lokálního průzkumného stavu. **Etapa 2 M14.1 není implementována ani automaticky autorizována.** Bez commitu a pushnutí.
