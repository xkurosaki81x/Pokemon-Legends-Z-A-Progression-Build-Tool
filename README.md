# Pokémon Legends: Z-A Companion v1.1.0-dev.17

Full standalone Beta-root release. Upgrade directly from dev.14, dev.15 or dev.16. Locked main-story finale: Feraligatr, Gardevoir, Lucario, Garchomp, Tyranitar, Charizard. Postgame/DLC targets separate and provisional. No GitHub writes.

## Install
Extract ZIP contents into the existing Beta branch root, preserving artwork/, tests/ and the hidden .github/ directory. All modules must travel together; no build step or dependency installation is needed to use the PWA. Serve via HTTPS or localhost. Refresh until header shows dev.17. Keep previous deployment for rollback. Save access remains read-only and local.

## Changes
See DEV17-AUDIT.md for the acquisition audit, new routes, remaining gaps and reproducible coverage exports.
See DEV16-AUDIT.md for the anti-starvation development policy and concrete training/evolution milestones, DEV15-AUDIT.md for simplified nature labels, and DEV14-AUDIT.md for earlier data corrections. The effort table can reserve an eligible target family's development slot even when a temporary battle choice is stronger. The first table still compares practical owned, obedient candidates. Exact acquisition and battle-model limitations remain.

## Tests
Node 22+: `npm test` for current engine suites; `node test-all.mjs [path/to/save]` for private checkpoint tests; `node verify-package.mjs` for package integrity. `node test-dev16.mjs [path/to/the-specific-reported-save]` for the MM7 regression. GitHub Actions (Ubuntu 24.04, Playwright 1.56.1) runs browser/mobile/offline tests automatically after deployment. Dev.17 GitHub browser execution pending. No private save fixtures included. Historical test scripts document earlier versions and may have obsolete expectations. app.js/data.json are inherited legacy files; index.html uses app.mjs.
