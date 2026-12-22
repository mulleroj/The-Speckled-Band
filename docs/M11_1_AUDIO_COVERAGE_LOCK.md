# M11.1 — Audio Coverage Lock

**Stav: AUTHOR APPROVED – AUDIO COVERAGE LOCKED**
**Datum rozhodnutí: 2026-10-20**

## Rozsah a zdroje

Autorsky schváleno budoucí zvukové pokrytí 123 příběhových momentů kapitol II–III. Toto schválení se týká pouze výběru textů k ozvučení, nikoli hlasu, modelu, TTS vstupu, generování nebo QA. Závazné zdroje: src/content/ch02.js, src/content/ch03.js a jejich skriptové zámky.

### SOURCE TEXT a TTS INPUT TEXT

- **SOURCE TEXT** je přesný autorsky uzamčený řetězec včetně slov, významové interpunkce a typografických uvozovek.
- **TTS INPUT TEXT** bude budoucí výrobní podoba. Po samostatném schválení lze odstranit pouze jednu vnější párovou typografickou uvozovku; vnitřní uvozovky, interpunkce, slova a výslovnost se nemění.
- TTS vstupy a dávky nejsou připraveny. Počet znaků SOURCE TEXT a skutečný počet předaných znaků modelu jsou různé metriky; 10 630 znaků SOURCE TEXT není odhadem kreditů.

## Součty

| Rozsah | Momentů | Znaků SOURCE TEXT |
|---|---:|---:|
| Chapter II | 53 | 4812 |
| Chapter III | 70 | 5818 |
| **Celkem** | **123** | **10630** |

Manifest zachovává 140 jedinečných původních Audio Moment ID; 17 položek je mimo schválené pokrytí. Čtyři alternativní repliky Chapter III jsou samostatné a mají Scene ID. Coverage, hlas, model, generování, lokální audio a poslechová QA jsou samostatné stavy. Tři existující Helen MP3 a metadata zůstávají zachovány. Výroba čeká na autorské schválení hlasů a samostatné povolení generování.

## Schválené momenty podle kapitoly a scény

### ch02.s01.hidden-bruises — The Hidden Bruises (16)

- ch02.s01.narration.s01Opening.01
- ch02.s01.holmes.02
- ch02.s01.helen.03
- ch02.s01.holmes.04
- ch02.s01.narration.s01Opening.05
- ch02.s01.holmes.06
- ch02.s01.helen.07
- ch02.s01.narration.s01Opening.08
- ch02.s01.holmes.09
- ch02.s01.narration.s01Opening.10
- ch02.s01.helen.11
- ch02.s01.holmes.01
- ch02.s01.helen.02
- ch02.s01.holmes.03
- ch02.s01.narration.s01AfterChoice.04
- ch02.s01.narration.s01Exit.01

### ch02.s02.difficult-puzzle — A Difficult Puzzle (8)

- ch02.s02.narration.s02Opening.01
- ch02.s02.holmes.02
- ch02.s02.watson.03
- ch02.s02.holmes.01
- ch02.s02.watson.02
- ch02.s02.holmes.03
- ch02.s02.narration.s02AfterAttempt.04
- ch02.s02.holmes.05

### ch02.s03.unwelcome-visitor — The Unwelcome Visitor (10)

- ch02.s03.narration.s03Opening.01
- ch02.s03.roylott.02
- ch02.s03.holmes.03
- ch02.s03.roylott.04
- ch02.s03.narration.s03Opening.05
- ch02.s03.holmes.06
- ch02.s03.roylott.07
- ch02.s03.narration.s03Opening.08
- ch02.s03.roylott.01
- ch02.s03.narration.s03AfterChoice.02

### ch02.s04.bent-poker — The Bent Poker (7)

- ch02.s04.narration.s04Opening.01
- ch02.s04.holmes.01
- ch02.s04.holmes.02
- ch02.s04.holmes.03
- ch02.s04.watson.04
- ch02.s04.holmes.05
- ch02.s04.narration.s04AfterAttempt.06

### ch02.s05.price-of-marriage — The Price of Marriage (7)

- ch02.s05.narration.s05Opening.01
- ch02.s05.holmes.02
- ch02.s05.watson.03
- ch02.s05.holmes.04
- ch02.s05.holmes.01
- ch02.s05.watson.02
- ch02.s05.holmes.03

### ch02.s06.journey-begins — The Journey Begins (5)

- ch02.s06.narration.s06Opening.01
- ch02.s06.holmes.02
- ch02.s06.watson.03
- ch02.s06.holmes.04
- ch02.s06.narration.s06Departure.01

### ch03.s01.arrival-leatherhead — Arrival at Leatherhead (6)

- ch03.s01.narration.arrival
- ch03.s01.narration.house
- ch03.s01.holmes.question
- ch03.s01.driver.confirm
- ch03.s01.narration.path
- ch03.s01.driver.path

### ch03.s02.old-manor — The Old Manor (12)

- ch03.s02.narration.meet
- ch03.s02.helen.welcome
- ch03.s02.holmes.report-threat
- ch03.s02.helen.realizes
- ch03.s02.holmes.safety
- ch03.s02.narration.exterior
- ch03.s02.holmes.repairs
- ch03.s02.helen.repairs
- ch03.s02.choice-group.helen-response.listen.watson
- ch03.s02.choice-group.helen-response.listen.helen-reply
- ch03.s02.choice-group.helen-response.stay-near.watson
- ch03.s02.choice-group.helen-response.stay-near.helen-reply

### ch03.s03.three-windows — The Three Windows (9)

- ch03.s03.narration.windows
- ch03.s03.holmes.map
- ch03.s03.helen.map
- ch03.s03.holmes.close-shutters
- ch03.s03.narration.shutter-test
- ch03.s03.holmes.shutter-result
- ch03.s03.holmes.corridor-question
- ch03.s03.helen.corridor
- ch03.s03.narration.entry

### ch03.s04.unusual-details — Unusual Details (10)

- ch03.s04.narration.room
- ch03.s04.holmes.rope-question
- ch03.s04.helen.rope-belief
- ch03.s04.holmes.ventilator-date-question
- ch03.s04.helen.ventilator-date
- ch03.s04.narration.rope-test
- ch03.s04.watson.no-bell
- ch03.s04.holmes.no-wire
- ch03.s04.holmes.identifies-opening
- ch03.s04.narration.question

### ch03.s05.roylott-room — Roylott's Room (20)

- ch03.s05.narration.enter
- ch03.s05.narration.safe
- ch03.s05.holmes.safe-question
- ch03.s05.helen.safe-report
- ch03.s05.holmes.safe-followup
- ch03.s05.helen.safe-memory
- ch03.s05.holmes.cat-in-safe
- ch03.s05.helen.cat-in-safe
- ch03.s05.holmes.milk-notice
- ch03.s05.narration.milk
- ch03.s05.helen.animals
- ch03.s05.holmes.chair-intro
- ch03.s05.narration.chair
- ch03.s05.holmes.chair-result
- ch03.s05.narration.chair-limit
- ch03.s05.holmes.notice-lash
- ch03.s05.narration.lash
- ch03.s05.holmes.ask-lash
- ch03.s05.watson.lash-answer
- ch03.s05.holmes.leave

### ch03.s06.before-nightfall — Before Nightfall (13)

- ch03.s06.narration.lawn
- ch03.s06.holmes.advice
- ch03.s06.helen.agrees
- ch03.s06.holmes.crown-question
- ch03.s06.helen.crown
- ch03.s06.holmes.window-visible-question
- ch03.s06.helen.window-visible
- ch03.s06.holmes.plan
- ch03.s06.helen.move
- ch03.s06.holmes.watch-plan
- ch03.s06.helen.ask-cause
- ch03.s06.holmes.withhold
- ch03.s06.narration.crown
