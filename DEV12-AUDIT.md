# Dev.12 implementation and verification audit

2026-12-01, Asia/Manila. Based on the actual full dev.11 ZIP found locally with the requested filename. The referenced /mnt/data location and read_thread tools were unavailable in this Windows session. Synced sources/ was untouched. No GitHub write, commit, push or deployment occurred.

## Effective stats and nature/EV comparison

Stat order: HP, Atk, Def, Spe, SpA, SpD. Calculations apply floor(EV/4), IVs, level and nature, including final integer rounding and HP's separate formula. Hyper Training flags come from PA9 offset 0x126 and are explicitly reordered. Stored stats come from 0x14A–0x154. All 24 party stat vectors across four actual available saves matched recalculation exactly. Unknown catch IVs/natures remain estimates. Alpha flags do not add fictional base stats.

Current builds choose between the effective nature and owned-mint alternatives, retaining EVs. A no-mint fallback prevents a scarce consumable from blocking a family. Physical, special, mixed and bulky training candidates preserve investment and allocate remaining capacity within 252/stat and 510 total. Training comparisons are advisory; current tables do not silently apply them. Future targets may assume mints, EV training and compatible TMs. Actual Nature remains separate from StatAlignment for nature-dependent evolution.

Nature-adjusted Mega stats/types and supported item effects feed team move rescoring. Baseline factors: type boosters 1.2, bands/glasses 1.1, Life Orb 1.3 with a heuristic recoil penalty, Light Ball doubles Pikachu's attack stats, Eviolite and Assault Vest apply 1.5 defensive factors. Exact Z-A numeric calibration remains incomplete. Assault Vest excludes status moves. Expert Belt has no unconditional attack multiplier. Utility, healing, variable-power moves, opponent defense, cooldowns, real-time accuracy, bosses and Mega duration/rotation are not a complete simulator. Beam search and bounded move/item passes do not prove optimality. Nature is chosen before team search; there is no exhaustive joint search across all natures, EVs, items and Mega forms.

## Move metadata

All 340 referenced learnset/TM/Plus move IDs have baseline type/category entries from PokeAPI moves.csv retrieved this session. Existing curated power overrides remain. Many fallback powers are standard-series values rather than verified Z-A values. Full category coverage is not full power, cooldown or effect verification. No exact DPS is claimed.

## Acquisition, evolution and Mega routes

Retained full dev.11 catalog and conservative gates; no speculative encounter unlocks added. Unknown missions yield no current catches. Fossil cash and quest shard prerequisites are reserved together with other expenses, preventing team overspending. Bag and equipped item copies are summed.

Named stone mappings: Raichu X/Y SM139, Crabominable SM141, Lucario Z SM197. These augment 58 existing gates, not four newly verified earliest access gates. Current obtainable action plans require active quest state and DLC access; battle requirements remain instructions. Completed-but-absent rewards are not recreated. Male/female Meowstic forms are matched. Current Rayquaza needs its own available Dragon Ascent.

Fairy-move evolution checks use complete baseline type metadata. Other complex actions remain explicit preparation instructions. Trades, beauty/location exceptions, several shop timings and special action counters remain unresolved. Quest names do not prove intermediate raw-state mappings.

## Targets, Alpha and checkpoint detection

Independent future targets no longer depend on current bag, money or held stones. Future compatible TMs may be hypothetical, with route warnings. Protected target families and the unique-owned-starter safeguard remain. Alpha development and capture-level disobedience handling retain regression coverage.

General mission inference was not invented. Three actual snapshots matched verified MM5; the latest, with 44 owned Pokémon, remained unknown and needs manual selection. SM120 completion remains DLC-access evidence. Intermediate tiers and portal/donut/survey eligibility remain blocked. The prior release's 16-save claim was not repeated: only four backups were available here.

## Test coverage

- Syntax checks on all current JavaScript modules and tests.
- Full data: 364 species, 127 form profiles/aliases, 2,369 slots, 242 evolution routes, 96 transformation profiles and existing 58 stone gates.
- New tests: 25 natures; independent expected integer stats; Hyper Training; owned mint legality; EV investment/limits; mixed plans; 340 move references; Mega/held rescoring; item effects and Assault Vest restriction; independent targets; unknown checkpoint isolation; Mega gender matching.
- Retained Alpha, obedience, retention, diversity, held-item and acquisition regressions.
- Four private backups: decode validation, deliberate corruption rejection, file SHA-256 unchanged checks; 15 manual checkpoint simulations each (60 runs). Both tables checked for family uniqueness, obedience, resources and finite category-consistent scores. These simulate checkpoints; the saves do not span every actual story stage.
- Desktop Chrome: initial modules and stats/categories, viewport switch to 412×915, actual save import, manual checkpoint with both tables, service-worker assets and offline reload; no uncaught page exceptions. A mobile viewport is not real Android acceptance or a complete visual/accessibility audit. A standalone screenshot was visually inspected; no private-save screenshot distributed.
- Synthetic DLC/evolution/gender/Mega checks do not establish real DLC progression. No real DLC save available.
- Historical scripts retain original count/cache expectations; use test-full-dev12.mjs. An initial dev.11 test failed its old cache-name assertion after the intentional bump; current acceptance checks dev.12. Initial browser harness failures (restricted launch and test-server root path) were corrected; final browser run passed.

See TEST-RESULTS.txt for final current-suite output. No private saves or identifying filenames are distributed.

## Sources consulted

- PKHeX PA9 format and inherited personal/evolution tables (GPL-3.0): https://github.com/kwsch/PKHeX/blob/master/PKHeX.Core/PKM/PA9.cs . EVs, StatAlignment, HyperTrainFlags and stored stats checked against source retrieved this session. Prior data hashes remain in inherited modules/audits.
- Move baseline: https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/moves.csv . This is not an official Z-A balance table.
- Item descriptions and mint locations: https://www.serebii.net/legendsz-a/items.shtml . Locations do not establish exact early shop unlocks, so no automatic shop-mint eligibility added.
- Named stone rewards: https://www.serebii.net/legendsz-a/megastones.shtml . Raichu, Crabominable and Lucario Z missions verified here.
- Evolution reference: https://www.serebii.net/legendsz-a/evolution.shtml . Inherited restrictions and further gaps remain in DEV11-AUDIT.md.

Not a completion-certified dataset or provably optimal team model. Remaining blockers are verification gaps, not artificial release fragmentation.
