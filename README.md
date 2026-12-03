# Pokémon Legends: Z-A Companion v1.1.0-dev.20

Full standalone Beta-root release. Upgrade directly from dev.14 through dev.19. Locked main-story finale: Feraligatr, Gardevoir, Lucario, Garchomp, Tyranitar, Charizard. Postgame/DLC targets separate and provisional. Beta development release; main remains unchanged.

## Install
Extract ZIP contents into the existing Beta branch root, preserving artwork/, tests/ and the hidden .github/ directory. All modules must travel together; no build step or dependency installation is needed to use the PWA. Serve via HTTPS or localhost. Refresh until header shows dev.20. Keep previous deployment for rollback. Save access remains read-only and local.

## Changes
See DEV20-AUDIT.md for corrected form routes, form classification, one-time capture gates and evolution item source audit. Acquisition finalization remains incomplete.
See DEV19-AUDIT.md for confirmed trade evolutions, evolution-item purchase gates, selected Fighting-type portal pools, city/quest corrections, and detailed form/evolution eligibility reports. Acquisition finalization remains incomplete.
See DEV18-AUDIT.md for conditional legendary eligibility, DLC tiers, coverage exports and CI correction; DEV17-AUDIT.md for the preceding acquisition expansion.
See DEV16-AUDIT.md for the anti-starvation development policy and concrete training/evolution milestones, DEV15-AUDIT.md for simplified nature labels, and DEV14-AUDIT.md for earlier data corrections. The effort table can reserve an eligible target family's development slot even when a temporary battle choice is stronger. The first table still compares practical owned, obedient candidates. Exact acquisition and battle-model limitations remain.

## Tests
Node 22+: `npm test` for current engine suites; `node test-all.mjs [path/to/save]` for private checkpoint tests; `node verify-package.mjs` for package integrity. `node test-dev16.mjs [path/to/the-specific-reported-save]` for the MM7 regression. GitHub Actions (Ubuntu 24.04, Playwright 1.56.1) runs browser/mobile/offline tests automatically after deployment. Dev.17 CI exposed a hidden mission selector in the browser test; dev.18 corrects the UI sequence. See TEST-RESULTS.txt for local results; GitHub run status is external to this package. No private save fixtures included. Historical test scripts document earlier versions and may have obsolete expectations. app.js/data.json are inherited legacy files; index.html uses app.mjs.
