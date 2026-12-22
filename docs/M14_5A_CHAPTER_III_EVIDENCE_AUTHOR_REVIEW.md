# M14.5A — Chapter III: autorské posouzení důkazních záznamů

**Účel:** Podklad k výslovnému autorskému rozhodnutí o zobrazovaných názvech a štítcích sedmi důkazů. Nic z návrhů v tomto dokumentu není schváleno k použití v produkčním registru.

## Jak číst tabulku

- **Uzamčeno** označuje údaje potvrzené schváleným scénářem a datovým lockem: ID, neutrální text důkazu, zdrojový story blok, scénu a událost udělení.
- **Preview označení** popisuje jen text, který dnes vykresluje vývojové preview. `sourceClassifications` jsou podle datového locku metadata, nikoli schválené hráčské štítky.
- **Návrh** je nezávazný návrh anglického názvu a hráčského štítku. Není součástí scénáře ani datového locku a nesmí být převzat do runtime bez rozhodnutí autorky.
- Uzamčený neutrální popis důkazu není samostatný schválený název karty. Žádný z těchto sedmi záznamů nemá v podkladech samostatný schválený název.

## Sedm důkazních záznamů

| Interní ID | Scéna / původ | Přesný schválený text zdrojového bloku | Podmínka získání | Přesný uzamčený text záznamu | Současné preview označení | Samostatný schválený název | Návrh názvu (EN) | Typ podle zdroje / návrh štítku (EN) | Provenience | Souhlas |
|---|---|---|---|---|---|---|---|---|---|---|
| `bedroom-windows` | S03 `ch03.s03.three-windows` | **Watson · `ch03.s03.narration.windows`:** “Holmes walked slowly along the lawn and studied the windows. Helen showed him the three rooms.” | Po vyprávění pohledu na okna; nezávisí na průzkumu hotspotu ani odpovědi. Událost `ch03.s03.event.windows`. | “Three bedroom windows face the lawn.” | `Watson's observation` | Žádný. | **The Lawn-Facing Windows** | Význam uzamčen jako přímé Watsonovo pozorování. Návrh štítku: **Observation**. | Watson přímo zaznamená tři okna ložnic obrácená k trávníku; S03, zdroj `ch03.s03.narration.windows`. | ID, text, zdroj, typ důkazu a událost jsou uzamčeny. Samostatný název a jeho použití jako štítku ne. |
| `room-order-report` | S03 `ch03.s03.three-windows` | **Helen · `ch03.s03.helen.map`:** “Exactly. I sleep in the middle room now.” Předchozí otázka Holmese stanoví pořadí místností od hlavního domu. | Až Helen potvrdí pořadí místností. Událost `ch03.s03.event.room-order`; samostatně od pozorování oken. | “Helen identifies the room order from the main house outward: Dr Roylott, Julia, Helen's former room.” | `Helen's testimony` | Žádný. | **Helen's Room Order** | Význam uzamčen jako Helenino svědectví. Návrh štítku: **Helen's testimony**. | Helenino potvrzení odkazuje na pořadí, které načrtl Holmes; S03, `ch03.s03.helen.map`. Jde o výpověď, ne Watsonovo přímé pozorování. | ID, text, zdroj, svědecká provenience a událost jsou uzamčeny. Samostatný název ne; hráčský štítek je nutno potvrdit. |
| `julia-room-shutters` | S03 `ch03.s03.three-windows` | **Holmes · `ch03.s03.holmes.shutter-result`:** “I cannot force them. There is no gap for a knife. These hinges are solid iron, fixed firmly in the stone.” Předchozí Watsonův blok popisuje provedený test. | Po dokončení a oznámení Holmesova testu okenic. Událost `ch03.s03.event.shutter-test`. Záznam netvrdí, že byly nemožné všechny cesty. | “Holmes tests the closed shutters and cannot force them. Their iron hinges are fixed firmly in the stone.” | `Holmes's test` | Žádný. | **The Shutter Test** | Význam uzamčen jako Holmesův test. Návrh štítku: **Holmes's test**. | Holmes testuje zavřené okenice; S03, `ch03.s03.holmes.shutter-result`, po Watsonově popisu testu `ch03.s03.narration.shutter-test`. Výsledek neuzavírá jiné možné cesty. | ID, text, test a omezení tvrzení jsou uzamčeny. Samostatný název ani hráčský štítek Holmesova testu schválen není. |
| `julia-room-bell-rope` | S04 `ch03.s04.unusual-details` | **Holmes · `ch03.s04.holmes.no-wire`:** “It is not attached to any wire. See? It is fixed to a hook just above this opening.” Předchozí blok: **Watson · `ch03.s04.narration.rope-test`:** “Holmes took the rope and pulled it firmly.” | Po Holmesově tahu za lano a potvrzení, že není připojeno k drátu. Událost `ch03.s04.event.rope-test`. Helenino přesvědčení a datace zůstávají jí připsané. | “A bell rope hangs beside the bed. Holmes pulls it and finds it is not attached to a wire.” | `Watson's observation / Holmes's test` | Žádný. | **The Bell Rope** | Uzamčený obsah kombinuje viditelné lano a Holmesův test. Návrh štítku: **Observation and Holmes's test**. | Pozorování lana spolu s výsledkem testu; S04, `ch03.s04.holmes.no-wire`, navazuje na tah popsaný v `ch03.s04.narration.rope-test`. Helenino tvrzení, že lano volá hospodyni, není ověřeným faktem. | ID, kombinovaný obsah, zdrojové rozlišení a událost jsou uzamčeny. Samostatný název a přesný kombinovaný štítek ne. |
| `julia-room-ventilator` | S04 `ch03.s04.unusual-details` | **Holmes · `ch03.s04.holmes.identifies-opening`:** “This small ventilator opens into another room. It is a curious place for one.” | Po Holmesově identifikaci, kam otvor vede. Událost `ch03.s04.event.identify-opening`. Helenina datace přibližně před dvěma lety zůstává samostatnou výpovědí. | “A small opening above the rope leads into another room, as Holmes shows us.” | `Watson's observation / Holmes's identification` | Žádný. | **The Small Ventilator** | Uzamčený obsah kombinuje viditelný otvor a Holmesovu identifikaci. Návrh štítku: **Observation and Holmes's identification**. | Malý otvor nad lanem a Holmesovo určení, že vede do jiné místnosti; S04, `ch03.s04.holmes.identifies-opening`. Helenina datace není součástí této karty. | ID, popis, provenience a událost jsou uzamčeny. Samostatný název a přesný kombinovaný štítek ne. |
| `roylott-room-milk-saucer` | S05 `ch03.s05.roylott-room` | **Watson · `ch03.s05.narration.milk`:** “Holmes lifted a small saucer of milk from the top of the safe.” | Po vyprávění okamžiku, kdy Holmes zvedá misku ze sejfu. Událost `ch03.s05.event.milk`. Helenino následné sdělení o zvířatech není součástí důkazu. | “A small saucer of milk stands on the iron safe.” | `Watson's observation` | Žádný. | **The Saucer of Milk** | Význam uzamčen jako přímé Watsonovo pozorování. Návrh štítku: **Observation**. | Viditelná miska mléka na železném sejfu v Roylottově pokoji; S05, `ch03.s05.narration.milk`. Záznam neurčuje, kdo ji použil. | ID, neutrální popis, přímé pozorování a událost jsou uzamčeny. Samostatný název a jeho použití jako štítku ne. |
| `roylott-room-looped-lash` | S05 `ch03.s05.roylott-room` | **Watson · `ch03.s05.narration.lash`:** “A small dog-lash hung from the corner of the bed. Its end was curled and tied into a loop of whip-cord.” | Po popisu viditelného biče a smyčky. Událost `ch03.s05.event.lash`. Účel předmětu zůstává neznámý. | “A small dog-lash hangs from the bed. Its end is curled and tied into a loop.” | `Watson's observation` | Žádný. | **The Looped Lash** | Význam uzamčen jako přímé Watsonovo pozorování. Návrh štítku: **Observation**. | Viditelný dog-lash u postele a jeho svázaný konec; S05, `ch03.s05.narration.lash`. Účel ani role předmětu se nevyvozují. | ID, neutrální popis, přímé pozorování, omezení významu a událost jsou uzamčeny. Samostatný název a jeho použití jako štítku ne. |

### Poznámky k přesnosti

1. „Přesný schválený text zdrojového bloku“ je původní narativní řádek, po jehož vykreslení se podle kontraktu uplatní událost. „Uzamčený text záznamu“ je samostatný přesný neutrální popis určený pro evidenci. Jde o dvě různé věci.
2. U `bedroom-windows` zdrojový blok říká, že Holmes studoval okna a Helen ukázala tři místnosti; samotný záznamový popis shrnuje schválenou Watsonovu přímou observaci. Získání není závislé na přesném kliknutí na obrázek.
3. Název scény **The Three Windows**, případně názvy scén **Unusual Details** a **Roylott's Room**, jsou schválené názvy scén; nejsou schválenými názvy jednotlivých důkazních karet.
4. V preview je označení vytvořeno z prvků `sourceClassifications`. Zejména u `julia-room-bell-rope` a `julia-room-ventilator` preview vypisuje dvě provenienční složky. To nedokládá souhlas s jejich použitím jako produkční UI štítků.
5. Všech sedm událostí je typu `after-story-event`. Samotná odpověď, skip, otevření hotspotu, průzkumná odpověď ani přehrání audia důkaz neudělují.

## Samostatná autorská rozhodnutí

Označení voleb je u všech řádků prázdné. Zaškrtnutí je určeno autorce; předvybraná volba není navržena.

| Evidence ID | Název: schvaluji navržený název | Název: požaduji úpravu | Název: ponechat současné schválené označení | Typ/štítek: schvaluji návrh | Typ/štítek: požaduji úpravu | Typ/štítek: ponechat současné schválené označení |
|---|---|---|---|---|---|---|
| `bedroom-windows` | [ ] | [ ] | [ ]* | [ ] | [ ] | [ ]* |
| `room-order-report` | [ ] | [ ] | [ ]* | [ ] | [ ] | [ ]* |
| `julia-room-shutters` | [ ] | [ ] | [ ]* | [ ] | [ ] | [ ]* |
| `julia-room-bell-rope` | [ ] | [ ] | [ ]* | [ ] | [ ] | [ ]* |
| `julia-room-ventilator` | [ ] | [ ] | [ ]* | [ ] | [ ] | [ ]* |
| `roylott-room-milk-saucer` | [ ] | [ ] | [ ]* | [ ] | [ ] | [ ]* |
| `roylott-room-looped-lash` | [ ] | [ ] | [ ]* | [ ] | [ ] | [ ]* |

\* Podklady neobsahují samostatný schválený název žádné karty ani schválený hráčský štítek Chapter III. Pokud autorka zvolí „ponechat současné schválené označení“, u názvu to proto znamená **nepřidávat nový název a ponechat samostatný uzamčený neutrální popis**; u typu/štítku to znamená **nepřidávat nový hráčský štítek a zachovat uzamčenou provenienci v interních datech**. Nejde o potvrzení preview označení.

### Pole pro úpravy a rozhodnutí

| Evidence ID | Úprava navrženého názvu (EN) | Úprava hráčského štítku (EN) | Poznámka / rozhodnutí autorky |
|---|---|---|---|
| `bedroom-windows` |  |  |  |
| `room-order-report` |  |  |  |
| `julia-room-shutters` |  |  |  |
| `julia-room-bell-rope` |  |  |  |
| `julia-room-ventilator` |  |  |  |
| `roylott-room-milk-saucer` |  |  |  |
| `roylott-room-looped-lash` |  |  |  |

**Autorské rozhodnutí:** ________________________________
**Datum:** ____________________

## Co je uzamčeno a co vyžaduje rozhodnutí

### Uzamčeno pro všech sedm položek

- Interní ID, kapitola a scéna původu.
- Přesný neutrální text důkazu uvedený v `docs/chapters/ch03/EVIDENCE_PLAN.md`.
- Zdrojový story block ID, přesný schválený text tohoto bloku, grant event ID a podmínka `after-story-event`.
- Rozlišení přímého pozorování, Heleniny výpovědi, Holmesova testu a Holmesovy identifikace jako provenienční významy; limity toho, co záznam tvrdí.
- Zákaz udělit kartu pouze za odpověď, skip, hotspot nebo audio.

### Vyžaduje autorské rozhodnutí

- **Samostatný zobrazovaný název:** všech sedm položek — žádný samostatný název karty zatím schválen není. Návrhy jsou v tabulce nezávazné.
- **Hráčské typové/provenienční štítky:** všech sedm položek — uzamčena je sémantická provenience, nikoli přesné produkční UI označení. Zvlášť je třeba rozhodnout, jak označit Holmesův test u `julia-room-shutters`, kombinovaný záznam `julia-room-bell-rope` a Holmesovu identifikaci u `julia-room-ventilator`.
- **Možnost ponechat bez nového názvu/štítku:** u každé položky lze výslovně rozhodnout ponechat pouze uzamčený neutrální popis a interní provenienci, bez nového hráčského označení. Tato možnost není předem zvolena.

Tento dokument nepřidává názvy ani štítky do obsahu či produkčního registru a sám o sobě neautorizuje implementaci, změnu save-v3, úpravu Evidence Board ani aktivaci Chapter III.

## Následné autorské rozhodnutí — 25. 10. 2026

Autorka následně výslovně schválila všech sedm původně navržených dvojic názvů a hráčských štítků. Níže uvedená tabulka zaznamenává schválené hodnoty; původní návrhy, prázdný formulář revize i jeho tehdejší stav zůstávají výše zachovány jako historie. Autoritativní datový lock byl doplněn v [M10_4_2_CH03_DATA_CONTRACT_LOCK.md](M10_4_2_CH03_DATA_CONTRACT_LOCK.md). Rozsah souhlasu se týká pouze zobrazovaných názvů a štítků a nemění význam, provenienci, zdrojové bloky ani události udělení.

| Evidence ID | Schválený zobrazovaný název (EN) | Schválený hráčský štítek (EN) | Rozhodnutí |
|---|---|---|---|
| `bedroom-windows` | The Lawn-Facing Windows | Observation | Schváleno autorkou, 25. 10. 2026 |
| `room-order-report` | Helen's Room Order | Testimony | Schváleno autorkou, 25. 10. 2026 |
| `julia-room-shutters` | The Shutter Test | Holmes's Test | Schváleno autorkou, 25. 10. 2026 |
| `julia-room-bell-rope` | The Bell Rope | Observation & Test | Schváleno autorkou, 25. 10. 2026 |
| `julia-room-ventilator` | The Small Ventilator | Observation & Identification | Schváleno autorkou, 25. 10. 2026 |
| `roylott-room-milk-saucer` | The Saucer of Milk | Observation | Schváleno autorkou, 25. 10. 2026 |
| `roylott-room-looped-lash` | The Looped Lash | Observation | Schváleno autorkou, 25. 10. 2026 |
