# Dev.17 — Acquisition database audit and expansion

## Scope and baseline
Independently extracted the user-supplied dev.16 full ZIP (94 entries) and ran its current acceptance runner against the uploaded read-only save. The baseline passed. Dev.16 training allowance and locked finale species are preserved: Feraligatr, Gardevoir, Lucario, Garchomp, Tyranitar, Charizard. No save or remote repository was modified. This is an incremental database release, not certification of every in-game unlock.

## Measured coverage
| Metric | dev.16 | dev.17 |
|---|---:|---:|
| Curated records | 505 | 545 |
| Reviewed records (conditional included) | 430 | 471 |
| Raw reference slots | 2369 | 2369 |
| Evolution paths | 242 | 242 |
| Species profiles | 364 | 364 |

All 232 Lumiose + 132 additional Hyperspace species have a catalog entry, reference slot or evolution path. Of these, 310 distinct species have a reviewed direct route (192 base-dex species including some DLC routes; 118 additional DLC species). Species-level reachability through reviewed non-DLC routes and evolution edges covers 227/232 base species; reviewed routes and edges across both games cover 353/364. These are structural counts, not proof that all forms, resource requirements or earliest access are supported. See ACQUISITION-GAPS.json for the explicit gaps and regenerate the TSVs with `node generate-acquisition-audit.mjs`.

## Changes
- Added city records for Pansage/Pansear/Panpour street trees in Hibernal Avenue and Jaune Sector 4, and a later rooftop alternative; Hawlucha near Café Gallant and Vert Sector 9; rain-dependent Goomy in Vert Sector 9; Cleffa, Dedenne, Spritzee and Swirlix with conservative rooftop floors. Location and capture ranges cross-checked against the bundled non-Alpha legality slots. Additional Ralts and Riolu district routes retained alongside the original MM5 routes.
- Added published fixed Alpha ranges outside Wild Zones for Kakuna, Pidgeot, Patrat, Trubbish, Garbodor, Spritzee, Swirlix and Lysandre Labs Arbok. Elemental monkey Alpha entries use rotating pool semantics rather than a guaranteed specific species. Conservative MM17 city floor when exact traversal is not verified. No random Alpha is promoted solely because it exists in a legality table. District-only locations are less precise than exact spawn coordinates.
- Enabled the SM021 Marine-pattern Spewpa reward; SM039 Galarian Slowpoke, SM072 Galarian Stunfisk and SM108 Alolan Raichu. Respect form-specific ownership and trade requirements, known uncompleted quest flag and conservative mission floor. Team selection reserves the correct original form of a traded specimen, including if that Pokémon evolves in the planned team. Added the mutually exclusive first Jaw/Sail fossil choice in SM027; repeatable paid restoration remains separately gated. Corrected catalog-only rare Alpha restoration level to 20. Added catalog-only one-time anomalous Alpha encounters (MM40). Corrected Eternal Flower Floette reward location.
- Fixed an inherited DLC mutation that attached one-time mission flags to unrelated repeatable Hyperspace encounters for the same species (e.g. Porygon2). Kept current DLC entitlement, quest and tier gates conservative. Porygon trade requires owned Porygon. No fabricated intermediate DLC save-state decoding.
- Reviewed published Wild Zone unlock grouping against the inherited 20-entry table; no new zone floors needed. The existing raw/reference slots and evolution profiles are preserved. This was not a fresh individual validation of all zone spawns, weather, obstacles, or forms.
- Reviewed story gifts and legendary objectives; kept automatic/one-off claims with unresolved save state catalog-only, including the MM9 Absol gift and MM40–42 legendaries. This prevents previously released gifts being falsely reoffered. The 11 structural reachability gaps are Mewtwo, Xerneas, Yveltal, Zygarde, Diancie, Kyogre, Groudon, Rayquaza, Heatran, Darkrai and Zeraora.

## Evidence and decisions
Sources used alongside the existing PKHeX tables (see NOTICE.txt):
- https://www.serebii.net/legendsz-a/wildzones.shtml — entry floors
- https://www.powerpyx.com/pokemon-legends-z-a-all-wild-zone-locations/ — grouped unlocks
- https://gametyrant.com/news/where-to-find-pansage-pansear-and-panpour-in-pokmon-legends-z-a — monkey routes
- https://www.gamespot.com/gallery/pokemon-legends-za-best-early-game-pokemon-to-catch-early-and-where-to-find-them/2900-7138/ — early Hawlucha
- https://www.powerpyx.com/pokemon-legends-z-a-hawlucha-location/ — alternate rooftop
- https://allthings.how/find-goomy-in-pokemon-legends-z-a-sewer-route-and-rainy-spawn/ — Goomy weather
- https://www.gamerguides.com/pokemon-legends-z-a/guide/getting-started/pokemon-locations — Cleffa
- https://www.pkmza.com/news/pokemon-legends-z-a-lumiose-city-rare-pokemon-locations-guide — city alternatives
- https://rotomlabs.net/dex/legends-z-a/ralts and https://rotomlabs.net/dex/legends-z-a/riolu — encounter alternatives
- https://bulbapedia.bulbagarden.net/wiki/Alpha_Pok%C3%A9mon — fixed and unique Alpha ranges
- https://www.serebii.net/legendsz-a/giftpokemon.shtml — gifts and fossils
- https://www.serebii.net/legendsz-a/ingametrades.shtml — trades and form rewards
- https://bulbapedia.bulbagarden.net/wiki/Mission_(Legends:_Z-A) — quest floors and objectives
- https://www.serebii.net/legendsz-a/legendary.shtml — legendary catalog
- https://www.serebii.net/legendsz-a/hyperspacelumiose.shtml — portal mechanics and type pools; not an exhaustive extraction of the 18 type-specific tables

## Validation
`node test-all.mjs ../main` passed: 15 actual-save checkpoint simulations, 6 decoded party stat comparisons, corruption rejected, save unchanged, all current acceptance suites passed. `node test-dev16.mjs ../main` passed actual MM7/X and four temporary-level escalation cases. `node tests/ci/fixture-check.mjs` passed. The new `test-dev17.mjs` is in the default runner. The local Chromium smoke was attempted using the version-updated test script; the environment blocked 127.0.0.1 before the application loaded. Browser/mobile/offline behavior not certified. GitHub Ubuntu 24.04 workflow retained. No private fixture bundled.

## Remaining work
Completion of **catalog coverage** is distinct from full runtime eligibility. Need remaining legendary claim flags, intermediate DLC tier decoding from actual progression saves, individual type/portal star and capture ranges, exact rooftop and obstacle conditions, precise one-off quest states, and resource availability. Some conservative MM6/MM17 floors are implementation choices, not game-imposed requirements. Existing random spawn/weather conditions are planning hints, not live detection. The optimizer's heuristic training allowance and approximate battle model remain unchanged. Do not declare the database fully audited or recommendations definitive until these gaps are resolved.
