# 4-TEST-COVERAGE — the site (mmr.github.io)

## Numbers (2026-10-08)

`npm test` (vitest, jsdom and node): 7 files, 108 tests, all pass. Coverage with `npx vitest run --coverage --coverage.provider=v8 --coverage.include='src/**' --coverage.include='pack/**'` (the site has no coverage script, see SITE-P9):

| File | Lines | Branches | Functions |
|---|--:|--:|--:|
| `src/samples/content-security-policy.ts` | 100 | 100 | 100 |
| `src/samples/html-escape.ts` | 100 | 100 | 100 |
| `src/samples/docs/rpg/character-sheet-content.ts` | 97.5 | 92.6 | 100 |
| `src/samples/docs/rpg/character-sheet-document.ts` | 100 | 100 | 100 |
| `src/samples/upgrade/upgrade-sheet.ts` | 100 | 100 | 100 |
| `src/samples/upgrade/upgrade-document.ts` | 100 | 100 | 100 |
| `src/samples/upgrade/upgrade-page.ts` | 0 | 0 | 0 |
| `pack/checks.ts` | 98.4 | 93.3 | 78.0 |
| `pack/sheets.ts` | 95.7 | 78.6 | 88.9 |
| `pack/build.ts`, `build-lib.ts`, `dev.ts`, `validate.ts` | 0 | – | – |
| **All** | **69.8** | **77.0** | **72.1** |

The files at 0 are scripts: `validate.ts` and `build.ts` run in every `npm run build`, `dev.ts` and `upgrade-page.ts` under `npm run test:sheets`. The functions they are made of are tested where they live (`checks.ts`, `sheets.ts`, `upgrade-sheet.ts`).

`npm run validate`: 1 error (SITE-B22), 47 warnings: 44 unreferenced assets (SITE-P5), Eon V's `img` rule twice and print.css's `body ~ *`, which match only at runtime.

`npm run test:sheets` (Playwright, Chromium and Firefox; the browsers were installed): **fails before any test runs** (SITE-T6). Run from a scratch copy with SITE-T6's fix, 20 of 26 pass and the six "starts, computes and saves" tests time out (SITE-T7). With both fixes, all 26 pass.

### SITE-T6. `npm run test:sheets` cannot start its server — Medium
- **Where:** `test/sheets/sheets.test.ts:27` (`spawn("npx", ["tsx", "pack/dev.ts"], { …, stdio: "ignore" })`).
- **What:** since DOC-N1 (`09e5a1a`), `character-sheet-document.ts:8` imports `@mmr/document/migrations`, which resolves to a `dist/` that does not exist unless `tsx` runs with `--conditions=source`. `package.json:31` (`dev`) was given the flag; the test's own spawn was not. `stdio: "ignore"` throws the `ERR_MODULE_NOT_FOUND` away, so the suite waits 30 s and reports only "pack/dev.ts did not start".
- **Failure scenario:** `npm run test:sheets` fails all 26 tests as skipped behind a failed `beforeAll`. Confirmed.
- **Fix:** spawn `npm run dev` (or add `--conditions=source` to the arguments), and pipe the child's `stderr` into the failure message, so a server that dies says why.
- **Size:** S.

### SITE-T7. The save tests wait for a download that Ctrl+S now puts behind a dialog — Medium
- **Where:** `test/sheets/sheets.test.ts:138-140` (press Ctrl+S, wait for `download`).
- **What:** since `mmr` `cea2b0c` (2026-10-07, "Ctrl+S chooses the format"), Ctrl+S without a save picker asks "Save as" with a button per format (`mmr/src/features/persistence/save-as.ts:81`). The test removes `showSaveFilePicker` and waits for the download, which never starts.
- **Failure scenario:** with SITE-T6 fixed, "Eon-III / Eon-V / Mutant-Chronicles-III starts, computes and saves" time out after 30 s in both engines (6 failures). Confirmed; clicking `getByRole("button", { name: /web page/i })` after the key press makes all 26 pass.
- **Fix:** click the web-page button after the key press, and add one case that picks "E-book (.epub)" and gets a `.epub` download, since the dialog now offers it on every sheet.
- **Size:** S.

### SITE-T8. The test for a copy saved before pinning uses a copy that declares a pin — Low
- **Where:** `src/samples/upgrade/upgrade-sheet.test.ts:60-68`, built by `builtSheet` (`:14-25`), which always passes `pin: { from: siteBase, to: oldRelease }`.
- **What:** a sheet saved from the site before a release declares no pin (`SITE_PIN` is unset, and `characterSheetDocument` then writes none, `character-sheet-document.ts:53`). The test's copy has one, so it passes on the line it checks (`"from":"<siteBase>"`) while the real case gets no pin at all (SITE-B24). The browser test (`test/sheets/sheets.test.ts:203-218`) upgrades a real unpinned sheet but checks only the script URL and the room.
- **Fix:** give `builtSheet` a `pin` parameter, build the pre-pin copy without one, and expect `"pin":{"from":"<siteBase>","to":"<release>"}` in the upgraded copy. It fails until SITE-B24.
- **Size:** S.

### SITE-T9. The browser suite writes a page into the published tree — Low
- **Where:** `test/sheets/sheets.test.ts:23-26` (writes `samples/upgrade-test.html`) and `:37` (removes it in `afterAll`).
- **What:** a run killed before `afterAll` (Ctrl+C, a crash, the 60 s hook timeout) leaves the file in `samples/`, which GitHub Pages publishes once it is committed: an upgrade page naming the made-up release `cdn.example`.
- **Fix:** serve it without a file: `page.route(\`${origin}samples/upgrade-test.html\`, route => route.fulfill({ contentType: "text/html", body: upgradeDocument(upgradeRelease) }))` in the upgrade test.
- **Size:** S.
