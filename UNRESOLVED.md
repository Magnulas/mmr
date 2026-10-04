# UNRESOLVED — mmr.github.io

Review items from the six review files that no commit since `fc90ec9` resolves. Labels are those of the source files: `1. BUGS.md` (B, S), `2. CODE-REFACTOR.md` (R), `3. SECURITY-ISSUES.md`, `4. TEST-COVERAGE.md` (T), `5. ARCHITECTURE-IMPROVEMENTS.md` (A), `6. PACKAGE-IMPROVEMENTS.md` (P). Items a commit resolves only in part are in the last section, with what its message says was left.

## 1. BUGS

### B1. Submodule URL is a local mount — High
`.gitmodules:3` is still `url = /mnt/hgfs/git/mmr`. Nothing outside this machine can clone and build. Needs the library repo published first. Blocks A2 and S3.

### B3. Copying a cell duplicates the label ids the build adds — Medium
`nameFields` (`src/samples/docs/rpg/character-sheet-content.ts`) gives labels `id="rpg-label-N"`, and the control panel copies with `cloneNode(true)`. A copy's fields keep pointing at the original's id. P1 added more `aria-labelledby` references of this kind (row and column headers, counters), so more fields are affected now. Fix is a request to web-components: re-mint ids and rewrite `aria-labelledby`, `for` and `href="#…"` inside a copy. Also covers S1.

*Fixed in the library, not yet on the site (2026-10-04):* web-components' `freshCopy` (used by every copy and Ctrl-drag copy) re-mints each id in a copy and rewrites `for`, the `aria-*` id references, `headers`, `href="#…"` and `url(#…)` inside it. It reaches the sheets when `lib/` is rebuilt together with the `mmr` gitlink.

### B10. Three `<thead>`s in one table (Eon V Beväpning) — Low
`samples/docs/rpg/Eon-V/html/025 beväpning.html` still has three `<thead>`s. `validate` still warns about it. Use one `<thead>` and make the other two header rows in `<tbody>`, or split the table.

*Left for a decision (2026-10-04):* both fixes change the sheet's layout. Split into three tables, each table sizes its own columns, so the three sections no longer line up and "Skydd" crowds "Egenskaper" (checked in Chromium). As header rows inside `<tbody>`, they become rows `mmr-table` lets the player drag and delete. What the three `<thead>`s broke is fixed: the build named the fields under the second and third heading row after the first one's headings (Hugg, Kross… for the ranged weapons). It now takes each body's own `<thead>`.

### S1. Copying a cell duplicates ids and radio groups — Medium
`#VINIT`, `#FÖR`, `#total-belastning`, `#name` and others in repeatable cells, and the radio groups `vapenarm` and `belastning`. Formulas bind the first match, so a copy reads the original's inputs. Use `closest(...)` in copyable cells, and request radio-name re-minting from web-components together with B3.

*Partly done (2026-10-04):* the radio groups are renamed in a copy by web-components' `freshCopy` (with B3, waiting on the `lib/` rebuild). *Left:* the formulas. A copy's ids are now re-minted (`FÖR` → `FÖR-2`), so `closest(...) #FÖR` would find nothing inside a copy. A copy's formulas can only find their own fields through something else: a standard attribute per field (`name` or a class) read with `closest(...)`, or the document rewriting formula selectors in a copy. That is a choice about the sheets' markup, for the owner. Formulas select an id defined in their own fragment in Eon III (005, 010, 011, 014, 020), Eon V (023) and MC (003, 009).

### S2. Inserting a fragment shifts every later slot — no change needed
Kept in the review for the record. Saved sheets carry their own markup, so nothing to do.

### S3. The published URL is unconfirmed — Low
`siteBase` in `pack/sheets.ts:18` is `https://magnulas.github.io/mmr/`. If the repo is `mmr.github.io`, Pages serves it from the user root or `/mmr.github.io/`, and every sheet's CSS and JS would 404. Can be confirmed only once B1's remote exists. Set `SITE_BASE` in the Pages workflow (A2).

## 2. CODE-REFACTOR

### R1. Ruled writing fields, one rule in `rpg.css` — S
Eon III `eon.css` and MC `mutant-chronicles.css` carry the same `field-sizing` plus `repeating-linear-gradient` rule under different token names. Move to `rpg.css` behind `--rpg-field-line-height` and `--rpg-field-line-color`. Open question: MC rules every textarea, Eon III only `details > textarea` and `td > textarea`. Needs before and after screenshots (T5).

*Why left:* the open question decides the shared rule's selector. Whether every textarea is ruled, or only the ones in a `details` or a `td`, is the owner's call. The screenshot tools are in place (`.cache/review-tools/after.mjs`).

## 3. SECURITY

No unresolved items. SEC1 and SEC2 are done. The "Linked from @mmr/document" notes stay relevant once A1 is built:
- protect release tags and the branch Pages publishes (tag ruleset, reviewed PRs);
- consider Subresource Integrity on the two pinned `<script>`s;
- the upgrade page must read the user's file locally and never upload it.

## 4. TEST-COVERAGE

### T1b. The upgrade page (A1 step 5) — S
A pure `upgradeSheet(html, latestTag): string`, with tests: URLs and the declared pin move from `@<old>/` to `@<latest>/`; the rest is byte-identical; an unpinned file gets pinned; an already-latest file is unchanged; a non-sheet is refused; each synced element gets a fresh room and password and loses its sync-state blob; an unshared sheet gets no room. Blocked on A1.

### T5. Browser smoke test of the built sheets — M
The Playwright scripts used in P6 live untracked in `.cache/review-tools/`, because Playwright is installed only transitively. A committed test needs `playwright` (or `@playwright/test`) as a declared dev dependency, which is for the owner to add. The test would check, per sheet: no console error, every `document.mmr.statuses` is `ok`, typing an attribute updates a derived field, and Ctrl+S produces a download. Screenshots would also guard A3's CSS changes and R1.

## 5. ARCHITECTURE

### A1. Saved sheets pinned to a release, with an upgrade page — steps 1, 3–6
Step 2 (the pin in `characterSheetDocument`) and the "every URL starts with `SITE_BASE`" check are done, and so is the library's save-time rewrite: both of @mmr/document's save paths now pin (its P9, 2026-10-04). Rooms are also met under the pinned release (its A9), so the upgrade page only has to re-mint `data-room`/`data-password` on each synced element. Open:
1. Tag the current release. Pinned sheets load from the tagged commit through jsDelivr.
3. Build `samples/upgrade.html` (does not exist), with an `upgrade` entry in `lib/` using shared-page's `mintRoom()`. Tests: T1b.
4. Run migrations once at boot when a sheet's schema is older (@mmr/document NEW-FEATURES F1).

### A2. CI, a Pages workflow, and a build that does not write into `samples/`
No `.github/` exists. Needs B1 first. Open:
1. A workflow that checks out submodules and runs `npm ci`, the wasm build, `npm run build` and `npm test`, and on `main` deploys `dist/site/`.
2. Keep `lib/`, `samples/assets/` and the games' `assets/` committed (pinning needs them at the tag). Decide whether the three `character-sheet.html` files stop being tracked.
3. CI rebuilds `lib/` from the gitlink and fails on a diff.
4. A release job that tags the commit after CI passes (A1).

### A3. CSS layering and neutral tokens
No `@layer` yet. Declare `@layer mmr-default, rpg-base, rpg-components, game-theme, game-sheet;` in `rpg.css`, move the shared rules into `rpg-components`, rename `--eon-*`, `--primary-color` and `--line-color` to the neutral set, and remove MC's five `!important`s. One step at a time, with screenshots (T5). Keep the old token names as aliases while any supported tag uses them.

*Why left:* the owner chose on 2026-10-04 to leave the large items for a later run.

### A4. The lib build moves into @mmr/document
`pack/build-lib.ts` still decides the bundle layout (one bundle per feature, `inlineDynamicImports`, the `mmr.documents.js` externals plugin). The library should build its own `dist/lib/` (@mmr/document ARCHITECTURE A2), leaving `build-lib.ts` as a copy of about 100 fewer lines. Waits on the library, where A2 was left for a later run (2026-10-04).

## 6. PACKAGE-IMPROVEMENTS

### P3. Rules pass
Needs the rulebooks. The three questions are unchanged, and each answer becomes a short "rules notes" comment with page references in the game's first fragment:
- Eon III: the two SI values are both `VINIT.value`.
- MC: the "Focus" column holds attribute plus expertise.
- Eon V: load counts only armour.

### P5 (the rest). Unused assets
About 12 MB remain, listed by `validate` as 44 "not referenced" warnings (47 warnings in all, the other three being B10 and two dead-selector warnings, see below). Prince Valiant is gone. Either delete the rest, or record in the README that they are kept, so the warnings are expected.
- MC: `background.png`, `background-tile.png`, `logo.png`, `logo_horizontal.png`, `shield.svg`, `hit-location.svg`.
- Eon V: `frame.png`, `frame2.png`.
- Eon III: `eon-3.{svg,ttf,woff}`.
- Fonts: `medieval-sharp` and the unused Goudy files.
- `Eon-V/characters/Nadir.jpg` and `Eon-V/assets/images/helmgast/aspekter/*.svg` are referenced only by the legacy Volker.html.
They also count toward jsDelivr's repo size limit once sheets are pinned (A1).

## Left over from partly resolved items

- **P1.** Eon V's skill tables (012–018, Erfarenhet, Sår) still have no column headings. The name of the third column is the open question.
- **R2.** Left where the games differ: the field reset, the focus outline, the panel `::part(cell)`, table width, the spin buttons MC hides on purpose, and Eon V's ▷/▽ markers.
- **R3.** Eon V's `img` rule is kept for pictures dropped into an `mmr-embed`. `validate` warns it matches nothing (as it does for `body ~ *` in `print.css`), so those two warnings stay unless the checker learns about runtime markup or the rules get a comment.
- **R4.** stylelint (`no-duplicate-selectors`, `declaration-block-no-duplicate-properties`) is not added. It is a dependency for the owner to install.
- **B7.** `package-lock.json` is not regenerated after `parse5` was declared.
- **P6.** MC's "Chronicle points" heading still breaks mid-word in its column on screen, left as it was.
- **P4.** The one-column fallback is in web-components (2026-10-04). Checked in Chromium at 360px with a development bundle: every cell takes the grid's width, and Eon III's two cells that shared a row now stand one above the other. It reaches the sheets when `lib/` is rebuilt together with the `mmr` gitlink.
- **T4.** The check that `lib/` matches the submodule belongs to CI (A2).
