# Chapter III — Visual Production Plan M09.3

**Status:** S01–S06 AUTHOR APPROVED – VISUAL LOCKED (S06 approved 2026-10-15); the S03 occupied-wing facade, S04 Julia's Room Interior, and S05 Roylott's Room Interior remain separately approved location masters.
**Script authority:** `SCRIPT_DRAFT.md`, `SCENE_MAP.md`, `SOURCE_FIDELITY.md`, and `INTERACTION_DESIGN.md` are read-only inputs; Chapter III is AUTHOR APPROVED – SCRIPT LOCKED.
**Workflow for every image:** DRAFT → AUTHOR VISUAL REVIEW → AUTHOR APPROVED → ASSET LOCK.
**Scope:** six scene briefs; S01–S06 scene illustrations are approved and individually locked; S03 has a separate facade architecture master; S04 and S05 have separate no-character interior masters for exploration. No runtime, hotspot, save, Chapter I/II, or locked-script changes.

## Approved references and current gaps

The twelve Chapter I–II scene illustrations are listed with their individual LOCKs and PNG hashes in `docs/M05_SCENE_IMAGE_COVERAGE.md`; each is an approved 1536 × 1024 PNG. The six Chapter I PNGs are `ch01-entry.room-that-waits`, `ch01-s02.sudden-awakening`, `ch01-s03.first-observations`, `ch01-deduction.first-deduction`, `ch01-testimony.helen-lifts-veil`, and `ch01-closing.silent-reaction`. The six Chapter II PNGs are `ch02-s01.hidden-bruises`, `ch02-s02.difficult-puzzle`, `ch02-s03.unwelcome-visitor`, `ch02-s04.holmes-straightens-poker`, `ch02-s05.price-of-marriage`, and `ch02-s06.journey-begins`. All are in `assets/visual/variants/scenes/`; see the coverage table for exact paths and matching LOCKs. `scene.series.baker-street-cases.consultation-group__v01__approved.png` is an additional approved series scene, not part of those 12.

Approved character masters, each with its own identity LOCK, are:

- Holmes: `assets/visual/masters/characters/holmes/char.series.baker-street-cases.holmes.master__v01__approved.png` — `docs/M05_2_SHERLOCK_LOCK.md`.
- Watson: `assets/visual/masters/characters/watson/char.series.baker-street-cases.watson.master__v01__approved.png` — `docs/M05_2_WATSON_LOCK.md`.
- Helen: `assets/visual/masters/characters/helen/char.series.baker-street-cases.helen.master__v01__approved.png` — `docs/M05_2_HELEN_LOCK.md`.
- Roylott: `assets/visual/masters/characters/roylott/char.case01.roylott.master__v01__approved.png` — `docs/M05_2_ROYLOTT_LOCK.md`.

The approved location references include the unrelated 221B sitting-room master (`assets/visual/masters/locations/baker-street-221b/loc.series.baker-street-cases.221b-sitting-room.master__v01__approved.png`), the occupied-wing facade architecture master (`assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png`; `docs/M09_3A_STOKE_MORAN_OCCUPIED_WING_ARCHITECTURE_MASTER_LOCK.md`), Julia's room interior master (`assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png`; `docs/M09_4A_JULIAS_ROOM_INTERIOR_MASTER_LOCK.md`), and Roylott's room interior master (`assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png`; `docs/M09_5A_ROYLOTTS_ROOM_INTERIOR_MASTER_LOCK.md`). There is **no approved Leatherhead/Surrey master or complete Stoke Moran location master**; the individual room masters do not establish a complete floor plan. M05 location guidance is in `docs/M05_LOCATION_BIBLE.md`; the shared rendering and crop rules are in `docs/M05_VISUAL_BIBLE.md` and `docs/M05_LOCK.md`.

## Shared production direction

Use the approved color Victorian book-illustration style: restrained muted painterly pigments; cultivated greens, warm brown-greys, cream and ivory, charcoal/ink shadows, small restrained burgundy accents; natural gentle skin tones; literary line and selective cross-hatching. Match the approved Chapter I–II scene PNGs, especially the Chapter II journey image for S01. Keep the art naturalistic, readable and calm. No monochrome/sepia-only filter, photorealism, film-still lighting, horror treatment, panel borders, legible incidental text, watermark, or decorative clue symbolism.

Target landscape 3:2, 1536 × 1024 where the generator supports it. Compose for the existing `#visualStage` with a clear central focal action, low-detail lower-left title area and low-detail top label/clock area. Keep faces and scene-critical objects inside a crop-safe central area; allow center cropping at narrow widths. Scene PNG conventions use `scene.case01.ch03-sNN.<slug>__v01__draft.png` until approved and locked. Names below are proposals, not manifest entries.

## Scene briefs

### S01 — Arrival at Leatherhead

**Scene ID:** `ch03.s01.arrival-leatherhead`
**Approved file:** `scene.case01.ch03-s01.arrival-leatherhead__v01__approved.png` (`assets/visual/variants/scenes/stoke-moran/`)
**Status:** AUTHOR APPROVED – VISUAL LOCKED, 2026-10-14; see `docs/M09_1_CH03_S01_ARRIVAL_LEATHERHEAD_VISUAL_LOCK.md`.
**Approved references:** Holmes master; Watson master; Chapter II journey scene `assets/visual/variants/scenes/waterloo-station/scene.case01.ch02-s06.journey-begins__v01__approved.png` (direct style and travel continuity reference).
**Required:** Holmes and Watson together in a small horse-drawn trap on a quiet Surrey lane; bright spring air; open fields rising toward trees; a small gray roof and gables glimpsed between branches; restrained thoughtful travel beat. Driver may be present.
**Composition:** medium-wide, eye-level landscape; recognizable pair and trap near center, distant house small in upper middle distance; reserve lower-left heading and top overlay areas.
**Forbidden:** Helen (she is met later on foot near Stoke Moran), train/platform, arrival station, detailed manor investigation, nighttime plan/signal, snake or any solution cue. No text.
**Future optional target:** “Look across the fields” — a broad field/distant-house region, not a tiny clue; no choice, quiz, or evidence implication. Hotspots are not implemented by this plan.
**English production prompt (retained brief; the lock applies to the supplied PNG):**

> Create one 3:2 landscape scene illustration for an interactive literary game, Chapter III S01, `ch03.s01.arrival-leatherhead`, targeting 1536 × 1024 px where supported. Use the supplied approved Sherlock Holmes Master v01 and Dr John Watson Master v01 as binding identity references: preserve their exact recognizable faces, age impressions, hair, moustache, proportions, and approved Victorian clothing. Use the supplied approved Chapter II journey illustration as the direct reference for rendering, muted color, painterly texture, linework, and character continuity. Depict only Holmes and Watson seated together in a small late-Victorian horse-drawn trap travelling along a quiet Surrey lane in bright spring daylight; the driver may sit ahead. The fields rise gently toward a group of trees, with only a small gray roof and gables of an old house partly visible between branches in the distance. Holmes is silent and thoughtful; Watson follows his subtle indication toward the view. Medium-wide eye-level composition, clear readable silhouettes near the central safe area, house small and subdued in the upper middle distance. Leave the lower-left title zone and top label/clock zone quiet and low-detail; keep essential forms safe under center cropping. Render as an original color Victorian book illustration: restrained cultivated greens, warm brown-greys, cream and ivory, natural skin tones, literary line and selective fine cross-hatching. No monochrome or sepia-only treatment, photorealism, film-still look, horror, text, watermark, borders, or speech balloons. Helen must not appear. Show no station, railway, animal, night-watch plan, lamp signal, investigation, snake, reptile motif, or visual hint of the solution. The proposed generated result would be a draft for author review; the approved asset is the separately supplied PNG recorded in the S01 approval record below.

### S02 — The Old Manor

**Scene ID:** `ch03.s02.old-manor`
**Approved file:** `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s02.old-manor__v01__approved.png`
**Author status:** AUTHOR APPROVED – VISUAL LOCKED, 2026-10-14; see `docs/M09_3B_CH03_S02_OLD_MANOR_VISUAL_LOCK.md`.
**Approved references:** Holmes, Watson, and Helen character masters; Chapter I–II scene PNGs for overall style; the separately approved Stoke Moran occupied-wing facade architecture master for continuity. See the S02 lock for source provenance and scope.
**Required:** Helen meets the two visitors; gray stone manor with high center and curved wings; broken/boarded wing with part of roof fallen; comparatively newer inhabited right block; lawn and scaffold on an end wall. Keep observed scaffold distinct from Helen's belief about repairs.
**Composition:** calm three-person medium-wide foreground group with the manor legible behind; scaffold visible but not theatrically highlighted; preserve title overlay.
**Forbidden:** completed night-watch plan, signal lamp, room-order labels, solution clues, animals, gothic castle distortion, or visual proof that repairs were a pretext.
**Future optional targets:** scaffold/end wall and broad facade for observation only; no hotspot implementation.

**English production prompt:**

> Create one 3:2 landscape color Victorian book illustration for `ch03.s02.old-manor`. Use the approved Holmes, Watson, and Helen Master v01 PNGs as binding identity references and the approved Chapter I–II scene PNGs as style references. On a calm spring afternoon, Helen Stoner meets Holmes and Watson on the lawn before they inspect the rooms. Behind them show a plausible gray stone country manor: a high central part with two curved wings, one visibly broken and boarded with part of its roof fallen, a comparatively newer inhabited right-hand block, and scaffolding against an end wall. Keep these architectural relationships clear without inventing a floor plan. The three people are readable, dignified, and naturally posed; the scaffold is visible as an observation, while Helen's explanation remains dialogue and is not visually asserted as fact. Muted painterly greens, warm gray-browns, cream, charcoal and natural skin tones; literary line and restrained cross-hatching. Compose for a central crop with quiet lower-left title and top overlay zones. No completed night-watch plan, lamp signal, room labels, animals, snake or reptile motifs, solution clues, gothic exaggeration, text, watermark, or panel borders. Draft for author review only.

**Historical prompt status (2026-10-14):** This original generation brief remains unchanged; its resulting illustration is now AUTHOR APPROVED – VISUAL LOCKED. See [S02 VISUAL LOCK](../../M09_3B_CH03_S02_OLD_MANOR_VISUAL_LOCK.md).

**Architectural continuity review (2026-10-14):** S02's central high block, damaged left wing, and newer occupied right wing are visually distinct. The right wing's ground-level facade is substantially screened by the foreground figures, so S02 alone does not establish exact window positions. The approved S03 scene shows the same occupied wing more closely, retaining the main-block connection at left, scaffolded outer end at right, and the three-window room sequence. The author confirmed that the continuity condition is met; S02 is now separately AUTHOR APPROVED – VISUAL LOCKED. Neither scene alters the architecture master.

### S03 — The Three Windows

**Scene ID:** `ch03.s03.three-windows`
**Approved file:** `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s03.three-windows__v01__approved.png`
**Status:** AUTHOR APPROVED – VISUAL LOCKED, 2026-10-14; see `docs/M09_3B_CH03_S03_THREE_WINDOWS_VISUAL_LOCK.md`. The separately approved architecture master remains a distinct no-character exploration asset.
**References:** S02 (`exec-6ef1e90d-f0c1-4816-9818-dfad569525d5.png`) is the binding broader exterior reference; the approved S03 occupied-wing facade architecture master at `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.occupied-wing-facade.master__v01__approved.png` is the binding window-geometry reference; Holmes, Watson, and Helen masters are binding identity references; approved Chapter I scene `scene.case01.ch01-testimony.helen-lifts-veil` is secondary style guidance. The architecture master does not approve the complete S03 scene.
**Required:** lawn-facing side of the inhabited wing; exactly three adjacent ground-floor bedroom windows; spatial order **from the main building outward: Roylott → Julia → Helen's former room**. Show the middle window open while its shutters are closed; Holmes is outside examining/testing those shutters through the open window.
**Composition proposal:** closer, near-frontal view of the same occupied right wing on the right side of S02. Retain a recognizable slice of the high central block at frame left and the scaffolded outer end wall at frame right. From the lawn viewpoint, place the three adjacent ground-floor windows left to right as Roylott (nearest the central block), Julia (middle; now Helen's room), Helen's former room (toward the outer end). All three face the lawn. Keep window and shutter shapes distinct and large enough for future exploration. The three room doors connect to the shared corridor on the opposite side of the wing; do not add corridor windows to the lawn facade or show connecting doors.
**People and action:** Holmes, Watson, and Helen visible on the lawn. Helen indicates the room sequence; Holmes examines the closed shutters at the open middle window from outside; Watson observes nearby. Keep gestures natural and non-threatening.
**Forbidden:** reversed/ambiguous order, extra bedroom windows/doors, Helen's former-room interior, claim every route is impossible, snake, solution cue.
**Future targets:** each window as a large grouped target; middle shutters as one generously sized target.
**English production prompt:**

> Create one 3:2 landscape color Victorian book illustration for `ch03.s03.three-windows`, using the approved Holmes, Watson, and Helen character masters and approved Chapter I–II scene illustrations as style references. Show the lawn-facing facade of the inhabited ground-floor wing and exactly three adjacent bedroom windows. Make their sequence unmistakable by showing the main building connected at the correct end: proceeding from the main building outward, the windows belong to Dr Roylott, Julia's former room now used by Helen, and Helen's former room. Helen may indicate the sequence while Holmes studies the facade. At the middle window, show the window itself open while its solid shutters are closed; Holmes is outside testing those closed shutters through the open window. Keep the geometry physically coherent and readable, with no extra room, window, connecting door, or invented measured floor plan. Use a restrained eye-level, near-frontal composition; preserve a clear crop-safe view of all three windows and keep overlay zones low-detail. Muted painterly Victorian book illustration, natural daylight, literary line and selective cross-hatching. Do not show inside Helen's former room, imply that every possible route is impossible, or hint at a solution. No snake, animal, text, watermark, horror effect, or visual code. Draft for author review only.

**Historical prompt status (2026-10-14):** This original generation brief remains unchanged; its resulting illustration is now AUTHOR APPROVED – VISUAL LOCKED. See [S03 VISUAL LOCK](../../M09_3B_CH03_S03_THREE_WINDOWS_VISUAL_LOCK.md).

**S03 production continuity addendum:** The final author review confirmed that the scene preserves the S02 Stoke Moran exterior and the approved occupied-wing architecture: the main-block junction remains at left, the scaffolded outer end at right, and the lawn-facing bedroom windows read Roylott → Julia → Helen's former room. The approved architecture master remains a separate no-character image for future window exploration; this story illustration serves narrative presentation. The S03 lock records the exact approved v04 source. No claim of runtime integration or hotspot implementation is made.

**S03 architecture master approval — 2026-10-14:** The author approved the standalone occupied-wing facade image as `AUTHOR APPROVED – ARCHITECTURE MASTER`; see `docs/M09_3A_STOKE_MORAN_OCCUPIED_WING_ARCHITECTURE_MASTER_LOCK.md` for its exact path, dimensions, and hash. From the lawn, its three ground-floor windows read left-to-right Roylott → Julia (closed shutters) → Helen's former room; the main house joins at left and scaffolding marks the outer wing end at right. The three bedrooms open onto the shared corridor on the opposite side. This approval applies only to this no-characters architectural reference and future exploration layout. It does not merge with or replace the separately locked S03 story illustration, or imply runtime/hotspot integration. The geometry sketch used during production is a working aid and is not an approved image master.

**S02 and S03 scene approval — 2026-10-14:** The author approved S02 — The Old Manor and S03 v04 — The Three Windows as `AUTHOR APPROVED – VISUAL LOCKED`. Their original 1536 × 1024 PNGs were copied byte-for-byte to the approved scene-asset directory. Individual records are `docs/M09_3B_CH03_S02_OLD_MANOR_VISUAL_LOCK.md` and `docs/M09_3B_CH03_S03_THREE_WINDOWS_VISUAL_LOCK.md`. S02's continuity condition is resolved by the approved same-house S03 view. The story illustration and the no-character architecture master have distinct functions and remain separate assets. Neither is integrated into runtime; at the time of this update, S04–S06 remained unapproved.

**S03 draft 01 (2026-10-14):** `C:\Users\mulle\.codex\generated_images\01a13875-40ee-7ee1-9ac4-175e47fd84dd\exec-f678b437-c459-4daa-a6c0-e839e1785761.png` — PNG, 1536 × 1024 px, SHA-256 `B68BEDB4FEBE62908E734A8B365C27CB3B9643E4721D2F601171366FB5DE2592`. **Visual check:** does not meet the locked scene geometry: the lawn-facing row shows two windows with a door between them, so there is no middle bedroom window or inspectable middle shutters. This draft does not establish the required three-window order and cannot satisfy S02's conditional continuity gate. It remains DRAFT – AWAITING AUTHOR VISUAL REVIEW; it is not an approved asset and must not be integrated.

### S04 — Unusual Details

**Scene ID:** `ch03.s04.unusual-details`
**Approved file:** `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s04.unusual-details__v01__approved.png`
**Status:** AUTHOR APPROVED – VISUAL LOCKED, 2026-10-14; individual record: `docs/M09_4B_CH03_S04_UNUSUAL_DETAILS_VISUAL_LOCK.md`.
**Approved references:** Julia's Room Interior Master `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.julias-bedroom-interior.master__v01__approved.png` (individual lock: `docs/M09_4A_JULIAS_ROOM_INTERIOR_MASTER_LOCK.md`); Helen and Holmes masters if either appears; relevant approved Chapter I–II room scenes for material/rendering continuity. The interior master is a separate no-character location reference, not an approved S04 narrative illustration.
**Required:** Julia's middle room, now Helen's: low ceiling, fireplace, chest, narrow white bed, dressing table left of the window, two wicker chairs, central carpet, old boards/paneling; rope beside bed with tassel on pillow; small opening high above it.
**Composition:** human-scale room view; bed, rope and opening all visible but not highlighted as a connected mechanism; keep room geography coherent.
**Forbidden:** fixed-bed detail or hint, rope-to-opening causal graphic, later interpretation, snake, solution cue.
**Future targets:** broad bed-side/rope area and high wall opening, each with generous click region.
**Interior master and story illustration approvals (2026-10-14):** The empty room remains a separate `AUTHOR APPROVED – INTERIOR MASTER` for continuity and future exploration. The character-led image is separately `AUTHOR APPROVED – VISUAL LOCKED` as the S04 story illustration. Preserve their distinct roles and files; neither approval exposes the bed's attachment or explains the rope/opening.
**English production prompt:**

> Create one 3:2 landscape color Victorian book illustration for `ch03.s04.unusual-details`, using the approved Helen and Holmes Master v01 PNGs for likeness if either appears, and approved Chapter I–II scene illustrations for painterly style. Depict the modest middle bedroom where Julia slept and Helen now sleeps: low ceiling, wide fireplace, chest, narrow white bed, dressing table to the left of the window, two wicker chairs, central carpet, aged floorboards and oak paneling. A thick bell rope hangs beside the bed, its tassel resting on the pillow; a small opening is high in the wall above the rope. Render the rope and opening as ordinary visible room details with balanced emphasis, not as a joined clue. Compose at human scale so the furnishings read while the main room remains calm and plausible; preserve the lower-left title zone and top overlay zone. Restrained muted painterly color, literary line, selective cross-hatching, natural daylight. Do not show, expose, or foreshadow how the bed is fixed; do not connect the rope to a hidden mechanism or reveal later interpretation. No snake, animal, solution symbolism, text, watermark, or horror styling. Draft for author review only.

**Historical prompt status (2026-10-14):** This original generation brief remains unchanged; its resulting illustration is now AUTHOR APPROVED – VISUAL LOCKED. See [S04 VISUAL LOCK](../../M09_4B_CH03_S04_UNUSUAL_DETAILS_VISUAL_LOCK.md).

### S05 — Roylott's Room

**Scene ID:** `ch03.s05.roylott-room`
**Approved interior master:** `assets/visual/masters/locations/stoke-moran/loc.case.speckled-band.stoke-moran.roylotts-bedroom-interior.master__v01__approved.png`; individual lock: `docs/M09_5A_ROYLOTTS_ROOM_INTERIOR_MASTER_LOCK.md`. This no-character room master is for spatial continuity and future exploration; it is not an approved S05 story illustration.
**Approved story illustration:** `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s05.roylott-room__v01__approved.png`.
**Status:** AUTHOR APPROVED – VISUAL LOCKED, 2026-10-14; see `docs/M09_5B_CH03_S05_ROYLOTT_ROOM_VISUAL_LOCK.md`. The original `__v01__draft.png` remains preserved unchanged.
**Approved references:** Roylott, Holmes, Watson and Helen character masters as applicable to a later story shot; approved Chapter I–II PNGs for style; the separate Roylott and Julia interior masters for adjacent-room continuity.
**Required:** larger but plain room; camp bed, small shelf, armchair beside bed, plain chair at wall, round table, closed iron safe, one small saucer of milk on the safe, and dog-lash tied into a loop at the bed corner. These remain ordinary objects; their purposes are unknown.
**Composition:** medium-wide room view with safe, chair, bed corner and round table spatially distinguishable; objects remain neutral props, not a diagram.
**Forbidden:** open safe/papers, animal using milk or lash, animal depiction, Holmes's undisclosed chair result, assigning object purpose, snake, solution clue.
**Future targets:** safe face; saucer-sized region on safe; plain chair; tied lash at bed corner. Use broad target bounds in a future UI.
**English production prompt:**

> Create one 3:2 landscape color Victorian book illustration for `ch03.s05.roylott-room`, using approved character masters for any shown Holmes, Watson, or Helen and approved Chapter I–II illustrations for style. Show a larger but plainly furnished Victorian bedroom: camp bed, small shelf, armchair beside the bed, a separate plain chair at the wall, round table, and a large closed iron safe. Place exactly one small saucer of milk on top of the safe and show a small dog-lash tied into a loop at the bed corner; keep both understated yet identifiable at scene size. Arrange the objects with enough visual separation for later exploration, without turning the image into a clue diagram. Keep the room believable, the safe firmly closed, and all expressions neutral and investigative. Muted painterly color, warm brown-greys, deep green and charcoal, natural light, literary line and selective cross-hatching; crop-safe central staging and quiet UI overlay zones. No animal, no open safe or visible papers, no chair-test result, no object-purpose symbolism, no snake or reptile motif, no solution suggestion, text, watermark, or horror treatment. Draft for author review only.

**Historical prompt status (2026-10-14):** This original generation brief remains unchanged; its resulting illustration is now AUTHOR APPROVED – VISUAL LOCKED. See [S05 VISUAL LOCK](../../M09_5B_CH03_S05_ROYLOTT_ROOM_VISUAL_LOCK.md).

**Interior master approval (2026-10-14):** The empty Roylott's Room image is AUTHOR APPROVED – INTERIOR MASTER for spatial continuity and future exploration. It is distinct from the separately approved S05 narrative illustration with characters. Preserve one lawn-facing window, the shared-corridor entrance, and neutral object placement. Keep the safe closed, the single saucer on top of it, and the looped dog-lash at the bed corner; do not imply any object's purpose.

**Story illustration approval (2026-10-14):** The author separately approved the character-led S05 narrative image as AUTHOR APPROVED – VISUAL LOCKED; its individual record is `docs/M09_5B_CH03_S05_ROYLOTT_ROOM_VISUAL_LOCK.md`. Holmes kneels beside the bed to examine the looped lash, and the milk saucer remains on the closed safe. The empty Interior Master remains a distinct no-character reference for future exploration.

### S06 — Before Nightfall

**Scene ID:** `ch03.s06.before-nightfall`
**Approved file:** `assets/visual/variants/scenes/stoke-moran/scene.case01.ch03-s06.before-nightfall__v01__approved.png`
**Status:** AUTHOR APPROVED – VISUAL LOCKED, 2026-10-15; see `docs/M09_6_CH03_S06_BEFORE_NIGHTFALL_VISUAL_LOCK.md`.
**Approved references:** S02 — The Old Manor for the broader house exterior; S03 — The Three Windows and the occupied-wing facade architecture master for the same wing and window geometry; approved Holmes, Watson, and Helen character masters for identity. These remain separate approved references.
**Required:** the locked scene ends outside on the lawn. Holmes has walked with Helen and Watson, been silent, then turns to Helen and seriously explains the precautions for the coming night. Helen agrees; the Crown Inn and visibility of the windows are discussed; Holmes withholds Julia's cause of death. The illustration captures the daytime conversation, not the future actions described in the plan.
**Composition:** medium-wide conversational group on the lawn with the same occupied wing as recognizable context. Keep gestures natural and the windows readable if visible; no invented building geometry.
**Forbidden:** night, lit lamp in middle window, opened shutters/raised hasp, Helen moving rooms, night watch already underway, solution cue or snake.
**Future targets:** none required; reflective activity is text/dialogue.
**English production prompt:**

> The final author-approved S06 PNG is recorded in `docs/M09_6_CH03_S06_BEFORE_NIGHTFALL_VISUAL_LOCK.md`. It depicts the daytime lawn conversation with Holmes, Watson, and Helen before any night action takes place. Keep the spoken plan distinct from its future execution; no signal, night watch, room transfer, snake, or solution is shown.

**Story illustration approval (2026-10-15):** The author approved the S06 daytime lawn conversation as AUTHOR APPROVED – VISUAL LOCKED. The approved image and original source hash are recorded in the individual lock. The scene depicts the serious discussion before evening, not the lamp signal, night watch, Helen's move, or solution. The approved S02/S03 images and facade master remain separate continuity references.

## S01 approval record

The author approved the supplied original S01 PNG on 2026-10-14. Its final project asset path, verified PNG format, 1536 × 1024 dimensions, exact SHA-256, and scene-only approval boundary are recorded in `docs/M09_1_CH03_S01_ARRIVAL_LEATHERHEAD_VISUAL_LOCK.md`. The prompt above remains the production brief/reference record; the supplied approved PNG is the locked asset. Other scene approvals are recorded separately in their individual VISUAL LOCK documents.

## Review and continuity risks

- The approved S03 architecture master locks only the occupied-wing lawn facade and three-window order; no complete Stoke Moran/Surrey exterior or interior location master exists. Keep later scene proposals consistent with the approved facade and room orientation before any additional location/scene LOCK.
- The approved S03 story image resolves its scene-specific three-window continuity review; future interior/exterior scenes still need their own spatial review against the locked script and source fidelity.
- M05's current stage uses `object-fit: cover` with materially different desktop and mobile crops. 3:2 source art is a target; it does not guarantee the title/clock safe zones or future hotspot visibility. Review actual crops before any approval or export lock.
- S04 and S05 contain solution-bearing objects. Neutral placement, balanced visual weight, and non-revealing filenames/alt text must be checked at displayed size; object visibility must not encode purpose.

No prompt or proposal in this document changes the locked script, creates runtime integration, or authorizes a hotspot. All six Chapter III scene illustrations are individually locked; this does not imply runtime integration.
