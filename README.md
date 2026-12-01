# Pokémon Legends: Z-A Companion v1.1.0-dev.10
Development preview — Beta ROOT deployment. Data version 2026.12.01-draft.10.

## Install / migrate
1. Keep a backup of the existing Beta root (tag or backup branch). No repository writes are performed by the ZIP.
2. Extract this package. Upload its top-level files into the **Beta branch root**, NOT rebuild-preview. Preserve the artwork/ directory: create it with a file if using GitHub's web UI, then upload the 18 PNGs inside it. Root PWA icon files stay at root.
3. Keep the existing rebuild-preview folder for rollback. Legacy app.js/data.json/README.txt are not referenced by the new app; do not delete them until migration is confirmed. GitHub Pages should deploy Beta / root.
4. Open the root Pages URL. The old root worker may serve a cached older index initially. Reload after the service worker update / deployment. If the header stays old, use Chrome's site settings to clear only the old cache if possible, or unregister the old root service worker on desktop before reopening. Avoid clearing all site data unless necessary, since it removes saved directory permissions and checklists. Reinstall the root PWA if desired; preview installation has a different path and scope.
5. Confirm header v1.1.0-dev.10. Smart Mode reads the existing remembered handle on the same origin where available; reconnect or link the live directory if browser permission has expired.

## Roadmap
- With a validated linked or imported save, **no future phase tabs** are displayed. Only the current checkpoint and two build tables appear: Best Currently Owned Build, Best Currently Obtainable Build. Current party/boxes and satchel remain factual in Smart Mode. No duplicate recommendation panels.
- Standalone guide mode retains eight phase tabs when no save is connected. A remembered but inaccessible directory suppresses phase tabs until reconnect or disconnect.
- Mission 5 is inferred from the exact confirmed early-game quest-work pattern; not all missions can be automatically detected. If unknown, select your current mission under checkpoint controls; this derives the rank on entry. An optional rank override handles promotions completed mid-mission. A manual value must be updated when progress changes. Automatic Alpha unlock is based on completed Side Mission 001. Current actual Alpha/mastery flags are decoded separately.
- Both build tables use individual move rows and four-row spans to align Move Set with Where / How. Plans may include training to a practical estimated target level, and level-based evolution when appropriate. Owned early-obtained records are evaluated regardless of normal acquisition gates; obedience is checked against the capture/obedience level, not the trained level.

## Dev.10 acquisition and optimization audit
- 364/364 Pokédex base-species profiles, 127 additional form profiles/aliases, 2,369 raw wild-reference slots, 242 evolution rules. All species have at least one catalogued acquisition or evolution path. 384 curated rows, 293 reviewed for progression filtering; 90 catalog-only and one expired. See [DEV10-AUDIT.md](DEV10-AUDIT.md), [ACQUISITION-COVERAGE.tsv](ACQUISITION-COVERAGE.tsv), and [ACQUISITION-ROUTES.tsv](ACQUISITION-ROUTES.tsv).
- Not all catalogued encounters are recommendation-ready. Exact city, DLC, form/evolution, event and other availability gates remain incomplete. DLC target falls back to the base-game postgame plan. Independent targets and combat scoring are provisional. All existing dev.9 team, item and move logic remains in place, with expanded profiles and safe family/level evolution data.
- 18 locally bundled portraits. Missing artwork does not block evaluation. Save bytes stay on the device and are read-only; no runtime network calls to game data providers or upload of save data.
- Actual Android visual acceptance and service-worker migration remain untested.

## Test
`node test-dev10.mjs /path/to/main` (Node 22+), `node test-dev9.mjs /path/to/main`, `node test-acquisition-dev8.mjs /path/to/main`, `node test-parser.mjs /path/to/main ...`. See DEV10-AUDIT.md and TEST-RESULTS.txt. Tests do not write save files.

## Sources and license
PKHeX (GPL-3.0), FlagsEditorEXPlugin quest keys, Serebii and Playtested encounter references. See NOTICE.txt and LICENSE.txt. Pokémon artwork is attributed to the PokeAPI sprites collection and original rights holders. This fan-made tool is not affiliated with Nintendo, Game Freak or The Pokémon Company.
