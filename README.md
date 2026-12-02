# Pokémon Legends: Z-A Companion v1.1.0-dev.14

Full standalone Beta-root release, reconstructed from the accepted Work dev.12 package and Work transcript. Locked main-story finale: Feraligatr, Gardevoir, Lucario, Garchomp, Tyranitar, Charizard. Postgame/DLC targets separate and provisional. No GitHub writes.

## Install
Extract the ZIP contents into the existing Beta branch root, preserving artwork/. All modules must travel together; no build step or dependency installation. Serve via HTTPS or localhost. Refresh until header shows dev.14. Keep previous deployment for rollback. Save access remains read-only and local.

## Changes
See DEV14-AUDIT.md, DATA-AUDIT.json, ACQUISITION-COVERAGE.tsv, ACQUISITION-ROUTES.tsv and TEST-RESULTS.txt. Current recommendation tables preserve the locked development paths, distinguish obedience, permit substantial temporary battle-ready substitutes, prefer fixed Alphas, and compare effective nature, moves, cooldown, held items and Mega forms. Corrected story and TM gates and audited all 364 base profiles. Important limitations remain in exact encounter objectives and real-time combat modeling.

## Tests
Node 22+: `npm test` for new policy suite, `node test-all.mjs [path/to/save]` for current regression suite, `node verify-package.mjs` for content integrity. `CHROME_PATH=/path/to/chromium node test-browser-dev14.mjs [path/to/save]` for optional browser smoke. Browser smoke could not complete in the release environment because localhost navigation is blocked. No private save fixtures included. Historical test scripts document earlier versions and may have obsolete expectations. app.js/data.json are inherited legacy files; index.html uses app.mjs.
