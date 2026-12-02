# Dev.14 — locked base-game finale and progression audit

## Baseline and user policy
Reconstructed from the accepted Work-session dev.12 ZIP and the uploaded Work conversation, which documents the unshipped dev.14 scope. The rejected chat dev.13 is not the application baseline. The original Work dev.13/14 source was not supplied; exact code parity is not asserted. Only the numeric Z-A move table from the earlier chat implementation was reused as reference data, with spot checks against the published move table and the documented Speed formula.

The six base-game finale targets are permanently fixed by user agreement: Feraligatr, Gardevoir, Lucario, Garchomp, Tyranitar, Charizard. The target is assessed at MM37 (pre-credits) independently of the linked save. No re-selection of this roster. Postgame (MM38+) and DLC targets remain separate and provisional. The app has only two current recommendation tables. When a legal path is available, protected target branches are retained in the development table (Ralts/Kirlia must not become Gallade). The obtained table considers owned, obedient candidates only. One temporary substitution can be made if the replacement has at least 20% higher individual heuristic score and the complete-team proxy increases by at least 12 points or 3% of its baseline, whichever is larger. These thresholds are implementation decisions, not a proven damage threshold or explicit user-specified values. Development recommendations retain target paths, but above-cap alternatives compete for other slots. No promise to list every disobedient Pokémon in a six-slot table.

## Data changes and evidence
- Profile audit: 364/364 raw profile fingerprints matched after fixing Krokorok's TM compatibility and Goodra/Drampa level-up bytes. The exact old/new rows and source blob identifiers appear in DATA-AUDIT.json; PROFILE-REFERENCE-FINGERPRINTS.txt stores the reproducible FNV-1a32 comparison. Scope: base stats, types, level-up bytes and first 160 TM flags; not a new comprehensive audit of every form or Mega profile.
- 505 curated acquisition records, 430 reviewed (including conditional routes); 2,369 reference slots and 242 evolution paths remain. Corrected Wild Zone entry mission floors; rank restrictions are retained. Corrected guaranteed Alpha special moves from 36 checked species in PKHeX; fixed Alpha Magikarp Lv30–32 in WZ2 with Hydro Pump. Above-cap ordinary and fixed Alpha catches enter development comparison. Fixed Alpha receives an additional heuristic preference; random unowned Alpha encounters are not forced. Capture levels are obeyed independently of evolved/raised level.
- SM022 Kanto gift: MM9 floor, 30 registered Pokémon, one choice; prior consumption blocks access. Uses distinct currently owned base-Dex species as a conservative lower bound when full registration count unavailable; active quest state may establish eligibility. This may miss a gift eligible through previously released or evolved catches. The chosen finale line is Charmander, not Bulbasaur or Squirtle.
- 48 field TM locations, six story rewards, ten side-mission sources, Mable research routes and actual satchel TMs. Uses conservative floor for Glide during/after MM16, checks known obstacle-clearing capability for specific moves; no exact rooftop routing simulation. Some city floor assumptions and reward claims are not independently verified at individual objective level. In the final plan no DLC TMs (108+) or post-finale WZ20 sources. Future research reward access is a planned grind, not asserted current ownership.
- 340 referenced moves now have numeric power/cooldown entries. Move scoring uses nature-adjusted Attack or Sp. Atk, Speed-dependent cooldown estimate, partial multi-hit connection, supported item boosts, rough recoil/self-KO penalties, and team diversity. Status/zero-variable-power moves no longer falsely contribute offensive coverage. Exact damage, animation/range, enemy AI, effects, and uptime remain unmodeled; variable-power attacks are conservatively under-scored. Power/cooldown coverage means entries, not independent verification of every value. Original Work dev.12 nature, Hyper Training, EV and mint resource constraints retained.
- Locked future roster comparison selects one planned Mega using actual bundled transformed stats; Charizardite Y/Blastoisinite story shop floor and future Feraligite reward corrected. No claim all stone gates, prices or Mega uptime verified; no future-only DLC stone in finale target. DLC system-work read from its own block rather than quest-work; intermediate tier decoding remains unresolved. No actual late DLC save tested.

## Sources
- https://github.com/kwsch/PKHeX (personal_za, lvlmove_za, PA9, save blocks, AlphaMove)
- https://www.serebii.net/legendsz-a/wildzones.shtml
- https://www.serebii.net/legendsz-a/alphapokemon.shtml
- https://www.serebii.net/legendsz-a/mainmissions.shtml
- https://advent.serebii.net/legendsz-a/sidemissions/acallfrommable.shtml
- https://www.serebii.net/legendsz-a/tm.shtml
- https://www.serebii.net/legendsz-a/mablesresearch.shtml
- https://altissimo1.github.io/Supplementary-Series/Legends/Legends-Z-A/moves.html
- https://www.serebii.net/legendsz-a/attacks.shtml
- https://gist.github.com/Lusamine/4658887c1df5edbb656e58398e9411cb
- https://www.serebii.net/legendsz-a/megastones.shtml

## Verification
Current-turn tests: latest actual 51-Pokémon save, 15 simulated checkpoints, six actual party stat vectors matched, corruption rejected, original file hash unchanged; dev.12 build regression and new dev.14 policy tests passed. Static JS syntax and service worker asset existence checked. Chromium smoke attempted, but localhost blocked by environment before load; browser rendering/offline reload and Android not certified. Older tests included for historical reference; new acceptance runner is test-all.mjs. No private saves in package, no GitHub write.

## Outstanding limitations
Exact earliest objectives/traversal/weather for every route, unregistered/consumed resource history, general mission/rank detection (latest save remains unknown automatically), special evolution actions/trades, intermediate DLC gating, complete Mega Stone/held-item/mint availability, actual enemy-specific combat and range/execution timing, artwork expansion. Do not mistake catalog completeness for current-eligibility completeness. User's locked six are stable; target-specific builds can still improve without changing species. Temporary replacement threshold and fixed-Alpha bonus can be tuned after acceptance testing.
