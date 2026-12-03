# Dev.20 — form acquisition and item-source audit

Baseline: dev.19, validated Beta commit f6674ed2211016ffca5659b82714d247e0981ce4, GitHub run 47081531611. Scope remains acquisition finalization. No repository writes. No change to locked finale, training policy, or nature/moves optimization.

## Implemented
- Corrected four native Vivillon-family default-form rows to Meadow (form 6); three conflicting duplicate records are retained as superseded, one corrected in place. Garden is a DLC form, Marine Spewpa is a side-mission gift. No assumption that all cosmetic patterns can be caught in Lumiose.
- Added or refined 25 form-specific Hyperspace examples across Normal, Dark, Steel, Ice, Dragon, Bug, Water and Electric. Examples include Meowth regional forms, Galarian Mr. Mime, Hisuian Sliggoo/Goodra/Avalugg, Garden-pattern butterfly family, both Indeedee forms, four Squawkabilly plumages, three Tatsugiri forms, and five Rotom appliance forms. Ranges are contained by corresponding bundled reference slots. Where the exact per-form portal cluster is not corroborated, no cluster number is asserted. Five-star examples require completed SM188, not just DLC access.
- Added four city Flabébé flower-color routes with conservative MM7 floor, verified local reference slot. Their exact earliest traversal/mission objective remains open.
- Postgame Lucario and Eternal Flower Floette gifts and MM29 Klefki capture now gated by manual unlocked/unclaimed confirmation; owned-form exclusion preserved. Corrected three quest identities (SM43 Weedle, SM71 Watchog, SM74 Garbodor), retained catalog-only pending exact earliest objective/retention conditions. No inferred claim flags.
- Poké Ball Vivillon event recorded, not an automatic candidate: distribution until Feb 26 2027 01:59 UTC, redemption/claim unverified. Random-pattern Spewpa distribution ended Nov 19 2026 01:59 UTC. Owned specimens remain usable. Roaming Gimmighoul transfer route documented, no automatic transfer candidate.
- Catalogued additional documented item sources for all 22 item IDs involved in item-based evolution methods; 12 existing verified purchase routes unchanged. Other pickups, quests and random drops are informational, not assumed usable. Inventory-only gating retained for 10 items with no verified repeatable purchase path. Rotom Catalog ownership/form transformation not implemented.
- Added ACQUISITION-REVIEW.tsv (all non-reviewed curated rows), EVOLUTION-ITEM-SOURCES.tsv, and classification columns to FORM-ELIGIBILITY.tsv. New module is in the service-worker cache and browser CI cache assertion.

## Coverage
593 curated rows, 531 reviewed, 58 catalog-only, 3 superseded, 1 expired. 2,369 reference slots unchanged. Species-level structural graph 232/232 base and 364/364 combined. Form graph 417/470 (previous 391/470); all 53 unreachable keys have an explicit classification (52 butterfly-family pattern keys and Roaming Gimmighoul). Classification is not proof of native obtainability or transfer compatibility of every key. Total 51 form/type/tier portal example records, including 26 prior Fighting examples; not 51 distinct pools. Evolution paths 242; two unsupported alternative triggers remain. 22 species have manual claim-confirmation routes.

## Source references
- https://bulbapedia.bulbagarden.net/wiki/Vivillon_(Pok%C3%A9mon)
- https://www.pokemon.com/us/news/receive-a-spewpa-that-can-evolve-into-a-random-vivillon-pattern-in-pokemon-legends-z-a
- https://www.pokemon.com/br/noticias/receba-vivillon-com-padrao-poke-ball-no-pokemon-legends-z-a
- https://www.serebii.net/legendsz-a/hyperspacewildzone/ (type-specific links in form-availability.mjs and route export)
- https://allthings.how/pokemon-legends-z-a-where-to-find-every-flabebe-flower-color/
- https://www.thonky.com/pokemon-legends-z-a/post-game
- https://www.serebii.net/legendsz-a/sidemissions.shtml
- https://www.serebii.net/legendsz-a/items.shtml
- https://bulbapedia.bulbagarden.net/wiki/Gimmighoul_(Pok%C3%A9mon)

## Remaining blockers / decisions
Not an exhaustive review of every curated row or raw slot. 58 catalog-only records remain; some are conflicting old rows, others are unresolved acquisition paths (see ACQUISITION-REVIEW.tsv). All original raw records preserved. Remaining exact city traversal, mission floor, portal cluster and spawn probabilities, Alpha variants, one-time reward/event detection, intermediate DLC flags, resource pickup/quest consumption and item availability require further work. No late-DLC actual save available. Conservative gates and manual confirmations deliberately retained rather than fabricating save flags. Structural graph counts are not a complete eligibility measure. All public tests, synthetic save and private checkpoint tests passed. Local browser blocked by localhost policy; GitHub desktop/mobile/offline pending Beta upload. See TEST-RESULTS.txt.
