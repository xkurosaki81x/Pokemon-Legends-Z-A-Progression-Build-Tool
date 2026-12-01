# Dev.10 — full species and encounter-reference coverage audit

Version 1.1.0-dev.10. Built from the user's complete dev.9 Beta-root archive; no repository writes. This release completes the catalog at species level, **not** every progression or availability rule.

## Measured coverage

| Metric | Dev.10 |
|---|---:|
| Lumiose species profiles | 232 / 232 |
| Hyperspace species profiles | 132 / 132 |
| Additional form profiles or aliases | 127 |
| Base-game legality encounter slots / distinct location IDs | 1,121 / 99 |
| Hyperspace legality encounter slots | 1,248 |
| Evolution rules including form-specific rules | 242 |
| Species with a catalogued acquisition or evolution path | 364 / 364 |
| Curated acquisition rows | 384 |
| Reviewed curated routes eligible for progression filtering | 293 |
| Catalog-only curated rows | 90 |
| Expired curated rows | 1 |
| Unique species with a reviewed direct route | 186 |
| Base-game species reachable through reviewed direct routes, starter choice and simple level evolution | 213 / 232 |

The 2,369 raw slots are additional reference records, NOT 2,369 verified unlock routes. Many slots overlap or represent forms, ordinary and Alpha spawns, or differing capture levels. The `ACQUISITION-ROUTES.tsv` file contains 2,753 rows (384 curated plus 2,369 reference). `ACQUISITION-COVERAGE.tsv` contains one row for each of the 364 species. Reviewed does not mean accessible at the current checkpoint. The 213 figure is a static coverage metric, not a guarantee of simultaneous access or ownership. The remaining base species include special evolutions and one-time/event captures; many have known routes but are not automatically offered. Every wild-encounter form in the imported source has a corresponding profile/alias. Not all battle transformations or Mega profiles are included.

## Changes

- Imported all 143 missing base-form profiles from PKHeX. Added regional and other persistent form data and aliases. Owned form stats and learnsets are considered; complex form-changing evolutions remain conservative.
- Imported the two complete PKHeX legality wild encounter tables. Source blob hashes were verified after transfer: `60949ce26a6803037118258ac615ff1a5da2338e` (base; 9,568 bytes), `06ff1f35a863f6bed5aa2ba8c53a6dff9f6ab244` (Hyperspace; 9,996 bytes). Records retain numeric location, form, level range, Alpha flag, gender and shiny metadata. Source is legality reference, not proof of spawn frequency, fixed spawn or earliest access.
- Imported evolution reference rules from `evos_za.pkl` blob `d4e67c135de0c6067ca2fa39f566faf7dee6ffdd`. Family grouping and safe unambiguous level evolutions now cover new profiles. Special forms, trades, branches and special actions are catalogued but not fully projected.
- Corrected Dratini rooftop range (ordinary 28–29; Alpha 38–39). Added Trubbish in Bleu Sector 3; sewer access conservatively after MM19 and Labs after MM35. Eight prior Wild Zone ordinary rows are disabled as disputed: Zone 5 Patrat, Fletchling, Fletchinder, Binacle; Zone 7 Gastly; Zone 10 Sharpedo; Zone 12 Avalugg; Zone 17 Talonflame. Zone levels of remaining reviewed ordinary routes cross-checked against reference ranges. Disputes are retained for inspection, not deleted.
- Added catalogued story gifts, starter choices, selected static quest encounters, trades, event captures, Alpha fossil results and DLC quest encounters. Hyperspace tiers documented as examples, not necessarily minimum tiers, and not inferred from current base-game mission.
- Preserved two team tables, Alpha development and rank warnings, starter-family protection, move diversity, held-item logic, offline read-only save access. No new online runtime calls. Updated root service worker cache version and all imports.

## Remaining limitations (do not classify as finished eligibility)

- DLC ordinary and legendary captures are catalogued, but not enabled as new recommendations without reliable DLC entitlement / survey / mission / portal data. A base-game postgame target remains the labeled fallback in DLC. An actual independent DLC target is not completed.
- Exact per-spawn story/objective/traversal, weather/time, frequency and all one-time claim flags have not been verified for every city/reference row. Legal encounter levels do not establish the earliest mission. Many of the 2,369 slots are reference-only. Some guide-based reviewed rows are conservative floors, not exact first opportunities. The location field may aggregate multiple spawn spots.
- All 364 base species have data, but alternate battle forms and Mega stats/stone gates are not exhaustive. Form-specific evolution requirements, item procurement, trade execution, and independent branch optimization still need work. Move scoring remains approximate, not real-time DPS. Optimal target teams are provisional.
- Current save no longer matches the only verified MM5 fingerprint; select actual mission/rank when unknown. No guessed mission mapping was added. Android/PWA visual acceptance and live service-worker update are not tested in this environment.

## Sources

- PKHeX GPL-3.0: https://github.com/kwsch/PKHeX ; `PKHeX.Core/Resources/byte/personal/personal_za`, `PKHeX.Core/Resources/byte/levelup/lvlmove_za.pkl`, `PKHeX.Core/Resources/byte/evolve/evos_za.pkl`, `PKHeX.Core/Resources/legality/wild/Gen9/encounter_za.pkl`, `encounter_hyperspace_za.pkl`, `PKHeX.Core/Legality/Encounters/Data/Gen9/Encounters9a.cs`; see NOTICE.txt and LICENSE.txt.
- https://bulbapedia.bulbagarden.net/wiki/The_Sewers ; https://bulbapedia.bulbagarden.net/wiki/Lysandre_Labs ; https://www.powerpyx.com/pokemon-legends-z-a-how-to-return-to-lumiose-sewers/
- https://rotomlabs.net/dex/legends-z-a/trubbish ; https://rotomlabs.net/dex/legends-z-a/dratini ; https://rotomlabs.net/dex/legends-z-a/dragonair
- https://www.serebii.net/legendsz-a/giftpokemon.shtml ; https://www.serebii.net/legendsz-a/ingametrades.shtml ; https://bulbapedia.bulbagarden.net/wiki/List_of_in-game_event_Pok%C3%A9mon_in_Pok%C3%A9mon_Legends%3A_Z-A
- https://www.nintendolife.com/guides/pokemon-legends-z-a-mega-dimension-hyperspace-pokedex-all-dlc-exclusive-pokemon ; https://advent.serebii.net/legendsz-a/sidemissions/startspecialscanning.shtml

## Tests

`node test-dev10.mjs /path/to/main` validates full catalog coverage, gates, offline assets and optimizer output at 15 hypothetical mission checkpoints on the supplied save. `node test-dev9.mjs /path/to/main` and `node test-acquisition-dev8.mjs /path/to/main` passed. `node test-parser.mjs /path/to/main ...` validated 16 supplied snapshots (latest plus 15 backups) and rejected intentional corruption. JavaScript syntax checks passed. Older dev5–7 scripts are historical; assertions tied to superseded catalog counts are not current acceptance tests. No private saves are included.
