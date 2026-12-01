# Pokémon Legends: Z-A Companion v1.1.0-dev.11
Development preview — Beta ROOT deployment. Data version 2026.12.01-draft.11.

## Install / migrate
1. Keep a backup of the existing Beta root (tag or backup branch). No repository writes are performed by the ZIP.
2. Extract this package. Upload its top-level files into the **Beta branch root**, NOT rebuild-preview. Preserve the artwork/ directory: create it with a file if using GitHub's web UI, then upload the 18 PNGs inside it. Root PWA icon files stay at root.
3. Keep the existing rebuild-preview folder for rollback. Legacy app.js/data.json/README.txt are not referenced by the new app; do not delete them until migration is confirmed. GitHub Pages should deploy Beta / root.
4. Open the root Pages URL. The old root worker may serve a cached older index initially. Reload after the service worker update / deployment. If the header stays old, use Chrome's site settings to clear only the old cache if possible, or unregister the old root service worker on desktop before reopening. Avoid clearing all site data unless necessary, since it removes saved directory permissions and checklists. Reinstall the root PWA if desired; preview installation has a different path and scope.
5. Confirm header v1.1.0-dev.11. Smart Mode reads the existing remembered handle on the same origin where available; reconnect or link the live directory if browser permission has expired.

## Roadmap
- With a validated linked or imported save, **no future phase tabs** are displayed. Only the current checkpoint and two build tables appear: Best Currently Owned Build, Best Currently Obtainable Build. Current party/boxes and satchel remain factual in Smart Mode. No duplicate recommendation panels.
- Standalone guide mode retains eight phase tabs when no save is connected. A remembered but inaccessible directory suppresses phase tabs until reconnect or disconnect.
- Mission 5 is inferred from the exact confirmed early-game quest-work pattern; not all missions can be automatically detected. If unknown, select your current mission under checkpoint controls; this derives the rank on entry. An optional rank override handles promotions completed mid-mission. A manual value must be updated when progress changes. Automatic Alpha unlock is based on completed Side Mission 001. Current actual Alpha/mastery flags are decoded separately.
- Both build tables use individual move rows and four-row spans to align Move Set with Where / How. Plans may include training to a practical estimated target level, and level-based evolution when appropriate. Owned early-obtained records are evaluated regardless of normal acquisition gates; obedience is checked against the capture/obedience level, not the trained level.

## Dev.11 core-engine audit
- Full reference coverage retained: 364 species, 127 additional normal form profiles/aliases, 2,369 encounter reference slots, 242 evolution routes. 505 curated records (430 reviewed, 74 catalog-only, 1 expired); reviewed includes 126 DLC records with conditional gates and 11 zone-floor-only additions. These counts are not proof of exact earliest access.
- Branch-aware evolution projection checks gender, level, resources, friendship, nature, known moves and documented actions. Unverified trades, location/beauty and special requirements remain conditional. Shared item and cash constraints apply.
- Save decoder reads 200 side-mission states and 17 DLC work keys. SM120 and SM188 provide initial-access and special-scan evidence; intermediate tier flags and survey-point/donut state not yet mapped. Five-star and special-scan captures are not enabled as current candidates merely on completion of SM188. Independent provisional DLC target calculated once access is detected.
- 96 battle-form stat entries, 58 Mega Stone gate entries; single planned Mega/Primal transformation, actual stats/types and stone affordability. Missing gates and exact battle modeling prevent certified optimality. Starter safeguard retained pending completion.
- See DEV11-AUDIT.md and updated ACQUISITION-COVERAGE.tsv / ACQUISITION-ROUTES.tsv. No runtime network or save writes. Android visual acceptance remains untested.

## Test
`node test-dev11.mjs /path/to/main` (Node 22+), `node test-dev9.mjs /path/to/main`, `node test-acquisition-dev8.mjs /path/to/main`, `node test-parser.mjs /path/to/main ...`. Earlier version-specific tests and audit files are historical. Tests do not write saves.

## Sources and license
PKHeX (GPL-3.0), FlagsEditorEXPlugin quest keys, Serebii and Playtested encounter references. See NOTICE.txt and LICENSE.txt. Pokémon artwork is attributed to the PokeAPI sprites collection and original rights holders. This fan-made tool is not affiliated with Nintendo, Game Freak or The Pokémon Company.
