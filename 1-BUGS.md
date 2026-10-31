# 1-BUGS — @mmr/site

Review of 2026-10-31. Since the last review (2026-10-24, 06d6bc2) the Eon sheets embed a symbol library built by pack/symbols.ts (503d8ea), the submodule update e9ac7f0 moved the favicon and the Helmgast images under samples/docs/rpg/assets/, the sheets' layout and fragments were fixed (ccca324), the sheets' formulas moved to Power Fx (ce3506b), and the submodule was updated several times, among other things removing the menu's draggable control panel. Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`. The probes named below ran in the review's scratchpad and are not part of the package.

### SITE-B26. Every sheet and the upgrade page link a favicon that no longer exists, and the 404 aborts the e-book save — High
- **Where:** src/samples/docs/rpg/character-sheet-document.ts:69, src/samples/upgrade/upgrade-document.ts:23, samples/upgrade.html:9, samples/docs/rpg/Eon-V/character-sheet.html:9, pack/validate.ts:83-84, pack/validate.ts:93
- **What:** The document shell writes `<link rel="icon" href="${samplesRoot}assets/images/favicon.svg">` (character-sheet-document.ts:69), and the upgrade page writes `assets/images/favicon.svg` relative to samples/ (upgrade-document.ts:23). Commit e9ac7f0 moved the file to `samples/docs/rpg/assets/images/favicon.svg`, and `samples/assets/images/` no longer exists. So all three committed sheets (line 9 of each character-sheet.html) and samples/upgrade.html request a URL that returns 404, on the live site too. The icon is missing, and the e-book export breaks: it fetches every resource the page references and stops at the first failure. Reproduced against pack/dev.ts in Chromium: on Eon-V, Ctrl+S, then e-book, then Save logs `[mmr] epub: the e-book could not be saved Error: http://localhost:8978/samples/assets/images/favicon.svg could not be fetched (404)` (from collectResources/serializeEpub), and nothing is downloaded. This is why `Ctrl+S offers the e-book too, which is saved as a .epub` fails with a download timeout in both chromium and firefox. `npm run validate` does not catch it: checkAssets gets only the fragments', stylesheets' and manifests' URLs (validate.ts:46-81), never those of the built sheet (validate.ts:83-84) or of the upgrade page.
- **Fix:** Point both shells at the file where it now is, or move it back to `samples/assets/images/favicon.svg`. Moving it back is the smaller diff, because the sheets already treat samplesRoot as the shared asset root. Then run `npm run build-samples` to rewrite the committed sheets and upgrade.html. In validate.ts, also push `{ file: sheet.dir, base: dirPath, urls: markupUrls(built) }` for each built sheet, and the upgrade page's markupUrls with base `samples/`, into urlSources before checkAssets runs, so that a shell URL that does not resolve becomes an error. With the bug present, validate given the built sheets' URLs reports `samples/docs/rpg/Eon-V: https://magnulas.github.io/mmr/samples/assets/images/favicon.svg does not exist`; after the fix it reports no missing shell asset, and the Playwright e-book test's download has a `.epub` suggestedFilename.
- **Size:** S
- **Depends on:** SITE-T10
- **Obsoleted by:** none

### SITE-B27. The copied-item sheet test clicks mmr-draggable-control-panel, which the library has removed — Medium
- **Where:** test/sheets/sheets.test.ts:338-339
- **What:** `a copied Eon III item computes from its own fields, not the original's` hovers the item and clicks `mmr-draggable-control-panel [part~="copy"]`. Submodule commit 59d9d189 (web-components-menu) removed the control panel. An item's copy is now the `copy` action (mmr/packages/web-components-menu/src/components/items/item-host.ts:61-62, keys Mod+D), offered by the item's context menu and its keys. The locator never resolves, and the test fails after 30 s in both chromium and firefox. So the per-copy scoping of `closest(...)` formulas, the behaviour this test exists for, is no longer checked in a browser.
- **Fix:** Duplicate the item through its live entry point. Focus a non-input part of the FÖR item, or the item itself, and press `Control+d`. Or open its context menu (`item.click({ button: 'right' })`) and click the menu item named by the `duplicate` string. Keep the existing assertions on the two copies: the test then reaches `copies.count() == 2`, and the copy's leap field reads 40 while the original's does not.
- **Size:** S
- **Depends on:** SITE-T11
- **Obsoleted by:** none

### SITE-B28. The sheets suite kills only npx, which leaves pack/dev.ts running on its port after the run — Low
- **Where:** test/sheets/sheets.test.ts:26, test/sheets/sheets.test.ts:36-38
- **What:** beforeAll spawns `npx tsx --conditions=source pack/dev.ts`, and afterAll calls `server?.kill()`. That sends SIGTERM to the npx process only. The `tsx` and `node` processes under it are not in the same signal path, so they keep running. After an `npm run test:sheets` run, the suite's server (its tsx and node processes) was reparented to the user's init and still listened on the suite's random port on 127.0.0.1, minutes after vitest exited. Every run leaks a server that serves the working tree, and a later run can collide with a leftover port.
- **Fix:** Spawn the server without npx: `spawn(process.execPath, ['--import', 'tsx', '--conditions=source', 'pack/dev.ts'], …)`. Or spawn with `detached: true` and kill the process group in afterAll with `process.kill(-server.pid, 'SIGTERM')`. Await the child's `exit` event before afterAll resolves. Afterwards a connection to the suite's `origin` is refused (`await fetch(origin)` rejects); today it still answers 200.
- **Size:** S
- **Depends on:** SITE-T12
- **Obsoleted by:** none

### SITE-B29. test:sheets checks whichever bundles .cache/lib-dev last left behind, not lib/ — Medium
- **Where:** pack/dev.ts:45, pack/dev.ts:53-56, test/sheets/sheets.test.ts:26
- **What:** The suite runs against pack/dev.ts. For each /lib/ path, dev.ts serves `.cache/lib-dev/<file>` whenever it is at least as new as lib/'s copy, or lib/ has no such file (devBundleFor, dev.ts:53-56). In this tree, .cache/lib-dev was written on 2026-10-28 20:12 and lib/ at 19:55 the same day, so every entry the sheets load is the leftover development build: the e-book failure trace runs through `lib/epub-pack-i07lG7ci.js`, a chunk that exists only in .cache/lib-dev. The submodule is now at bfbbf3d (2026-10-31, dirty). The browser suite therefore verifies neither the committed lib/ that the site publishes nor the current submodule source, but whatever a build-dev or build-watch run last produced, so its results depend on the state of an ignored folder. That suits interactive development and is wrong for the closing check named in review.json.
- **Fix:** Let the suite choose lib/ alone. Add an env switch to dev.ts, for example `SITE_DEV_LIB=0`, that skips devBundleFor, and pass it from the beforeAll spawn. Optionally have beforeAll fail when lib/build.json does not match the submodule's HEAD, so that a stale lib/ is reported rather than tested. With a .cache/lib-dev/mmr.bundle.js that is newer than lib/'s and differs from it, a request from the suite's server for `/lib/mmr.bundle.js` then returns lib/'s bytes; today it returns the .cache copy.
- **Size:** S
- **Depends on:** SITE-T13
- **Obsoleted by:** none

### SITE-B30. nameFields names the fields after a column-spanning cell by the wrong column heading — Low
- **Where:** src/samples/docs/rpg/character-sheet-content.ts:126-127
- **What:** The comment above nameFields says that a table field is named by its row's first cell and its column's heading. The heading is taken as `headings[index]`, where index is the cell's position among the row's children, not its column. A cell with `colspan > 1` gets no heading, but every cell after it is still matched to the heading of its child index, which is the wrong column. A probe through characterSheetContent with a table headed Name/A/B/C and the row `<td>x</td><td colspan=2><input id=ab></td><td><input id=c></td>` gave `#c` an `aria-labelledby` pointing at heading B instead of C. In the current fragments colspan appears only in a row's last cell (Mutant-Chronicles-III/html/007 Spells.html:43, 87, 131), so this is latent. A fragment with a spanning cell mid-row would give screen readers wrong names without any check failing.
- **Fix:** Track the column start while iterating: `let column = 0; for (const cell of cells) { name([...], unnamed(...)) using headings[column] when colSpan === 1; column += cell.colSpan }`. Apply the same column logic to the first-cell term.
- **Size:** S
- **Depends on:** SITE-T15
- **Obsoleted by:** none

### SITE-B31. checkTags stops reporting for the rest of a fragment after a self-closing <svg/> or <math/> — Low
- **Where:** pack/checks.ts:44, pack/checks.ts:50-53, pack/checks.ts:68
- **What:** onStartTag increments foreignDepth for `svg`/`math` (line 44), then returns early for a self-closing tag (lines 50-53) without pushing it. Only a matching end tag decrements the depth (line 68). After `<svg/>`, foreignDepth stays at 1 to the end of the file, and the not-void `<x/>` error, the cell-outside-a-row error and the raw-text modes are all disabled for the rest of the fragment. Probe: `checkTags('t', '<div></div><tr><td>x</td></tr><div/>')` reports `<div/> is not a void element`, while `checkTags('t', '<div><svg/></div><tr><td>x</td></tr><div/>')` reports nothing.
- **Fix:** Increment foreignDepth only for a foreign root that is not self-closing: move the increment after the selfClosing check, or decrement it there when `token.selfClosing && (svg || math)`.
- **Size:** S
- **Depends on:** SITE-T16
- **Obsoleted by:** none

### SITE-B32. A request with a malformed percent-escape terminates pack/dev.ts — Low
- **Where:** pack/dev.ts:58-62
- **What:** The request handler calls `decodeURIComponent(new URL(req.url, origin).pathname)` on line 60, before the try on line 61. decodeURIComponent throws URIError on an escape such as `%E0%A4%A`. The async listener rejects, and the unhandled rejection exits Node. Reproduced: `curl 'http://localhost:8977/%E0%A4%A'` prints `URIError: URI malformed at Server.<anonymous> (pack/dev.ts:60:22)`, and the server no longer answers. Any page or stray link can stop the dev server, and the sheets suite then fails on unrelated tests.
- **Fix:** Move the decode inside the try, or catch it and answer 400: `const pathname = (() => { try { return decodeURIComponent(...) } catch { return null } })()`, returning 400 when it is null. A request for `/%E0%A4%A` then gets status 400, and a following request for `/` still gets 200.
- **Size:** S
- **Depends on:** SITE-T14
- **Obsoleted by:** none

### SITE-B33. The README's formula style prescribes syntax that the Power Fx engine and validate reject — Low
- **Where:** README.md:57-58
- **What:** Since the sheets moved to Power Fx (ce3506b), the README still tells fragment authors to write `rng.value == 'C'` and `sum [a.value, b.value]`. Run through checkFormula, the engine that `npm run validate` uses, `rng.value == 'C'` gives `unexpected '=' ... compare with a single '='`, and `sum [a.value, 1]` gives `unexpected '['`. Also, `'C'` is a quoted name, not text, in this language (LANGUAGE.md: text is `"..."`), and function names are case-sensitive (`Sum`). The fragments themselves already use `Sum([...])`, for example Eon-III/html/010 stridsvärden.html:5. An author who follows the documented style writes formulas that fail validation.
- **Fix:** Rewrite the two bullets as `rng.value = "C"` and `Sum([a.value, b.value])`, and keep the rest of the advice. Each formula example in the section then passes `checkFormula` with no error-severity problems.
- **Size:** S
- **Depends on:** SITE-T17
- **Obsoleted by:** none
