# UNRESOLVED — mmr.github.io

Review items from the six review files that no commit since `fc90ec9` resolves. Labels are those of the source files: `1. BUGS.md` (B, S), `2. CODE-REFACTOR.md` (R), `3. SECURITY-ISSUES.md`, `4. TEST-COVERAGE.md` (T), `5. ARCHITECTURE-IMPROVEMENTS.md` (A), `6. PACKAGE-IMPROVEMENTS.md` (P). Items a commit resolves only in part say what was left.

## 1. BUGS

### S2. Inserting a fragment shifts every later slot — no change needed
Kept in the review for the record. Saved sheets carry their own markup, so nothing to do.

(B3 reached the sheets with `lib/` rebuilt at `a6f914c`; S1 is done in `de4b9b9`, R1 in `af1fd60`, 2026-10-04.)

## 4. TEST-COVERAGE

### T1b. The upgrade page (A1 step 5) — S
A pure `upgradeSheet(html, latestTag): string`, with tests: URLs and the declared pin move from `@<old>/` to `@<latest>/`; the rest is byte-identical; an unpinned file gets pinned; an already-latest file is unchanged; a non-sheet is refused; each synced element gets a fresh room and password and loses its sync-state blob; an unshared sheet gets no room. Blocked on A1.

## 5. ARCHITECTURE

### A1. Saved sheets pinned to a release, with an upgrade page — steps 1, 3–6
Step 2 (the pin in `characterSheetDocument`) and the "every URL starts with `SITE_BASE`" check are done, and so is the library's save-time rewrite: both of @mmr/document's save paths now pin (its P9, 2026-10-04). Rooms are also met under the pinned release (its A9), so the upgrade page only has to re-mint `data-room`/`data-password` on each synced element. Open:
1. Tag the current release. Pinned sheets load from the tagged commit through jsDelivr.
3. Build `samples/upgrade.html` (does not exist), with an `upgrade` entry in `lib/` using shared-page's `mintRoom()`. Tests: T1b.
4. Run migrations once at boot when a sheet's schema is older (@mmr/document NEW-FEATURES F1).


### A3. CSS layering and neutral tokens
No `@layer` yet. Declare `@layer mmr-default, rpg-base, rpg-components, game-theme, game-sheet;` in `rpg.css`, move the shared rules into `rpg-components`, rename `--eon-*`, `--primary-color` and `--line-color` to the neutral set, and remove MC's five `!important`s. One step at a time, with screenshots (T5). Keep the old token names as aliases while any supported tag uses them.

*Why left:* the owner chose on 2026-10-04 to leave the large items for a later run. One step is taken: R1 (`af1fd60`) put the ruled fields behind the neutral `--rpg-field-line-height`, `--rpg-field-line-color` and `--rpg-field-rows`, and Eon III's `--eon-field-line-*` and MC's `--field-line-height` are gone.

### A4. The lib build moves into @mmr/document
`pack/build-lib.ts` still decides the bundle layout (one bundle per feature, `inlineDynamicImports`, the `mmr.documents.js` externals plugin). The library should build its own `dist/lib/` (@mmr/document ARCHITECTURE A2), leaving `build-lib.ts` as a copy of about 100 fewer lines. Waits on the library, where A2 was left for a later run (2026-10-04).



