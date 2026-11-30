# Pokémon Z-A Progression Companion — v1.1.0-dev.1

**Development preview; not a complete or certified walkthrough.** Baseline: Beta commit fcd04143bfd600dd9c6243846180fd93401ba802. Rebuild is an independent package; no repository or original game files have been altered. Keep a copy of the existing Beta before deployment. Parser format references: PKHeX (GPL-3.0), see NOTICE.txt and LICENSE.txt.

## Try it
1. Extract the distribution ZIP into a separate test directory on your HTTPS static host (or use localhost). For GitHub Pages, a new folder such as `rebuild-preview/` on the branch used for your Pages deployment is safer than replacing the current root. Upload all the files together; old `app.js`/`data.json` are not used by this preview.
2. Open the preview URL using Chrome for Android 132 or newer. The browser must support the File System Access API; some Android providers may restrict it despite a shared folder location.
3. Smart Mode > Link save folder > select the specific Pokémon save directory containing `main` (not the entire `NSW/Saves` tree, nor a backup parent). The reader requests read permission only. Alternatively extract a backup ZIP and choose the raw `main` with Import main file.
4. Compare the imported party/research values with your game. Save normally in the emulator, switch back, then check the last successful read time. Refresh manually if needed. If Android prompts again, tap Refresh and grant read permission. A failed read preserves the last successful in-memory snapshot. Disconnect forgets the saved folder handle and clears the snapshot. No game file is changed, and no game data is sent to a server.
5. Guide mode is independent of the save; select the story phase manually until mission flags are mapped. The checkboxes are optional planning reminders, not a save inventory. Old row-position checkboxes are intentionally not migrated because the new rows are not equivalent.

## Implemented
Version tracking, 8 horizontal phase tabs, draft team progression, source notes, conditional level and TM sources, nature and evolution advice, provisional Mable targets, 107 base-game TM records, read-only binary validation and decoding, party and box view, nature and effective nature, equipped moves, items, inventory, research level and claim state, TM ownership, move comparison, directory handle persistence, automatic refresh on visibility/focus, manual import fallback, offline app shell, stable checklist keys. No external artwork or runtime requests for save data. Unknown lookup IDs remain numeric.

## Not yet complete
Mission flag mapping, automatic phase detection, complete species/move/item labels, DLC TM catalogue, full TM compatibility, verified all-phase builds, nature mint acquisition, research task mapping and feasible target proofs, held item and mega gate verification, artwork, final main-game/DLC roster optimization, all evolution-delay tests, real Android folder permission and install tests. Phase 1 is an initial checked guide, phases 2–7 are draft candidate targets (not guaranteed by mission), DLC has a research scaffold only. Starter route tailored to Totodile because the confirmed save uses it; other starters require their own plan. This version does not read ZIPs directly or infer progress from party levels. No save data included in the package.

## Development tests
Node.js parser: all 11 real binary backups accepted, expected latest snapshot totals, one corrupted copy rejected. Browser test is documented in TEST-RESULTS.txt. Serve via HTTPS or localhost; not file://. To test a raw save on Node 22: `node --input-type=module -e "import {parseSave} from './save-parser.mjs'; import fs from 'node:fs'; console.log(await parseSave(fs.readFileSync(process.argv[1])))" /path/to/main`.
