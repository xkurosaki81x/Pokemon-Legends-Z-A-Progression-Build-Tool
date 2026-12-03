# Dev.19 — acquisition eligibility audit, trade evolution and selected portal routes

Baseline: validated dev.18, Beta commit 2c9955c38a889971d12a23b038a960a7c5d4de52. This is an incremental acquisition release, not database finalization.

## Changes
- Sixteen trade evolution paths (eight simple and eight held-item trades) now participate in effort-based recommendations when the user confirms access to a trade-back partner and the conservative MM4 gate is met. No trade assumptions for currently obtained or hypothetical finale recommendations. Required held items must be in inventory or available at a reviewed shop with sufficient funds; shared resources and money are reserved. Consumed held items are excluded from the battle held-item pool. Trade chains supported. Confirmation resets on save or checkpoint changes. Eevee's Fairy move removal is included in the Espeon/Umbreon instructions.
- Twelve repeatable evolution-item purchase routes: four basic stones at Stone Emporium (conservative MM11), six additional stones (conservative MM40), Metal Coat and King's Rock at Racine Construction (conservative MM39). These are safe floors, not verified earliest objectives. Unverified pickups and one-time rewards are not treated as guaranteed inventory.
- Twenty-six source-checked non-Alpha Fighting-type Hyperspace examples across eleven representative 1-star and 4-star pools, with exact base capture levels. Twenty-one new portal records and five corrected prior ranges. Neither exhaustive pool coverage nor a guaranteed portal roll is claimed.
- Eevee rooftop routes in Bleu Sector 7 and Magenta Sector 9 (sunny; conservative MM6); SM017 shiny Mareep at conservative MM9 floor, known uncompleted quest state required; MM9 automatic Absol gift only during MM9 with explicit unclaimed confirmation. Eggs do not falsely block one-time acquisition offers.
- Form-level and evolution-path audit exports added. All 242 bundled evolution records classified by engine policy; 470 reference species/form keys, 391 structurally reachable, 79 without a reviewed graph path. These include cosmetic/transformation or possibly unobtainable forms, not necessarily missing obtainable forms. Two unsupported alternative evolution methods have other modeled paths (Feebas beauty, Crabrawler location). No exhaustive external verification of the full reference dataset.
- Browser CI retains desktop and Android-emulated offline checks and adds normal UI interaction for trade confirmation and caching of the new modules.

## Coverage
567 curated records, 506 reviewed, 60 catalog-only, 1 expired; 2,369 raw encounter slots, 242 evolution paths; 364/364 species structurally reachable. Nineteen species have manual-confirmation routes. See ACQUISITION-GAPS.json, ACQUISITION-ROUTES.tsv, EVOLUTION-ELIGIBILITY.tsv, FORM-ELIGIBILITY.tsv and ELIGIBILITY-AUDIT.json. Structural coverage is not exact current eligibility.

## Sources
- https://www.serebii.net/legendsz-a/evolution.shtml
- https://allthings.how/stone-emporium-in-pokemon-legends-z-a-location-prices-and-stock/
- https://www.powerpyx.com/pokemon-legends-z-a-all-evolution-item-locations/
- https://bulbapedia.bulbagarden.net/wiki/Racine_Construction
- https://www.serebii.net/legendsz-a/hyperspacewildzone/fighting.shtml
- City/quest sources are attached to individual reviewed records in ACQUISITION-ROUTES.tsv.

## Remaining limitations
Full form availability audit; exact early city traversal and objective gates; full portal pools, Alpha variants and spawn probabilities; DLC intermediate tier/one-time claim auto-decoding; additional evolution pickup and DLC resource availability; exact earliest shop unlocks; actual late-DLC save validation. No new private save flags guessed. The engine's locked finale, progression policy and nature/move logic remain intact. New browser tests not executed successfully locally because localhost was blocked; GitHub validation requires user upload. No GitHub writes; main and private save untouched.
