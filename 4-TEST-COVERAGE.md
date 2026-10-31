# 4-TEST-COVERAGE — @mmr/site

Review of 2026-10-31. Since the last review (2026-10-24, 06d6bc2) the Eon sheets embed a symbol library built by pack/symbols.ts (503d8ea), the submodule update e9ac7f0 moved the favicon and the Helmgast images under samples/docs/rpg/assets/, the sheets' layout and fragments were fixed (ccca324), the sheets' formulas moved to Power Fx (ce3506b), and the submodule was updated several times, among other things removing the menu's draggable control panel. Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`. The tests below are proposals; they have not been run against a fix.

| Unit | Tests | Missing edge cases |
|---|---|---|
| sheet build and validate (`pack/sheets.ts`, `pack/validate.ts`) | pack/sheets.test.ts, 6 cases | the URLs the sheet shell and the upgrade page link themselves (SITE-T10) |
| browser sheets (`test/sheets/sheets.test.ts` against `pack/dev.ts`) | 6 browser cases | the copy of an item through its current command (SITE-T11); the server gone after teardown (SITE-T12); which lib/ is served (SITE-T13) |
| dev server (`pack/dev.ts`) | none | malformed escapes, the Host header, the dot-file guard (SITE-T14) |
| sheet content (`src/samples/docs/rpg/character-sheet-content.ts`) | character-sheet-content.test.ts, 29 cases | a cell after a column-spanning cell (SITE-T15) |
| fragment checks (`pack/checks.ts`) | pack/checks.test.ts, 30 cases | a self-closing `<svg/>` or `<math/>` (SITE-T16); the README's formula examples (SITE-T17); checkWasmReferences with no referencing script or with the e-book's script (SITE-T19); markupUrls and cssUrls (SITE-T21) |
| upgrade (`src/samples/upgrade/upgrade-sheet.ts`, `upgrade-page.ts`) | upgrade-sheet.test.ts, 13 cases; one browser case | pin-like text a player typed (SITE-T18); the already-latest and unreadable-file branches of the page (SITE-T22) |
| symbol library (`pack/symbols.ts`) | one case in pack/sheets.test.ts | the SVG cleanup and the error paths (SITE-T20) |

### SITE-T10. Neither validate nor any test resolves the URLs the sheet shell and the upgrade page link themselves, so the missing favicon passes — High
- **Where:** pack/validate.ts:53-57, pack/validate.ts:83-84, pack/validate.ts:93, pack/sheets.test.ts:63-72, src/samples/docs/rpg/character-sheet-document.ts:69, src/samples/upgrade/upgrade-document.ts:23
- **What:** validate adds only the fragments' `markupUrls` (pack/validate.ts:56) and the stylesheets' `cssUrls` to `urlSources`. The built sheet (`built`, line 72) goes to checkFormulas and checkPinnable at line 83 and is never passed to checkAssets at line 93. `buildUpgradePage()` is only compared for staleness. So two icon links are never resolved: the shell's own `<link rel="icon" href="${samplesRoot}assets/images/favicon.svg">` (character-sheet-document.ts:69), and the upgrade page's relative `assets/images/favicon.svg` (upgrade-document.ts:23). The only copy of the file is samples/docs/rpg/assets/images/favicon.svg, and samples/assets/images does not exist. pack/sheets.test.ts:63-72 checks only the fragment URL and the game stylesheet link. The one test that would notice is the Playwright e-book test (test/sheets/sheets.test.ts:209-219), and it runs only under `npm run test:sheets`. The test defines the behaviour for SITE-B26.
- **Fix:** In validate.ts, push `{ file: sheet.dir, base: dirPath, urls: markupUrls(built) }` after line 72. Push `{ file: relative(upgradePagePath), base: path.dirname(upgradePagePath), urls: markupUrls(buildUpgradePage()) }` before line 93. Add a test to pack/sheets.test.ts: for each sheet from `discoverSheets()`, take `buildSheet(sheet)` and run `checkAssets([{ file: sheet.dir, base: path.join(root, sheet.dir), urls: markupUrls(html) }], [], { siteBase, repoRoot })`, expecting `[]`. Do the same for `buildUpgradePage()` with base `samples/`. With the current shell, the findings include `<dir>: <siteBase>samples/assets/images/favicon.svg does not exist`, and the upgrade page's include `samples/upgrade.html: assets/images/favicon.svg does not exist`. Once the icon path points at an existing file, the test expects `[]`.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T11. The copied-item sheet test drives a control the grid no longer renders, so it times out instead of checking the copy — Medium
- **Where:** test/sheets/sheets.test.ts:334-349
- **What:** Line 339 clicks `mmr-draggable-control-panel [part~="copy"]`. In the submodule that element name now appears only in mmr/packages/web-components-menu/README.md. The grid copies through `DynamicGrid.copyCell` (mmr/packages/web-components-layout/src/components/dynamic-grid/grid.ts:188), and an item offers it as the `copy` action (mmr/packages/web-components-menu/src/components/items/item-host.ts:61-62, keys Mod+D). The locator never resolves, so the test fails on Playwright's click timeout. It never reaches the behaviour it names: a copy computes from its own fields. The test defines the behaviour for SITE-B27.
- **Fix:** Drive the copy through the item's current command: its context menu or its Mod+D key, or `page.evaluate` calling `grid.copyCell(cell)` on the cell holding `input[name="FÖR"]`. Before acting, assert that the control's locator count is 1 (`expect(await control.count()).toBe(1)`), so a removed control fails at once with a clear message rather than a timeout. Keep the existing assertions from line 341 to line 347: `copies.count()` reaches 2, and after `FÖR` is filled with 20 in the copy, `leap(1)` reads "40" and `leap(0)` does not.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T12. The sheets suite never checks that its dev server is gone after teardown — Medium
- **Where:** test/sheets/sheets.test.ts:24-38
- **What:** beforeAll spawns `npx tsx … pack/dev.ts` (line 26). afterAll calls `server?.kill()` (line 37), which signals only the npx process and does not wait for anything. Nothing asserts that the port is closed afterwards, so the tsx/node grandchild that keeps listening goes unnoticed. The test defines the behaviour for SITE-B28.
- **Fix:** Spawn with `detached: true` and kill the process group (`process.kill(-server.pid)`), or spawn `process.execPath` with `--import tsx` directly, so there is no wrapper. In afterAll, await the child's `exit` event, then assert `await expect.poll(() => fetch(origin).then(() => 'open', () => 'closed')).toBe('closed')`, polling for up to about 5 s. Today this stays 'open' while the grandchild pack/dev.ts still listens.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T13. Which lib/ the dev server serves, and so what test:sheets checks, is untested — Medium
- **Where:** pack/dev.ts:45, pack/dev.ts:53-56, test/sheets/sheets.test.ts:26
- **What:** `devBundleFor` (pack/dev.ts:53-56) serves a `.cache/lib-dev` bundle whenever its mtime is at least lib/'s. The sheets suite starts that same server (sheets.test.ts:26), so it checks whatever bundles build-dev last left behind. dev.ts is a script with a top-level server and nothing exported, and no test covers `respond` or `devBundleFor`. The test defines the behaviour for SITE-B29.
- **Fix:** Move `respond`/`devBundleFor` into an exported module that takes `repoRoot` and an option such as `devBundles: boolean` (env `MMR_DEV_BUNDLES=0` from the suite). Keep pack/dev.ts as the thin listener. Add pack/dev.test.ts: create a temp tree with `lib/x.js` = "lib" and a newer `.cache/lib-dev/x.js` = "dev", then call `respond('/lib/x.js')` with dev bundles off and on. With them off the body is "lib", although the dev file is newer. In the sheets suite, also assert that the served `/lib/mmr.bundle.js` equals the bytes of `fs.readFile('lib/mmr.bundle.js')`. Today both checks get the .cache copy.
- **Size:** M
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T14. The dev server's request handling has no tests: malformed escapes, the Host header and the dot-file guard — Medium
- **Where:** pack/dev.ts:42-44, pack/dev.ts:58-73
- **What:** `decodeURIComponent` at pack/dev.ts:60 runs outside the try at lines 61-67, so a malformed escape throws inside the async request handler. Nothing checks `req.headers.host`. The dot guard at line 44 checks `urlPath.split('/')` and not the resolved file, so a `\` separator on Windows passes it. None of this is reachable from a test, because the handler is an anonymous closure in a script that listens on import. The test defines the behaviour for SITE-B32, SITE-S1 and SITE-S2.
- **Fix:** Export a `createDevServer({ repoRoot, port })` and keep the listener in pack/dev.ts. Make the guard a pure function `forbidden(repoRoot, file, pathApi = path)` that checks `pathApi.relative(repoRoot, file).split(pathApi.sep)`. In pack/dev.test.ts, start the server on port 0 and assert three things. GET `/%E0%A4%A` returns 400, and the next GET `/samples/` still answers. A request with `Host: attacker.example` returns 403 (or 421), while `Host: localhost:<port>` still gets 200. `forbidden(winRoot, path.win32.join(winRoot, 'samples\\..\\.git\\config'), path.win32)` is true. Today the malformed-escape request leaves the server terminated so the follow-up fails, a foreign Host gets 200 with the file, and the win32 call returns false.
- **Size:** M
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T15. The colspan naming test puts the spanning cell last, so the shift of the cells after it is not exercised — Medium
- **Where:** src/samples/docs/rpg/character-sheet-content.test.ts:229-236, src/samples/docs/rpg/character-sheet-content.ts:126-127
- **What:** The only colspan test (test.ts:229-236) has `<th>Row</th><td colspan='2'>` as the row's last cell. It checks only that the spanning cell gets no heading. `columnOf` indexes headings by the cell's position in `row.children`, not by its column, and no test has a cell after a span. The test defines the behaviour for SITE-B30.
- **Fix:** Add a test with headings Column/Second/Third/Fourth and the row `<th scope='row'>Row</th><td colspan='2'><mmr-textarea></mmr-textarea></td><td><input type='number'></td>`. Assert that `nameOf(host, input)` equals `["Row", "Fourth"]`. With the bug it is `["Row", "Third"]`.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T16. checkTags is not tested with a self-closing <svg/> or <math/> followed by more markup — Medium
- **Where:** pack/checks.test.ts:14-32, pack/checks.ts:44, pack/checks.ts:50-53, pack/checks.ts:68
- **What:** The svg cases in checks.test.ts (line 27) always close `<svg>…</svg>`. A self-closing `<svg/>` raises `foreignDepth` at checks.ts:44 and returns at line 52 before any end tag can lower it at line 68. Every later `<x/>` and cell check in the fragment is then skipped, and no test notices. The test defines the behaviour for SITE-B31.
- **Fix:** Add `["a self-closed non-void element after a self-closed svg", "<div><svg/><span/></div>", "<span/> is not a void element"]` to the reporting table, and the same case with `<math/>`. The messages then contain `<span/> is not a void element`. With the bug, checkTags returns `[]` for this input.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T17. Nothing checks the README's formula-style examples against the engine — Low
- **Where:** README.md:56-60
- **What:** The Formula style section prescribes `select! -> rng`, `rng.value == 'C'` and `sum [a.value, b.value]`. The sheets now use Power Fx (`If(kind.value = "x", …)` in pack/checks.test.ts:74, `Sum(both.value)` at line 58). No test runs the README's examples through `checkFormulas`, so the guide drifted from the engine unnoticed. The test defines the behaviour for SITE-B33.
- **Fix:** Add a test in pack/checks.test.ts (or a pack/readme.test.ts) that pairs each expression the section prescribes with a selector and a fixture built from the README's examples, for example `<input id="a"><input id="b"><select id="rng"></select><input data-fx-sel-value="#a, #b, #rng" data-fx-expr-value="…">`. Assert that `checkFormulas(...).filter(f => f.level === 'error')` is empty. For the README's current `sum [a.value, b.value]` and `rng.value == 'C'` it is not; for the Power Fx forms `Sum([a.value, b.value])` and `rng.value = "C"` it is.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T18. No upgrade test puts pin-like text in the player's content of an unpinned copy — Medium
- **Where:** src/samples/upgrade/upgrade-sheet.ts:40, src/samples/upgrade/upgrade-sheet.ts:46-50, src/samples/upgrade/upgrade-sheet.test.ts:60-71, src/samples/upgrade/upgrade-sheet.test.ts:111-121
- **What:** `withPin` tests `PIN` (line 40) against the whole file (line 47), so a `"pin":{"from":"…","to":"…"}` that a player typed into a textarea counts as the declared pin. That typed text is rewritten, and the config block gets no pin. The player-text test (test.ts:111-121) uses a pinned sheet and typed rooms and URLs, not a typed pin. The unpinned test (test.ts:60-71) has no player text. The test defines the behaviour for SITE-S3.
- **Fix:** Add a test: `builtSheet(siteBase, null)` with its `<input value="kept">` replaced by `<textarea>"pin":{"from":"x","to":"y"}</textarea>`. Upgrade it with `latest`, then parse the `application/mmr+json` block and the textarea's text. Assert that the config's `pin` equals `{ from: siteBase, to: latest.release }` and that the textarea still reads `"pin":{"from":"x","to":"y"}`. With the bug the config has no `pin` and the textarea's `to` becomes the release.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T19. checkWasmReferences is untested for no referencing script and for the e-book's exempted script — Low
- **Where:** pack/checks.ts:260-267, pack/checks.test.ts:198-208
- **What:** The tests cover one referencing chunk and two. They do not cover the `'no script'` branch (line 266), which catches a build that dropped the engine, or the exemption of the `book` entry's file (line 261). If the exemption broke, every build would fail, because the e-book carries its own engine.
- **Fix:** Add two cases. A lib folder with only `plain.bundle.js` expects exactly `["the formula engine's wasm is referenced by no script in lib/, rather than by the one chunk its entries share"]`. A folder with `engine-abc.js` and the book entry's `libFileOf(entry)` (taken from `entries` in pack/mmr-paths.js), both referencing `formula_wasm_bg`, expects `[]`. Dropping the `standalone` filter then makes the second case report two scripts.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T20. buildSymbolLibrary's SVG cleanup and its error paths have no direct test — Low
- **Where:** pack/symbols.ts:5-21, pack/symbols.ts:23-31, pack/sheets.test.ts:46-61
- **What:** The one test that reaches pack/symbols.ts (pack/sheets.test.ts:46-61) uses a clean `<svg>` and checks only that the output contains `<svg` and a viewBox. Several paths are untested: the removal of `metadata`/`namedview`/empty `defs`, `id`, `xmlns:*` and inkscape/sodipodi attributes; adding the SVG namespace to an un-namespaced root; the `Invalid symbol SVG source` throw for a non-svg root or a parse error; the `Missing symbol SVG source` and `Invalid symbol manifest` throws. These decide what every sheet with symbols embeds.
- **Fix:** Add pack/symbols.test.ts. Feed an Inkscape-style SVG (with `<metadata>`, `<sodipodi:namedview>`, an empty `<defs/>`, `id=` and `xmlns:inkscape`) through a temp manifest, then assert that `library.symbols[0].svg` matches none of `/metadata|namedview|<defs|\sid=|xmlns:inkscape/`. Add one case each that expects a rejection with its named message: `<html/>` as the source, a symbol without `src`, and a manifest whose `symbols` is not an array.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T21. markupUrls and cssUrls are untested, and markupUrls skips single-quoted and unquoted URLs — Low
- **Where:** pack/checks.ts:269-270
- **What:** `markupUrls` matches only `\s(?:href|src)="…"`. A fragment written `src='assets/x.png'` or `src=assets/x.png`, both valid HTML, is never handed to checkAssets, so a broken asset in that form passes validate. `cssUrls` is not exercised by any test either. Both are reached only through validate.ts.
- **Fix:** Make `markupUrls` accept the three attribute-value forms, or parse with the tokenizer already imported. Add a test with `<img src='a.png'><img src=b.png><a href="c.html"><use xlink:href="d.svg">` asserting that `markupUrls` returns `["a.png", "b.png", "c.html"]` (plus d.svg if the xlink form is meant to be covered); today it returns only `["c.html"]`. Add one for `cssUrls` covering `url(a)`, `url('b')` and `url( "c" )`.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-T22. The upgrade page script's already-latest and unreadable-file branches are untested — Low
- **Where:** src/samples/upgrade/upgrade-page.ts:12-27, test/sheets/sheets.test.ts:262-278
- **What:** The only test of upgrade-page.ts is the Playwright test at sheets.test.ts:262-278, which covers a successful upgrade and the NotASheetError message. Two branches are untested. A file already on the latest release (`upgraded === html`) should report "already on the latest release" and download nothing. A failure other than NotASheetError should show "could not be read".
- **Fix:** Extend the Playwright test. Upload the downloaded upgraded copy again, and assert that #status reads "saved.html is already on the latest release." and that no `download` event fires within a short wait. Then upload a sheet whose loader tag is a classic script, and assert the "too old to upgrade" message.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
