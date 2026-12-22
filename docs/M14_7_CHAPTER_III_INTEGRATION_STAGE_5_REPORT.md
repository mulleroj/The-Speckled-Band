# M14.7 — Chapter III production integration, stage 5

**Datum:** 26. 10. 2026
**Checkout:** `C:\Users\mulle\source\The-Speckled-Band`
**Výsledek:** etapu 5 jsem dokončil v rámci interní vývojové trasy. Chapter III zůstává `planned` a běžné navigaci nepřístupná.

## Schválený rozsah etapy 5

M14.1 etapa 5 zahrnuje bezpečný restart výhradně Chapter III, napojení sdíleného přehrávače na 70 schválených manifest položek, zachování schválených ilustrací a investigation masterů a cílené kontroly přístupnosti, dotyku a playback fallbacku. Restart má zachovat I/II historii; zrušení potvrzovacího dialogu nesmí zapisovat. Audio je volitelné a jeho chyba nesmí blokovat text ani postup. Etapa nepřidává assety ani nemění schválený scénář.

## Provedené změny

- `src/view/ch03-production-view.js` — interní renderer nabízí tlačítko `Restart Chapter III`. Po potvrzení vytvoří nový S01 checkpoint přes existující `createChapterThreeCheckpoint()` a `persistChapterThreeCheckpoint()`. Uloží jej jedním chapter-local zápisem, čímž nahradí jen `chapters.ch03`; save-v3 obálka, veřejný active chapter a historie I/II zůstávají zachované. Zrušení dialogu nevolá save API. Při úspěchu se zastaví audio, zobrazí S01 a fokus přejde na jeho nadpis. Při selhání zápisu se stávající běh zachová a zobrazí se chybová zpráva.
- Stejný renderer nadále používá sdílený audio player. Test nově svazuje všech 70 manifest ID, jejich scénové prefixy, schválené texty a MP3 cesty s Chapter III daty. Chromium simuluje odmítnuté přehrání a ověřuje, že text zůstane dostupný. Audio se při přechodu i restartu zastavuje.
- `tests/m14-6-stage4-production.test.cjs` — rozšířeno o manifest kontrakt, simulovaný playback error, klávesnicové zrušení restartu bez zápisu, potvrzený restart pouze III, zachování I/II a reload bez nových grantů.
- `docs/M14_7_CHAPTER_III_INTEGRATION_STAGE_5_REPORT.md` — tento report.

Změny M14.7 se nedotkly `state.js`, save-v3 schématu, manifestu audia, MP3, schváleného datového locku ani scénáře. Stávající rozsáhlý WIP ve stromu byl zachován. Žádný commit ani push nebyl proveden.

## Ověření

- Cílené testy `tests/m14-6-stage4-production.test.cjs`, `tests/audio-runtime.test.cjs`, `tests/ch03-data-contracts.test.cjs`: **13/13 PASS**. Obsahují Chromium cestu šesti scén, grantů, Case File, resume, resetu, audio fallbacku, loopback/Chapter II gate a HTTP smoke pro 123 audio cest.
- `npm test -- --test-concurrency=1`: **149/149 PASS**. Zahrnuto: Chapter I/II regrese, původní v3 migrace a checkpointy, Chromium journey I → II → interní III, šest scén, všech sedm grantů a deduplikace, S03–S05 restore, Evidence Board, audio manifest/MP3 HTTP odpovědi a izolovaná autorská preview s keyboard/touch/reduced-motion kontrolami.
- `git diff --check`: **PASS**. Git vypsal pouze standardní upozornění na LF/CRLF u existujících pozměněných souborů.
- Automatizované audio kontroly ověřují mapování, HTTP dostupnost a simulovanou chybu přehrávání. **Fyzický poslech nebyl proveden.**

## Kompatibilita, evidence a odemykání

Save-v3 API ani migrace nebyly změněny. Testovací Chromium fixture i stávající kontrakty ověřují starší save-v3, obnovu již rozehrané III a zachování historie I/II. Restart vytvoří čistý lokální checkpoint; následný reload znovu obnoví S01 bez nových evidence eventů. Evidence granty nadále vznikají výhradně přes schválené události, při zdrojovém story bloku; manifest ani restart nepřidávají granty. Evidence Board zachovává schválené názvy, štítky a historii.

Aktuální `src/content/case.js` ponechává Chapter III jako `planned`, s `entrySceneId: null` a prázdným `sceneIds`. Kontroly ověřují interní přístup pouze na loopbacku s vývojovým parametrem a dokončenou Chapter II; běžná navigace Chapter III neobsahuje. Samotný checkpoint kapitolu neodemkne.

## Blokátory a etapa 6

Nový implementační blokátor nezůstal. Etapa 6 může pokračovat autorskou integrační QA: souvislý ruční playtest, fyzický poslech, screen reader, keyboard/touch a kontrola viewportů/cropů, včetně zaznamenání otevřených autorských review. Automatizace neprokazuje poslech ani autorské potvrzení. Chapter III zůstává vypnutá; aktivace, commit, push ani publikace nejsou součástí tohoto výsledku.
