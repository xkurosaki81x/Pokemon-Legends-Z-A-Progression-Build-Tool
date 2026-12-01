# Pokémon Legends: Z-A Companion v1.1.0-dev.12

Full standalone **Beta / root** release. Data version 2026.12.01-draft.12; cache za-root-v1.1.0-dev.12. No GitHub writes or publishing performed.

## Install

Extract ZIP contents directly into the destination root, preserving artwork/. index.html, app.mjs, sw.js and all modules belong together. No build step or dependency installation. Serve on localhost or HTTPS; opening index.html directly as a file is unsupported. Keep the previous deployment for rollback. Reload and confirm dev.12 in the header. An older root worker may require a second reload. Cache replacement preserves checklists and remembered folder handles. Deployment was not performed here.

## Changes

- Moves use selected nature, effective attack stats, level, IVs, Hyper Training and EVs. All 25 natures are mapped. Physical/special categories and effective attacking stats are displayed with moves.
- Physical, special, mixed and bulky EV plans are compared. Current tables retain existing EV investment; separate training targets require actual training. No free EV reset, vitamin or Bottle Cap is assumed. Future targets can project mints and training.
- Owned mints are finite shared resources, with a current-nature fallback. Unverified merchant timing never grants a free mint. Unknown catch nature is labelled as a neutral estimate.
- Mega form stats/types and supported held effects feed move rescoring and team diversity. Supported effects include type boosters, Muscle Band, Wise Glasses, Life Orb with a recoil penalty, Pikachu's Light Ball, Eviolite and Assault Vest. Assault Vest excludes status moves. Expert Belt stays conditional on hitting a weakness.
- All 340 referenced learnset/TM/Plus move IDs have baseline category/type metadata. Curated power overrides remain. Baseline powers and item multipliers are estimates pending complete Z-A calibration; scores are not exact damage/DPS.
- Future targets are independent of the current wallet, bag and held stones; compatible future TMs with unresolved routes are labelled assumptions. Target family retention and the unique-owned-starter safeguard remain.
- Fossil purchases and quest shards share budgets with evolution/Mega expenses. Bag and equipped item copies are counted separately. Unknown checkpoints unlock no catches.
- Named DLC stone reward plans added for SM139 (Raichu X/Y), SM141 (Crabominable) and SM197 (Lucario Z). Corrected gender matching for Mega Meowstic and per-member Dragon Ascent eligibility for Rayquaza. Fairy evolution checks now use full metadata.

## Coverage and limits

364 species, 127 additional normal form profiles/aliases, 2,369 reference encounter slots, 242 evolution rules, 505 curated routes (430 reviewed), 96 transformation profiles, 58 existing stone gates plus four named quest reward entries. Catalog coverage is not proof of earliest access.

Auto detection remains limited to the verified MM5 fingerprint and completed SM120 DLC access. Intermediate DLC tiers, portal/donut/survey conditions, some encounter objectives, mint-shop timing, special action counters and several stone routes remain unresolved. Current five-star/special-scan captures stay disabled. No real DLC save or Android device was available. See DEV12-AUDIT.md.

## Tests

Node 22+, no npm dependencies:

    node test-all.mjs
    node test-all.mjs "/path/to/private/save/directory"
    node test-browser-dev12.mjs [optional-path-to-save]

Chrome is required for the separate browser test; set CHROME_PATH if needed. It uses a local server and temporary browser profile outside the package. No fixture is bundled. Historical dev.5–11 scripts retain old count/cache expectations; test-full-dev12.mjs supersedes their full-data checks. TEST-RESULTS.txt records the final session checks.

## Privacy and license

Save bytes are read locally, never uploaded, modified or packaged. Only browser preferences and the directory permission handle persist. Full source, tests, inherited notices and GPL-3.0 license included; see NOTICE.txt. app.js/data.json are inherited legacy files; index.html uses app.mjs. This fan-made tool is not affiliated with Nintendo, Game Freak or The Pokémon Company.
