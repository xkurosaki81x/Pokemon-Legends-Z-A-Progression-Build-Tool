# Pokémon Z-A Progression Companion — v1.1.0-dev.4

Development preview. Upload all files and the `artwork/` subdirectory to the existing `Beta/rebuild-preview/` directory, replacing same-named files, not the Beta root. Preserve the directory structure. No private save files are included. Read-only parser and GPL-3.0 attribution are preserved.

## Primary purpose
Recommend the strongest practical **obtainable** build at the player's actual mission/checkpoint, accounting for long-term endgame value, immediate battle needs, acquisition gates, real-time combat, training cost, evolution timing, natures, moves, held items, and Mable research. Ownership is a comparison, not a constraint on the target build. This release implements the presentation and owned-only fallback, not a complete mission-by-mission optimization database.

## dev.4 changes
- All owned non-egg records are eligible regardless of normal species acquisition gates. A known obedience constraint is a separate usability gate; outside-target ownership alternatives are displayed, including incompletely profiled species.
- Development/reserve recommendations distinguish a weak current Pokémon from a valuable evolution. Magikarp is explicitly considered for Gyarados at Lv20. Pidgey and Fletchling families can compete on their actual owned attributes rather than only predefined phase preference.
- Decode Alpha flag, form ID, met level, obedience level, IVs, EVs and egg status using PKHeX PA9 offsets. Actual Alpha/IV/EV data from the save are not inferred. Form-specific names remain incomplete.
- Conditional Alpha acquisition opportunities for early phases, with level ranges and required rank; exact unlock state is not yet automatically decoded. Sources: https://www.serebii.net/legendsz-a/alphapokemon.shtml ; https://www.serebii.net/legendsz-a/sidemissions/abigol%27bunnelby.shtml ; https://bulbapedia.bulbagarden.net/wiki/Obeying#Z-A_Royale_rank ; https://www.thonky.com/pokemon-legends-z-a/list-of-pokemon-locations .
- Optional rank filter, not required to import/read saves. Unknown rank is explicitly conditional, not invented from the selected phase. A supplied rank excludes Pokémon above the threshold from immediate battle selection but retains them for review. Automatic rank and displayed mission detection are still pending.
- Primary six-member target remains a provisional end-of-phase candidate plan; the early Alpha alternatives and owned-outside-target review are not yet incorporated into an exhaustive obtainable-build optimizer. No guarantee of optimality. Move profile and evolution potential coverage are partial.

## Inherited changes
- Roadmap shows the primary phase target first; six explicit Phase 1 candidates (including Espurr and Flabébé), with four moves each. Flabébé can be encountered during MM3 after Rock Smash; Wild Zone 3 is an MM5 alternative. The phase target is an end-of-phase draft, not an assertion that every target is already available. The guide includes known gates, long-term/temporary labels, and save-aware move and Quick Claw ownership indications.
- Secondary owned-only interim party is reevaluated from all valid party and PC box records after each successful read, with keep/bring-from-box/bench suggestions. Transparent heuristic using existing levels, target families, partial species and damaging-move type profiles, effective nature and coverage. Not exhaustive and not a combat simulator; unreviewed profiles flagged. Fewer than six if fewer usable Pokémon owned.
- 18 locally bundled species portraits cover all current main-game target rows; non-target species/form artwork not exhaustive. Cache updated for offline assets.
- Experimental internal early mission work diagnostics in Smart Mode; not yet mapped to displayed mission numbers. No automatic phase selection. Phase browsing selection remembered locally (not manual save-state tracking).
- Preserves dev.2 save-folder authorization, read-only stable-file checks, names, satchel tabs, and optional checklist.

## Install and verify
1. Open the existing preview URL and refresh until header shows v1.1.0-dev.4. Do not clear site data unless necessary; it removes stored handles/checks.
2. Confirm the live folder is restored or reconnect using the existing read-only flow.
3. In Roadmap Phase 1 verify six target rows, portraits, long-term/temporary labels, ownership and move status; then inspect the secondary owned-only party and its box/bench suggestions.
4. Verify all your party and box records are counted, save in-game and return to the app, and verify the recommendations update. Check offline after successful online load.
5. Check that a known Magikarp appears as a development candidate, Alpha/IV/EV/obedience values match the game, and the Alpha opportunities are shown in Phase 1. Optionally try the rank filter and return it to Unknown.
6. Optional diagnostic: report the current main mission displayed in your actual game and the internal mission records shown under Smart Mode > Mission diagnostics, to validate mapping. Do not change your save or grind to generate test data.

## Pending work
Mission detection and intra-phase checkpoints; exhaustive obtainable candidate comparison and upcoming boss matchups; complete phase-specific builds, optimal natures/evolution timing/held items, realistic research goals and compatibility gates; DLC progression and endgame. The existing later-phase rows are explicitly provisional, not certified. Not all temporary owned alternatives have fully reviewed movesets. The currently linked live save is not included in this package. No repository changes made.
