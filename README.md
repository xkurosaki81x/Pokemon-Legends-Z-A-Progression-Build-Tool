# Pokémon Legends: Z-A Companion v1.1.0-dev.7
Development preview — Beta ROOT deployment. Data version 2026.12.01-draft.7.

## Install / migrate
1. Keep a backup of the existing Beta root (tag or backup branch). No repository writes are performed by the ZIP.
2. Extract this package. Upload its top-level files into the **Beta branch root**, NOT rebuild-preview. Preserve the artwork/ directory: create it with a file if using GitHub's web UI, then upload the 18 PNGs inside it. Root PWA icon files stay at root.
3. Keep the existing rebuild-preview folder for rollback. Legacy app.js/data.json/README.txt are not referenced by the new app; do not delete them until migration is confirmed. GitHub Pages should deploy Beta / root.
4. Open the root Pages URL. The old root worker may serve a cached older index initially. Reload after the service worker update / deployment. If the header stays old, use Chrome's site settings to clear only the old cache if possible, or unregister the old root service worker on desktop before reopening. Avoid clearing all site data unless necessary, since it removes saved directory permissions and checklists. Reinstall the root PWA if desired; preview installation has a different path and scope.
5. Confirm header v1.1.0-dev.7. Smart Mode reads the existing remembered handle on the same origin where available; reconnect or link the live directory if browser permission has expired.

## Roadmap
- With a validated linked or imported save, **no future phase tabs** are displayed. Only the current checkpoint and two build tables appear: Best Currently Owned Build, Best Currently Obtainable Build. Current party/boxes and satchel remain factual in Smart Mode. No duplicate recommendation panels.
- Standalone guide mode retains eight phase tabs when no save is connected. A remembered but inaccessible directory suppresses phase tabs until reconnect or disconnect.
- Mission 5 is inferred from the exact confirmed early-game quest-work pattern; not all missions can be automatically detected. If unknown, select your current mission under checkpoint controls; this derives the rank on entry. An optional rank override handles promotions completed mid-mission. A manual value must be updated when progress changes. Automatic Alpha unlock is based on completed Side Mission 001. Current actual Alpha/mastery flags are decoded separately.
- Both build tables use individual move rows and four-row spans to align Move Set with Where / How. Plans may include training to a practical estimated target level, and level-based evolution when appropriate. Owned early-obtained records are evaluated regardless of normal acquisition gates; obedience is checked against the capture/obedience level, not the trained level.

## Acquisition and optimization audit preview
- 334 encounter/acquisition records across 20 Wild Zones, city encounters, trades, gifts, fossils and selected legendary routes. 207 reviewed records enabled (including some minimum-level-only records); 126 catalog-only and one expired event are excluded from new catches. Catalogued does not mean every encounter, spawn level, mission objective, or acquisition route is verified. Full city, DLC, gift/fossil and legendary data remain incomplete.
- 221 base-form personal profiles from PKHeX (stats, level-up learnsets and 160 TM compatibility flags each), plus 340 mastery indices. All enabled acquisition records have a base-form profile. Form-specific scoring remains incomplete.
- Provisional main-story and base-game postgame targets are selected from reviewed candidates at estimated late-game training levels, not from a fixed roster. Limited beam search considers attack coverage, type diversity, defensive overlap, offensive roles, approximate stats and a small Mega eligibility bonus. Not an exhaustive or proven optimum; no exact real-time DPS, full Mega stat/stone or upcoming boss evaluation. DLC uses a clearly labeled base-game postgame fallback; independent DLC targets are not complete. The starter is not forced into the target. Preserve valuable Pokémon until target audit is complete.
- Eligible target families are selected before temporary slots. Owned target members above the obedience limit are marked development-only if no eligible replacement is available. Resource constraints still apply (exclusive choices, consumable stones and trade inputs); conflicts can prevent a simultaneous full build. Selected friendship paths and owned-stone evolution included; trade evolutions are identified but not assumed executable. Mega items are considered only if in the save and conservatively after MM10. Future target stone availability is assumed for the reviewed stone evolutions, not a verified per-checkpoint item-acquisition audit.
- No new manual Pokémon/item inputs. Two six-column build tables and automatic read-only linkage are preserved; no separate target table. Unknown mission still requires temporary manual checkpoint selection. Research target and current move/held-item source coverage remain partial.
- 18 locally bundled portraits, unchanged; additional artwork could not be fetched during this build. All bundled assets remain offline-capable. No online image requests for owned species. Missing portrait does not block a Pokémon from evaluation.
- Real browser navigation in development environment was blocked by administrator policy. Parser/optimizer and module syntax tests passed; dev.6 graphical browser, Android acceptance and real service-worker upgrade remain untested.
- Save bytes stay on the device. The tool opens directories with read permission, never writes game files, and validates hashes before updating its in-memory snapshot. No server upload of save data. Original saves and repository are not modified by this package.

## Test
`node test-dev7.mjs /path/to/main /path/to/backup ...` (Node 22+). Does not write save files. See DEV7-AUDIT.md; TEST-RESULTS.txt describes the earlier dev.6 baseline.

## Sources and license
PKHeX (GPL-3.0), FlagsEditorEXPlugin quest keys, Serebii and Playtested encounter references. See NOTICE.txt and LICENSE.txt. Pokémon artwork is attributed to the PokeAPI sprites collection and original rights holders. This fan-made tool is not affiliated with Nintendo, Game Freak or The Pokémon Company.


## Dev.7 delta
See [DEV7-AUDIT.md](DEV7-AUDIT.md). Counts in the preceding dev.6 baseline are historical.
