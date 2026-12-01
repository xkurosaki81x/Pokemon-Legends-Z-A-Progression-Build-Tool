# Pokémon Legends: Z-A Progression & Build Tool — v1.1.0-dev.8

## Manual installation (delta update)

Requires the deployed v1.1.0-dev.7 Beta-root release (baseline commit `98b8dd051c020200021f6a2a78ee88f86589c15a`). This is not a standalone site. Extract the ZIP and upload its six files directly to the **root of the Beta branch**, replacing the four existing files and adding this document and the optional test script. Keep all other existing files and folders, including `artwork/`, `game-data.mjs`, `names.mjs`, `app.mjs`, `checkpoint.mjs`, `optimizer.mjs`, `live-read.mjs`, and `index.html`.

After GitHub Pages finishes deploying, open the existing site and reload. The version should display `v1.1.0-dev.8`; the service worker uses a new versioned cache. Relink your save only if the browser asks for permission. No save data is included in this release, and no save writes are added.

## Acquisition data changes

- Rechecked the ordinary and fixed-Alpha rosters and level ranges for all 20 Wild Zones against individual zone references; removed former duplicate/misclassified ordinary entries. Day/night and some sex/form constraints are documented where reviewed. Zone 20 retains its separate 67-species randomized Alpha pool; it is not a set of 67 guaranteed spawns.
- Added explicit rank gates: Zones 7–10 require Rank F; 11–13 require E; 14–15 require D; 16–17 require C; 18–19 require B. Zone 20 requires Rank A and completed MM38. Where promotion occurs mid-mission, the existing optional rank override can indicate it. Early free-exploration gates remain conservative (MM3 for Zone 1; MM5 for Zones 2–6 and selected city routes).
- Added ordinary Larvitar in Vert Sector 2 (Lv20–22, daytime, ladder/roll route); catalogued its rare Alpha variant and the rare Alpha Dratini route. Ordinary Ralts and Riolu remain included from the conservative MM5 gate. Random city Alphas are deferred to MM6; fixed Alphas remain gated by SM001 (the quest's own Bunnelby is the exception).
- Added Level 14 Chespin and Fennekin as SM007/008 routes from MM6; Froakie's SM009 starts then too, but the documented completion method needs Roto-Glide in MM16, so eligibility is conservatively MM17. Kanto gift routes remain future-only because the 30-species requirement isn't decoded. SM017 Mareep remains future-only pending exact gate review.
- Read 14 known `SYS_WORK_QUEST_n` states from the linked save. One-off current candidates require a known non-completed quest state, and owned duplicates are suppressed. Unknown state means no current candidate. Raw intermediate states are not a universal objective decoder. The old future-target planner still evaluates a generic future pool, not the user's consumed-quest history.
- Catalogued Level 20 fossil restoration; current Aerodactyl purchase route requires completed SM027 and at least ₽50,000, with the two other fossil species excluded from optimization until their profiles are present. Already-owned fossil items and the free introductory fossil selection are not yet modelled.
- Added base-game legendary capture levels and 20 DLC legendary/mythical route records. These remain catalog-only: selecting DLC is not proof of the correct Hyperspace mission, scan, entitlement, or claim status. Regional form gifts/trades also remain catalog-only.

## Coverage (with the existing dev.7 221-profile map)

| Status | Number of route records |
|---|---:|
| Reviewed/profile-backed (includes future-only and conditional routes) | 266 |
| Catalog-only | 59 |
| Expired | 1 |
| Total | 326 |

251 Wild Zone records: 148 ordinary, 36 fixed-Alpha, 67 randomized Zone 20 Alpha-pool records. Counts are routes, not distinct species. A reviewed record is not necessarily obtainable at the currently selected checkpoint; the eligibility filter also checks rank, mission, Alpha state, level, quest state, and applicable item/money/owned prerequisites. Catalog-only records are deliberately excluded. Not all city sectors, ordinary Hyperspace encounters, gift/reward objectives, rare-spawn probabilities, form-specific profiles, or exact traversal requirements are audited. The underlying species-profile map is unchanged. The optimizer, its protected-family logic, temporary unique-starter safeguard, and two-table layout are unchanged. Final target teams remain provisional. Re-evaluation may change the recommended team because the candidate pool changed.

## Verification performed

- `node --check` on replacement JavaScript modules and service worker.
- Acquisition tests passed with an isolated local test fixture containing the exact 221 dev.7 species IDs and its plus-move index table. The test covers all 20 zones, Alpha pool, rank-gated promotion groups, city/quest gates, quest completion and unknown-state suppression, SM001 exception, fossil affordability, missing-profile suppression and DLC isolation.
- The replacement parser successfully read an existing user save locally (6 party + 25 box Pokémon; 14 known side-mission states). No private save bytes are included in the archive.
- Full browser/PWA integration and actual optimization against the full live repository were not run in this local environment; direct repository download was unavailable. The complete dev.7 site is required for that test. The optional test script can be run from the updated repository root using Node 22: `node test-acquisition-dev8.mjs` (optionally add a local save path). It reads but does not change the save.

## Sources

- Bulbapedia, individual Wild Zone pages: https://bulbapedia.bulbagarden.net/wiki/Wild_Zone_1 through https://bulbapedia.bulbagarden.net/wiki/Wild_Zone_20 ; grouped rank gates: https://bulbapedia.bulbagarden.net/wiki/Wild_zone
- Serebii, Wild Zones: https://www.serebii.net/legendsz-a/wildzones.shtml ; gift Pokémon: https://www.serebii.net/legendsz-a/giftpokemon.shtml ; side missions: https://www.serebii.net/legendsz-a/sidemissions.shtml ; legendary Pokémon: https://www.serebii.net/legendsz-a/legendary.shtml
- RotomLabs, Vert District: https://rotomlabs.net/locations/legends-z-a/vert-district ; Larvitar route corroboration: https://allthings.how/find-larvitar-and-evolve-it-to-tyranitar-in-pokemon-legends-z-a/
- Thonky, Froakie route: https://www.thonky.com/pokemon-legends-z-a/side-mission-009-a-challenge-from-froakie
- FlagsEditorEXPlugin `flags_gen9lza_en.txt` (quest work keys; 0 not activated, 255 completed). PKHeX format references and original attribution retained in the parser and existing NOTICE.txt.
- Individual route sources are included in `acquisition.mjs`.
