# mmr.github.io
A collection of tools for html and javascript, published at https://magnulas.github.io/mmr/: character sheets for Eon III, Eon V and Mutant Chronicles III that work out their derived values as you fill them in, built on the `mmr/` submodule (@mmr/document).

## Using the sheets

- The sheets: [Eon III](https://magnulas.github.io/mmr/samples/docs/rpg/Eon-III/character-sheet.html), [Eon V](https://magnulas.github.io/mmr/samples/docs/rpg/Eon-V/character-sheet.html), [Mutant Chronicles III](https://magnulas.github.io/mmr/samples/docs/rpg/Mutant-Chronicles-III/character-sheet.html), [KULT: Divinity Lost](https://magnulas.github.io/mmr/samples/docs/rpg/Kult-Divinity-Lost/character-sheet.html).
- Fields with a muted background and a dotted rule are worked out by the sheet. A number you type into one is kept as an adjustment to what the sheet works out.
- Ctrl+S saves the sheet as an html file. Open it again to go on, or send it to someone: the saved file carries a room, so whoever opens it edits the same sheet with you.
- Edits made on the site without saving are kept in the browser, but only until the sheet is next updated on the site: a changed sheet no longer matches the copy, so it is not offered back. A saved file keeps its browser copy across updates of the site.
- A sheet saved before 2026-09-26 cannot be opened against the live site: it imports scripts `lib/` no longer has.
- The sheet prints every section, open or closed, without the editing controls.
- Below 600px wide, the sheets expect mmr-dynamic-grid to show its cells in a single column.

## Development

```sh
git submodule update --init
npm ci
npm run build      # lib/ from the submodule, the sheets from their fragments, then the checks
npm run dev        # the site at http://localhost:8080/, sheets built on each request
npm test
npm run test:sheets  # the built sheets in Chromium and Firefox, through Playwright
```

- `npm run build-samples` rebuilds only the sheets, and `npm run validate` only checks them: the fragments' tags, every formula through the engine itself (its selector, the ids it names, the names its expression reads), the assets the sheets reference, the CSS that matches nothing (a warning), that every URL of a built sheet is under `SITE_BASE`, that no source names the production origin, and that one script references the formula engine's wasm. Without `SITE_BASE` it also checks that the committed sheets, `samples/upgrade.html` and `mmr.default.css` are what their sources build today, and that `lib/` was built from the submodule's pinned commit on a clean tree (`lib/build.json`, written by `npm run build`).
- `npm test` runs the tests of `src/` and of the checks and the build in `pack/`.
- `npm run build-dev` writes unminified bundles to `.cache/lib-dev/`, which `npm run dev` serves in place of `lib/`'s while they are newer. `SITE_DEV_LIB=0` serves `lib/` alone, which `npm run test:sheets` does.
- `npm run storybook` serves the stories in `stories/` at http://127.0.0.1:6006/. RPG sheets are discovered from `samples/docs/rpg/` when Storybook starts or builds: games with multiple sheets get a folder, and games with one sheet appear as direct links. Restart Storybook after adding or removing sheets.
- `SITE_BASE=https://example.org/ npm run build-samples` builds the sheets for another host.
- `SITE_PIN=https://cdn.jsdelivr.net/gh/<owner>/<repo>@<commit sha>/ npm run build-samples` declares that release as the sheets' pin. Pin the release tag's full 40-character commit hash, not the tag: a tag can be moved, and every copy pinned to it would then run whatever it points at; jsDelivr serves a hash unchanged. The tag stays the release's human name. A copy saved from the site has its URLs rewritten to it, so it keeps the runtime and assets it was saved with. Without `SITE_PIN` the build pins to the latest git tag reachable from `HEAD`, by that tag's full commit hash on jsDelivr (the repository named by `SITE_BASE`'s `<owner>.github.io/<repo>`): tagging a release and running `npm run build` publishes sheets pinned to it. With no tag yet the sheets declare no pin and load from the site; `RELEASE-PROCEDURE.md` describes how to release. It is also the release `samples/upgrade.html` moves saved sheets to; without it the page says there is none.

## Layout

| Path | What it is |
|---|---|
| `samples/docs/rpg/<game>/html/*.html` | The fragments a sheet is built from, one grid cell per file, in file name order |
| `samples/docs/rpg/<game>/sheet.json` | The sheet's `lang`, static `title` and `description`, and optionally its `symbolManifest` (see [the symbol libraries](docs/README.md#character-sheet-symbol-libraries)) |
| `samples/docs/rpg/assets/` | Images shared between games, such as the Eon aspects' drawings and their `symbols.json` |
| `samples/docs/rpg/<game>/assets/` | The game's stylesheets, images and fonts |
| `samples/docs/rpg/<game>/character-sheet.html` | The built sheet, committed because GitHub Pages serves the repo as it is |
| `samples/assets/css/` | `rpg.css`, `fonts.css` and `print.css`, shared by every sheet, and the copy of `mmr.default.css`. `rpg.css` declares the cascade layers, `mmr-default, rpg-base, rpg-components, game-theme, game-sheet`, so a game overrides the shared rules by layer rather than specificity or `!important` |
| `samples/assets/fonts/` | The fonts `fonts.css` declares, each with its licence |
| `samples/components/` | Demo pages of single components |
| `samples/upgrade.html` | The upgrade page, built from `src/samples/upgrade/`: a saved sheet moved to the release `SITE_PIN` names, with fresh sharing rooms. Its script is `lib/upgrade.bundle.js` |
| `samples/open.html` | The open page, built from `src/samples/open/`: a saved sheet of the site or of one of its releases opens in a new tab. Its script is `lib/open.bundle.js`; `npm run dev` builds it against its own origin |
| `samples/join.html` | The join page, built from `src/samples/join/`: a sharing key pasted, or the join link a shared sheet shows with its key (and as a QR code), asks the sheet's room for the sheet, which a player sharing it sends and which opens in a new tab as on the open page. Its script is `lib/join.bundle.js`. `npm run dev` and the storybook build it, the upgrade page and the open page against their own origin |
| `lib/` | The bundles built from the submodule, committed for the same reason as the sheets |
| `<N>-*.md`, `CONSOLIDATION.md` and their `*-OVERVIEW.dot` | The open review items: the site's, one numbered file per kind, and those between the packages of the site and the submodule, each with the order to resolve them in. `QUESTIONS-FOR-OWNER.md` holds the owner's open questions |
| `pack/` | The build (`build-lib.ts`, `build.ts`, `sheets.ts`), the checks (`validate.ts`, each one in `checks.ts`) and the dev server (`dev.ts`, its request handling in `dev-server.ts`) |

## Writing fragments

Fragments write URLs relative to their sheet's folder (`assets/images/frame.webp`). The build makes them absolute against `SITE_BASE`, so a sheet that is saved and opened elsewhere still finds its assets. Stylesheets use URLs relative to themselves.

The sheets and the upgrade page declare a Content-Security-Policy (`src/samples/content-security-policy.ts`), which saved copies keep. Scripts run only from `lib/`, so a fragment carries no inline script, `on*` handler or `javascript:` URL. Anything a sheet loads from somewhere new needs a source in the policy.

Fragments are plain HTML, written out in full even where that repeats markup, so they can be read and edited as they are. Don't add attributes, classes or elements whose only purpose is to make the markup more compact (includes, repeats, templating). Markup that a feature can't work without, such as the `data-formula-*` attributes, is the exception.

### Formula style
- Read a field as `name.value`, not as the bare alias. A `<select>` too: `select! -> rng` and `rng.value = "C"`, not `select!@value`.
- Use `Sum([a.value, b.value])` where a blank should count as 0. In `+`, `*` and the like, a blank field makes the result blank.
- Leave the alias to the selector (`#PSY` binds `PSY`), and write `-> alias` only where it can't be inferred or two branches share it.
- Inside a cell that can be copied, select with `closest(...)` rather than a global `#id`, which a copy would duplicate.

The language itself is described in [mmr/packages/data-formula/docs/LANGUAGE.md](mmr/packages/data-formula/docs/LANGUAGE.md).

## What the site takes from @mmr/document

Every path the build reads from the submodule is in `pack/mmr-paths.js`, except three: `pack/build-lib.ts` imports the submodule's lib build, `tsconfig.json` extends `mmr/tsconfig.base.json` and includes the web components' `globals.d.ts`, and the sheet shell and the upgrade under `src/`, browser code that cannot import node's `path`, take `componentsFile` and `loaderFile` from `build/lib-entries.js` directly.

| The site needs | Taken from |
|---|---|
| lib/: the scripts the sheets load | the submodule's own lib build, `mmr/build/lib.ts`, which `pack/build-lib.ts` runs into `lib/` |
| The bundles the loader fetches on demand (`lib/<name>.bundle.js`) | `entries` of kind `hook`, the submodule's `build/lib-entries.js` (re-exported by `pack/mmr-paths.js`) |
| The editor windows' scripts (formula and SVG) | the entries of kind `window` |
| The e-book's script (`lib/mmr.book.js`) | the entry of kind `book` |
| The loader every sheet runs (`lib/mmr.documents.js`) | the entry of kind `loader`, `src/mmr.document.ts`; its file name and the components' (`lib/mmr.bundle.js`) are `loaderFile` and `componentsFile` |
| The type of the sheet's config script (`application/mmr+json`) | `CONFIG_SCRIPT_TYPE` of `@mmr/document/config` |
| The code the scripts share, the formula engine and its wasm among it | hash-named chunks beside them; one script references the wasm, which `npm run validate` checks |
| The components' stylesheets | `defaultStyleSheets`, the `css/default.css` of each package that owns some, joined into `samples/assets/css/mmr.default.css` |
| The elements the sheets use | `mmr-dynamic-grid`, `mmr-resize-handle`, `mmr-table`, `mmr-block`, `mmr-state-counter`, `mmr-embed`, `mmr-svg-canvas` |
| The attributes the sheets use | `data-fx-sel-*` / `data-fx-expr-*` for `value`, `checked`, `hidden`, `max` and `text`; `data-fx-use` where a field shares one of them, see `html/000 formler.html` |

## Licence

The code is MIT, see `LICENSE`. The game art and fonts under each game's `assets/` belong to their publishers, see the `LICENSE.md` files there.
