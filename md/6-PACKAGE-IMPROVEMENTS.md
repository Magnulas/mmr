# 6-PACKAGE-IMPROVEMENTS — the site (mmr.github.io)

### SITE-P11. The docs leave out the policy module and point at moved files — Low
- **Where:** `docs/README.md:6-14` (the public interface) and `:69-91` (`characterSheetDocument`); `README.md:29` and `:31-43` (Layout); `TODO.md` (empty).
- **What:** `src/samples/content-security-policy.ts` (`sheetPolicy`, `upgradePagePolicy`, `SIGNALING`, `SheetRoots`), which three modules import, is not listed or described. `characterSheetDocument` is said to write the config "declaring that sharing touches only the sheet's grid", but it also declares the schema and the policy. The README cites `UNRESOLVED.md`, which is now `md/UNRESOLVED.md`, and its Layout table has no row for `samples/docs/rpg/<game>/characters/` (the legacy example `index.html` links), `samples/assets/fonts/` or `md/`. `TODO.md` is an empty file.
- **Fix:** add a "Content-Security-Policy" section to `docs/README.md` with the four exports and what each directive allows; mention the schema and the policy under `characterSheetDocument`; fix the path; add the three rows; delete `TODO.md` or put the open items in it.
- **Size:** S.
