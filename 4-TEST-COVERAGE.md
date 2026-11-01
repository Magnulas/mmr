# 4-TEST-COVERAGE — @mmr/site

Review of 2026-10-31. Since the last review (2026-10-24, 06d6bc2) the Eon sheets embed a symbol library built by pack/symbols.ts (503d8ea), the submodule update e9ac7f0 moved the favicon and the Helmgast images under samples/docs/rpg/assets/, the sheets' layout and fragments were fixed (ccca324), the sheets' formulas moved to Power Fx (ce3506b), and the submodule was updated several times, among other things removing the menu's draggable control panel. Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`. The tests below are proposals; they have not been run against a fix.

| Unit | Tests | Missing edge cases |
|---|---|---|
| sheet build and validate (`pack/sheets.ts`, `pack/validate.ts`) | pack/sheets.test.ts, 8 cases | – |
| browser sheets (`test/sheets/sheets.test.ts` against `pack/dev.ts`) | 7 browser cases, one case of the server | – |
| dev server (`pack/dev.ts`, `pack/dev-server.ts`) | pack/dev.test.ts, 5 cases | – |
| sheet content (`src/samples/docs/rpg/character-sheet-content.ts`) | character-sheet-content.test.ts, 37 cases | – |
| fragment checks (`pack/checks.ts`) | pack/checks.test.ts, 43 cases | checkWasmReferences with no referencing script or with the e-book's script (SITE-T19); markupUrls and cssUrls (SITE-T21) |
| upgrade (`src/samples/upgrade/upgrade-sheet.ts`, `upgrade-page.ts`) | upgrade-sheet.test.ts, 14 cases; one browser case | the already-latest and unreadable-file branches of the page (SITE-T22) |
| symbol library (`pack/symbols.ts`) | one case in pack/sheets.test.ts | the SVG cleanup and the error paths (SITE-T20) |

### SITE-T19. checkWasmReferences is untested for no referencing script and for the e-book's exempted script — Low
- **Where:** pack/checks.ts:262-269, pack/checks.test.ts:212-222
- **What:** The tests cover one referencing chunk and two. They do not cover the `'no script'` branch (line 268), which catches a build that dropped the engine, or the exemption of the `book` entry's file (line 263). If the exemption broke, every build would fail, because the e-book carries its own engine.
- **Fix:** Add two cases. A lib folder with only `plain.bundle.js` expects exactly `["the formula engine's wasm is referenced by no script in lib/, rather than by the one chunk its entries share"]`. A folder with `engine-abc.js` and the book entry's `libFileOf(entry)` (taken from `entries` in pack/mmr-paths.js), both referencing `formula_wasm_bg`, expects `[]`. Dropping the `standalone` filter then makes the second case report two scripts.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T20. buildSymbolLibrary's SVG cleanup and its error paths have no direct test — Low
- **Where:** pack/symbols.ts:5-21, pack/symbols.ts:23-31, pack/sheets.test.ts:47-62
- **What:** The one test that reaches pack/symbols.ts (pack/sheets.test.ts:47-62) uses a clean `<svg>` and checks only that the output contains `<svg` and a viewBox. Several paths are untested: the removal of `metadata`/`namedview`/empty `defs`, `id`, `xmlns:*` and inkscape/sodipodi attributes; adding the SVG namespace to an un-namespaced root; the `Invalid symbol SVG source` throw for a non-svg root or a parse error; the `Missing symbol SVG source` and `Invalid symbol manifest` throws. These decide what every sheet with symbols embeds.
- **Fix:** Add pack/symbols.test.ts. Feed an Inkscape-style SVG (with `<metadata>`, `<sodipodi:namedview>`, an empty `<defs/>`, `id=` and `xmlns:inkscape`) through a temp manifest, then assert that `library.symbols[0].svg` matches none of `/metadata|namedview|<defs|\sid=|xmlns:inkscape/`. Add one case each that expects a rejection with its named message: `<html/>` as the source, a symbol without `src`, and a manifest whose `symbols` is not an array.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T21. markupUrls and cssUrls are untested, and markupUrls skips single-quoted and unquoted URLs — Low
- **Where:** pack/checks.ts:271-272
- **What:** `markupUrls` matches only `\s(?:href|src)="…"`. A fragment written `src='assets/x.png'` or `src=assets/x.png`, both valid HTML, is never handed to checkAssets, so a broken asset in that form passes validate. `cssUrls` is not exercised by any test either. Both are reached only through validate.ts.
- **Fix:** Make `markupUrls` accept the three attribute-value forms, or parse with the tokenizer already imported. Add a test with `<img src='a.png'><img src=b.png><a href="c.html"><use xlink:href="d.svg">` asserting that `markupUrls` returns `["a.png", "b.png", "c.html"]` (plus d.svg if the xlink form is meant to be covered); today it returns only `["c.html"]`. Add one for `cssUrls` covering `url(a)`, `url('b')` and `url( "c" )`.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T22. The upgrade page script's already-latest and unreadable-file branches are untested — Low
- **Where:** src/samples/upgrade/upgrade-page.ts:12-27, test/sheets/sheets.test.ts:278-294
- **What:** The only test of upgrade-page.ts is the Playwright test at sheets.test.ts:278-294, which covers a successful upgrade and the NotASheetError message. Two branches are untested. A file already on the latest release (`upgraded === html`) should report "already on the latest release" and download nothing. A failure other than NotASheetError should show "could not be read".
- **Fix:** Extend the Playwright test. Upload the downloaded upgraded copy again, and assert that #status reads "saved.html is already on the latest release." and that no `download` event fires within a short wait. Then upload a sheet whose loader tag is a classic script, and assert the "too old to upgrade" message.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
