# Dev.11 — Core-engine expansion and outstanding verification

**Not a completion-certified release.** Based on the full dev.10 package; no GitHub changes. Full local/offline root application. Previous dev.10 reference coverage is retained.

## Acquisition
505 curated records: 430 reviewed (126 DLC, many conditional), 74 catalog-only, one expired; 11 new ordinary Wild Zone rows use zone-level access floors rather than exact objective/spawn proof. All 2,369 reference slots and 364 species remain catalogued. Exact earliest city/rooftop, environmental, random spawn and individual quest gates remain unresolved. Raw reference slots are NOT treated as unlocked. DLC tier examples are published examples, not exhaustive exact pool/level mappings. Capture ranges for these rows aggregate reference tiers, not a guarantee of a particular portal's levels.

## Special evolutions
242 source rules across 27 method codes. Branch-aware candidates retain the original form as an alternative; level, gender, friendship, time/weather, moves, nature and resource-dependent evolution plans are evaluated. Shared item and cash constraints prevent spending the same item repeatedly. Stone shop timing and costs are conservative where not fully verified. Friendship, time, and special actions are preparation instructions, not claims that the action has occurred. Trades, beauty and location-specific unresolved methods are described but not assumed executable. Gender and current friendship decoded using PA9.cs; form arguments read but not every action counter decoded. Some special methods require additional player verification. No trade partner detection, full resource acquisition model, or exact action-completion automation.

## DLC
200 numbered side-mission keys and 17 DLC work keys decoded. SM120 completed establishes initial access; SM188 completed establishes special scanning and a tier-5 ceiling. Intermediate tiers are not inferred from unverified raw work-key mappings. Current routes use documented tier examples and gated side quests; five-star/special-scan captures remain disabled for current recommendations until survey currency, portal and donut requirements are verified. SM160 completion gates the Vert Sector 4 Feebas route. Quest-specific route checks include active mission state and conservative shard requirements for Genesect and Magearna. Exact current legendary stages and one-time claim semantics still need real DLC save validation. Independent hypothetical DLC endgame target pool is NOT an actual current acquisition list. User's latest supplied save is pre-DLC; DLC tests use synthetic state. Base-game mission inference still only confirms the known MM5 fingerprint; other unknown mission states need manual entry.

## Mega / Primal
96 battle-form stat entries, 58 stone availability gate entries. Actual HP/Atk/Def/Spe/SpA/SpD and type data extracted from PKHeX personal_za. Explicit form/item mapping; known inventory/held stones, story rewards and affordability considered. Beam search scores one active transformation across the team (estimated stat/typing improvement, STAB and defensive changes, opportunity cost). Shared cash deduction for evolution purchases, stone purchase, and other held items. Some stone gates are conservative, DLC stones often require existing ownership or future-only assumptions. Rayquaza requires Dragon Ascent. The model does not reproduce exact real-time DPS, transformation duration/rotation, boss-specific fights, every Mega Stone route, or all alternate-form mechanics. A unique starter investment safeguard remains for the provisional main-story target, not a permanent fixed target. Independent main-game and DLC targets are provisional.

## Tests
- Complete local data: 364 species, 127 normal form profiles/aliases, 2,369 wild slots, 242 evolution rules.
- All 16 available actual save snapshots decoded; corruption rejection for each.
- Latest snapshot: 44 owned Pokémon, 200 side quest keys; actual main mission unknown; manual checkpoint simulations used. No private save included.
- 15 base-game/manual checkpoint optimizer runs with six distinct family entries in each table for this snapshot. No unowned/nonobedient entries in owned table.
- Dev.9 targeted Alpha, team move diversity, held item and resource tests passed; dev.8 acquisition tests passed.
- Gender branches (Gallade/Froslass), Eevee stone branches, unavailable trade, quest-key hash, DLC access/scan gates, Feebas gate, Feraligatr/Primal Kyogre stats, Mega affordability, single planned transformation and independent synthetic DLC target checks passed.
- JS syntax and service-worker cache file checks passed. No actual Android browser/live save refresh or real DLC snapshot test.

## Sources
- PKHeX (GPL-3.0): https://github.com/kwsch/PKHeX ; PersonalInfo9ZA.cs, PA9.cs, personal_za, evos_za.pkl, encounter_za.pkl and encounter_hyperspace_za.pkl. See DEV10-AUDIT.md for reference provenance.
- Named quest work keys: https://github.com/fattard/FlagsEditorEXPlugin/blob/main/flagslist/flags_gen9lza_en.txt . Internal key labels do not alone establish displayed mission stage mapping.
- https://bulbapedia.bulbagarden.net/wiki/Mission_(Legends:_Z-A)
- https://www.serebii.net/legendsz-a/evolution.shtml
- https://www.serebii.net/legendsz-a/megastones.shtml
- https://www.powerpyx.com/pokemon-legends-z-a-all-mega-stone-locations/
- https://www.nintendolife.com/guides/pokemon-legends-z-a-mega-dimension-hyperspace-pokedex-all-dlc-exclusive-pokemon
- https://www.dexerto.com/wikis/pokemon-legends-z-a/all-hyperspace-side-missions-walkthrough-in-mega-dimension-dlc/
