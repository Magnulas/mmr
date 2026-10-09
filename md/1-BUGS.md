# 1-BUGS — the site (mmr.github.io)

Review of 2026-10-08, of `src/`, `pack/`, `samples/`, `stories/`, `test/`, `.storybook/`, `docs/`, `index.html`, the root config, `README.md` and `TODO.md`; the `mmr/` submodule has review files of its own, which are referred to by ID and not repeated. `lib/` is reviewed as `pack/build-lib.ts` builds it. The ones marked "confirmed" were reproduced in a scratch folder; nothing in the repository was changed.

Reported elsewhere, with what they mean for the site:

- **ED-B23** (the formula editor's mirror applies print-only stylesheets): every sheet links `print.css` with `media="print"` (`src/samples/docs/rpg/character-sheet-document.ts:71`). In the mirror its rules apply on screen: a closed section's rows show (`print.css:25-27`), the cells overflow instead of scrolling (`:30-33`), the page texture is dropped (`:36-38`) and anything after `<body>` is hidden (`:61-63`). The fix belongs to ED-B23; nothing changes on the site's side.
- **WC-B18** (0 px resize handles outside a grid): the sheets are not affected, since every `mmr-resize-handle` in them is inside `#character-sheet`, an `mmr-dynamic-grid` (in Chromium, a handle in Eon V measures 8 px). The demo page `samples/components/mmr-svg-painter.html:12` is affected: its handle wraps the painter outside any grid, `--handle-size` computes to nothing and every edge and grip measures 0 × 0 px (confirmed in Chromium). It is fixed by WC-B18 and needs no change here.
- **DOC-B32** (a saved sheet carries the loader's `modulepreload` links to hash-named chunks): found in this review and filed in `mmr/1-BUGS.md`. Each Ctrl+S save of a site sheet writes ten such links; after a deploy they are 404s that pile up release after release.

### SITE-B22. The committed Eon V sheet is not what its fragments build, so `npm run build` fails — Medium
- **Where:** `samples/docs/rpg/Eon-V/character-sheet.html:1632` (`stroke-width="3"`) against its source `samples/docs/rpg/Eon-V/html/027 skador.html:17` (`stroke-width="1"`). The built file was edited by hand in `73113e4` ("Updated submodule").
- **What:** `pack/validate.ts:14-17` (`stale`) compares each committed sheet with what its sources build, and reports the difference as an error.
- **Failure scenario:** `npm run validate` (the last step of `npm run build`) ends with `error: samples/docs/rpg/Eon-V/character-sheet.html is not what its sources build` and exit code 1. Confirmed. The next `npm run build-samples` silently undoes the hand edit.
- **Fix:** if the thicker stroke is wanted, make the change in `027 skador.html:17` and run `npm run build-samples`; otherwise run `build-samples` to restore the built file. The owner decides which.
- **Size:** S.

### SITE-B23. `lib/` is behind the submodule commit the site pins — Medium
- **Where:** `lib/` (last built in `9d955fa`, 2026-10-08 17:44, with the submodule at `c0940f5`) against the submodule commit recorded in `HEAD` (`b30c9f3`, "Bugfix state counter", 23:40). `pack/build-lib.ts` builds `lib/`, but nothing checks that the committed `lib/` matches the pinned submodule.
- **What:** the state counter fix in `mmr/packages/web-components/src/components/state-counter.ts` and `draggable-control-panel.ts` (`disabledActions`, `data-stacked`) is in the pinned submodule but not in the published bundles: `grep disabledActions lib/*.js` finds nothing.
- **Failure scenario:** the published sheets run the state counters without the fix, while `npm test`, Storybook and `npm run dev` with `build-dev` all run the fixed source, so the bug cannot be reproduced locally.
- **Fix:** run `npm run build` and commit `lib/` with the submodule bump. SITE-P8 makes `validate` catch it next time.
- **Size:** S.

### SITE-B24. An upgraded copy that was saved before pinning declares no pin — Low (latent until SITE-A1's release)
- **Where:** `src/samples/upgrade/upgrade-sheet.ts:35-38`: the pin is only rewritten where one exists (`:37`). Against `mmr/src/boot.ts:159-161`, where `scope` and `ownUrls` come from `config.pin` alone.
- **What:** every sheet saved from the site today declares no `pin` (`SITE_PIN` is unset). Upgrading such a copy moves its URLs to the release but writes no `"pin"`, so the upgraded copy has no `ownUrls` and no room scope.
- **Failure scenario:** two players upgrade a sheet saved before the release and share it from disk. A peer copies a cell holding a picture from the sheet's assets (`<img src="https://cdn.jsdelivr.net/gh/…@<sha>/samples/…">`). The receiving copy's sanitizer counts only same-origin URLs and `ownUrls` as the page's own (`mmr/packages/shared-page/src/binding/sanitize.ts:262`), so it drops the `src`, which is the defect `ownUrls` was added for (site B4). Confirmed: `upgradeSheet` on a sheet built without `pin` returns `{"share":[…],"schema":0}`.
- **Fix:** when the config declares no `pin`, add `"pin":{"from":"<siteBase>","to":"<release>"}` to it: in `:37`, a second replace on `application/mmr+json">{` when the first found nothing. Pin it with SITE-T8.
- **Size:** S.
