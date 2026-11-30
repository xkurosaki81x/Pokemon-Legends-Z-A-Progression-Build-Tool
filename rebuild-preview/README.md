# Pokémon Z-A Progression Companion — v1.1.0-dev.2

Development preview. Update the existing `Beta/rebuild-preview/` directory, not the root application. Extract ZIP and upload every included file together, replacing same-named files. Includes new `names.mjs` and `live-read.mjs` modules. No game save files are included. Original parser attribution and GPL-3.0 license are preserved.

## Changes
- Persist and restore directory handle through existing IndexedDB database; check the stored handle after writing, surface storage errors, distinguish remembered folder from granted permission. Refresh / Reconnect requests read-only permission via user click. Android may still discard handles or permissions; if so relink the specific live folder.
- Live read compares size and modification timestamp before/after validation, retries up to three attempts, keeps last valid RAM snapshot on failure. Never writes to the save. Shows save modification time and last successful read time separately.
- 1,025 National Dex species names (plus Egg index), 344 move lookup entries (includes no-move index), 376 non-TM item lookup entries (includes None), 160 TM names. All sourced from PKHeX references. Form-specific names and unknown/unmapped IDs still need audit; numeric fallback remains.
- Satchel categories: Medicine, Poké Balls, Berries, Other Items, TMs, Mega Stones, Treasures, Key Items. Other DLC pouch appears if present. Horizontal scrolling; counts and selected category. TM rows use remapped numbers.
- Corrected Bubble Beam ID in the draft guide; added DLC TM names without inventing acquisition or compatibility information. Existing phase structure and checklist keys retained. Updated cache name and precache list.

## Android verification
1. Open existing `rebuild-preview/` URL and refresh until header shows **v1.1.0-dev.2**. Do not clear site data by default; that deletes saved handles and checklist.
2. Smart Mode: link the exact folder containing live `main` if necessary. Reload page, reopen Smart Mode. Expected: restored and refreshed, or remembered with Refresh / Reconnect. If browser did not restore the handle, report exact status text.
3. Check species names, notably Pidgey, Pichu, Pikachu; check all eight satchel tabs and quantities.
4. Save normally in-game, switch back; inspect last successful read and save-modified timestamps. If permission expired, tap Refresh / Reconnect. If read fails temporarily, prior valid snapshot remains in memory. Keep normal emulator backups.
5. After loading online, test offline access. No decoded save contents are persisted to disk or uploaded. After offline reload, linked folder permission may be needed again.

## Pending work
Automatic mission/phase mapping, task-level research, fully verified team selection and progression, nature and evolution delay advice, all TM acquisition and compatibility data, held item and Mega Stone gates, complete forms and artwork, browser/Android offline and persistence validation. No final gameplay optimization claims. Guide targets remain drafts. Source code is based on the independent audit and previous dev.1 package, not old session transcripts.
