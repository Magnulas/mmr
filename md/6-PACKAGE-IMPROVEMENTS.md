# 6-PACKAGE-IMPROVEMENTS — the site (mmr.github.io)

### SITE-P3. A rules pass over the sheets' formulas — Owner (carried forward, re-checked 2026-10-08)
- **Where:** the `data-fx-*` attributes of `samples/docs/rpg/<game>/html/*.html`.
- **What:** `validate` checks that each formula is sound (its selector, the ids it names, the names it reads), not that it computes what the rulebook says.
- **Left:** the owner, who has the rulebooks.
- **Size:** M.

### SITE-P5. About 13 MB of assets no sheet references — Owner (carried forward, re-checked 2026-10-08)
- **Where:** `samples/assets/fonts/` (the Goudy italics and webfonts, MedievalSharp), `samples/docs/rpg/Eon-III/assets/fonts/eon-3.*`, `samples/docs/rpg/Eon-V/assets/images/frame2.png` and `helmgast/aspekter/*.svg`, six images of `samples/docs/rpg/Mutant-Chronicles-III/assets/images/`.
- **What:** re-checked with `npm run validate`: still 44 of its 47 warnings. The other three are Eon V's `img` rule for dropped pictures (reported twice) and print.css's `body ~ *` for the runtime's notices, which match only at runtime.
- **Left:** delete them, or document why they stay (unpinned saved copies may still load some from the live site).
- **Size:** S.

### SITE-P8. `validate` does not check that `lib/` and `mmr.default.css` come from the pinned submodule — Medium
- **Where:** `pack/validate.ts:13-17` (`stale` covers the built sheets and the upgrade page only), `pack/build-lib.ts:16`, `pack/build.ts:10-11` (the copy of `mmr.default.css`).
- **What:** both are committed build output of the submodule. Nothing records which submodule commit they were built from, so a submodule bump committed without `npm run build` publishes old bundles with no warning (SITE-B23).
- **Fix:** have `build-lib.ts` write `lib/build.json` with `git -C mmr rev-parse HEAD` and whether the submodule's tree was clean (`git -C mmr status --porcelain` empty), and have `validate` report an error when it differs from the submodule's `HEAD` or the tree was dirty, and when `samples/assets/css/mmr.default.css` differs from what `build.ts` would write. Rebuilding `lib/` inside `validate` to compare would also work, but it takes a full vite build.
- **Size:** S.

### SITE-P9. The site runs vitest without declaring it, and has no coverage script — Low
- **Where:** `package.json:28-29` (`test`, `test:sheets`) and its `devDependencies` (`:34-47`), which list neither `vitest`, `@vitest/coverage-v8` nor `typescript`.
- **What:** they are installed only because workspace packages under `mmr/packages/` declare them and npm hoists them. A package that stops needing one, or a different hoisting, removes the site's test runner. The coverage numbers in `4-TEST-COVERAGE.md` needed a hand-written command.
- **Fix:** add `vitest`, `@vitest/coverage-v8` and `typescript` to `devDependencies` at the versions the packages use, and `"test:coverage": "vitest run --coverage --coverage.include=src/** --coverage.include=pack/**"` (or a `coverage` block in `vitest.config.ts`).
- **Size:** S.

### SITE-P10. The new-features plan cites source files that were deleted — Low
- **Where:** `md/NEW-FEATURES-PLAN.md`, the Source column: WC-N1 to WC-N16 cite `mmr/packages/web-components/NEW-FEATURES.md`, and the other 49 feature rows cite `mmr/NEW-FEATURES.md`, `NEW-FEATURES.md` (SITE-N1) or another package's `NEW-FEATURES.md`. The required-change rows cite `6. PACKAGE-IMPROVEMENTS.md`-style names.
- **What:** every one of those files was deleted on 2026-10-06 when the open items moved to `md/UNRESOLVED.md` (for web-components, `mmr` `45af403`). A feature's description now exists only in git history; the plan keeps a title and a one-line note. The paths are also relative to the repository root, while the plan sits in `md/`.
- **Fix:** cite each source with the commit before its deletion (`` `mmr/packages/web-components/NEW-FEATURES.md` at `45af403^` ``, readable with `git -C mmr show 45af403^:packages/web-components/NEW-FEATURES.md`), or move each feature's description into its package's `8-NEW-FEATURES.md` and cite that. Point the required-change rows at `md/UNRESOLVED.md` or the current `N-*.md` file.
- **Size:** S (the commits), M (moving the descriptions).

### SITE-P11. The docs leave out the policy module and point at moved files — Low
- **Where:** `docs/README.md:6-14` (the public interface) and `:69-91` (`characterSheetDocument`); `README.md:29` and `:31-43` (Layout); `TODO.md` (empty).
- **What:** `src/samples/content-security-policy.ts` (`sheetPolicy`, `upgradePagePolicy`, `SIGNALING`, `SheetRoots`), which three modules import, is not listed or described. `characterSheetDocument` is said to write the config "declaring that sharing touches only the sheet's grid", but it also declares the schema and the policy. The README cites `UNRESOLVED.md`, which is now `md/UNRESOLVED.md`, and its Layout table has no row for `samples/docs/rpg/<game>/characters/` (the legacy example `index.html` links), `samples/assets/fonts/` or `md/`. `TODO.md` is an empty file.
- **Fix:** add a "Content-Security-Policy" section to `docs/README.md` with the four exports and what each directive allows; mention the schema and the policy under `characterSheetDocument`; fix the path; add the three rows; delete `TODO.md` or put the open items in it.
- **Size:** S.
