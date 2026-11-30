# Pokémon Legends: Z-A Companion v1.1.0-dev.5
Development preview — Beta ROOT deployment. Data version 2026.12.01-draft.5.

## Install / migrate
1. Keep a backup of the existing Beta root (tag or backup branch). No repository writes are performed by the ZIP.
2. Extract this package. Upload its top-level files into the **Beta branch root**, NOT rebuild-preview. Preserve the artwork/ directory: create it with a file if using GitHub's web UI, then upload the 18 PNGs inside it. Root PWA icon files stay at root.
3. Keep the existing rebuild-preview folder for rollback. Legacy app.js/data.json/README.txt are not referenced by the new app; do not delete them until migration is confirmed. GitHub Pages should deploy Beta / root.
4. Open the root Pages URL. The old root worker may serve a cached older index initially. Reload after the service worker update / deployment. If the header stays old, use Chrome's site settings to clear only the old cache if possible, or unregister the old root service worker on desktop before reopening. Avoid clearing all site data unless necessary, since it removes saved directory permissions and checklists. Reinstall the root PWA if desired; preview installation has a different path and scope.
5. Confirm header v1.1.0-dev.5. Smart Mode reads the existing remembered handle on the same origin where available; reconnect or link the live directory if browser permission has expired.

## Roadmap
- With a validated linked or imported save, **no future phase tabs** are displayed. Only the current checkpoint and two build tables appear: Best Currently Owned Build, Best Currently Obtainable Build. Current party/boxes and satchel remain factual in Smart Mode. No duplicate recommendation panels.
- Standalone guide mode retains eight phase tabs when no save is connected. A remembered but inaccessible directory suppresses phase tabs until reconnect or disconnect.
- Mission 5 is inferred from the exact confirmed early-game quest-work pattern; not all missions can be automatically detected. If unknown, select your current mission under checkpoint controls; this derives the rank on entry. An optional rank override handles promotions completed mid-mission. A manual value must be updated when progress changes. Automatic Alpha unlock is based on completed Side Mission 001. Current actual Alpha/mastery flags are decoded separately.
- Both build tables use individual move rows and four-row spans to align Move Set with Where / How. Plans may include training to a practical estimated target level, and level-based evolution when appropriate. Owned early-obtained records are evaluated regardless of normal acquisition gates; obedience is checked against the capture/obedience level, not the trained level.

## Verified data and limitations
- 108 base-form personal profiles from PKHeX Z-A reference binary data: stats, level-up learnsets and 160 TM compatibility flags per profile. 340 mastery indices. Exact game-specific cooldown/range/damage simulation is not implemented; move and team scoring is heuristic. Training targets are estimates. Acquisition coverage is strongest in the early wild zones, incomplete for city encounters, later zones, DLC, special evolutions, boss matching and held-item / Mega gates. Research target is derived only from included reward moves, not a complete estimate of reachable tasks. The two suggested teams are provisional and not an exhaustive proof of optimality. Unknown owned species/forms receive limited fallback scoring. Only level-based evolution is planned automatically; stone, friendship, and trade paths remain under review. The existing TM catalogue includes source entries that still need verification.
- 18 locally bundled portraits, unchanged; additional artwork could not be fetched during this build. All bundled assets remain offline-capable. No online image requests for owned species. Missing portrait does not block a Pokémon from evaluation.
- Real browser navigation in development environment was blocked by administrator policy. DOM simulation and parser/optimizer tests passed; Android acceptance and real root service-worker upgrade remain to be tested.
- Save bytes stay on the device. The tool opens directories with read permission, never writes game files, and validates hashes before updating its in-memory snapshot. No server upload of save data. Original saves and repository are not modified by this package.

## Test
`node test-dev5.mjs /path/to/main /path/to/backup ...` (Node 22+). Does not write save files. See TEST-RESULTS.txt.

## Sources and license
PKHeX (GPL-3.0), FlagsEditorEXPlugin quest keys, Serebii and Playtested encounter references. See NOTICE.txt and LICENSE.txt. Pokémon artwork is attributed to the PokeAPI sprites collection and original rights holders. This fan-made tool is not affiliated with Nintendo, Game Freak or The Pokémon Company.
