# mmr.github.io: public interface

The site has no published package API. Its public interface is the small set of functions in `src/samples/` that
`pack/` calls to build the character sheets, the upgrade page, the open page and the join page, plus the browser scripts of those three pages.

Source files of the public interface:

- [character-sheet-content.ts](../src/samples/docs/rpg/character-sheet-content.ts)
- [character-sheet-document.ts](../src/samples/docs/rpg/character-sheet-document.ts)
- [upgrade-sheet.ts](../src/samples/upgrade/upgrade-sheet.ts)
- [upgrade-document.ts](../src/samples/upgrade/upgrade-document.ts)
- [upgrade-page.ts](../src/samples/upgrade/upgrade-page.ts)
- [open-document.ts](../src/samples/open/open-document.ts)
- [open-page.ts](../src/samples/open/open-page.ts)
- [sheet-frame.ts](../src/samples/open/sheet-frame.ts)
- [join-document.ts](../src/samples/join/join-document.ts)
- [join-page.ts](../src/samples/join/join-page.ts)
- [content-security-policy.ts](../src/samples/content-security-policy.ts)
- [pack/symbols.ts](../pack/symbols.ts), the symbol libraries the sheets embed
- [pack/sheets.ts](../pack/sheets.ts), the build that ties them together

The samples escape their text, attributes and JSON blocks with `escapeText`, `escapeAttribute` and `scriptJson` of
`@mmr/common/markup` ([common's docs](../mmr/packages/common/docs/README.md)). The sheet's title formula quotes the title with
`formatValue` of `@mmr/data-formula/formula-sink`.

## Architecture

```mermaid
flowchart LR
    subgraph game["samples/docs/rpg/&lt;game&gt;/"]
        frag["html/*.html fragments"]
        json["sheet.json"]
        css["assets/css"]
    end
    frag --> content["characterSheetContent"]
    content --> doc["characterSheetDocument"]
    json --> doc
    css --> doc
    json -->|symbolManifest| syms["buildSymbolLibrary"]
    syms --> doc
    esc["@mmr/common/markup"] --> doc
    doc --> sheet["character-sheet.html"]
    sheet -->|loads| lib["lib/*.bundle.js (from the mmr submodule)"]
    rel["SITE_PIN release"] --> updoc["upgradeDocument"]
    esc --> updoc
    updoc --> upage["samples/upgrade.html"]
    upage -->|loads| script["upgrade-page.ts (upgrade.bundle.js)"]
    script --> upsheet["upgradeSheet"]
    upsheet --> saved["a saved sheet, moved to the release"]
    build["pack/build.ts, dev.ts, storybook"] --> content
    build --> doc
    build --> updoc
```

`pack/sheets.ts` installs jsdom's `DOMParser` so `characterSheetContent`, written for the browser, runs in the build.

## Character sheet

### `characterSheetContent(files, options?)`

Turns a game's fragment files into the markup for the inside of `<mmr-dynamic-grid id="character-sheet">`. Each file
is one grid cell: every root element gets the slot name `slot<N>` of the file's position. Fields are given accessible
names (`aria-labelledby`) from the labels and headings beside them, fields a formula fills in (a selector and a
non-empty expression, their own or a shared `<template>`'s in any of the files) get the `rpg-derived` class, and with
`baseUrl` relative `href`/`src` are made absolute. Throws if a file holds no elements.

```ts
import { characterSheetContent } from '@mmr/site/src/samples/docs/rpg/character-sheet-content'

const content = characterSheetContent(
    [
        { name: '001 name.html', html: '<label>Name <input id="name"></label>' },
        { name: '002 image.html', html: '<img src="assets/images/frame.webp">' },
    ],
    { baseUrl: 'https://magnulas.github.io/mmr/samples/docs/rpg/Eon-V/' },
)
// <label slot="slot1" ...>...</label>\n<img slot="slot2" src="https://.../frame.webp">
```

Types: `CharacterSheetFragmentFile { name, html }`, `CharacterSheetContentOptions { baseUrl? }`.

### `pinnableUrls(root)`

Yields `{ element, name, url }` for every `href` and `src` under `root` but fragment links (`#...`): the URLs
`baseUrl` makes absolute, and the ones `npm run validate` checks are under the site's base so a saved copy's pin
rewrites them all.

### `characterSheetDocument(options)`

Returns the whole html document of a sheet: head with the title (filled from the character's name by a formula),
description, stylesheets, the sheet's Content-Security-Policy (`sheetPolicy`), the `mmr.bundle.js` and
`mmr.documents.js` module scripts, the preloads and, last, the `application/mmr+json` config, so the browser finds the
scripts before a large symbol library has arrived. The config declares that sharing touches only the sheet's
grid, the pin and the join page (`joinPage`) when given, and the current schema, so a later release knows which
migrations a saved copy needs.
With a pin, the policy names both the site's roots and the pinned ones, so a saved copy keeps the same policy.

```ts
import { characterSheetDocument } from '@mmr/site/src/samples/docs/rpg/character-sheet-document'

const html = characterSheetDocument({
    lang: 'sv',
    title: 'Rollperson',
    description: 'Character sheet for Eon V',
    libRoot: 'https://magnulas.github.io/mmr/lib/',
    samplesRoot: 'https://magnulas.github.io/mmr/samples/',
    styleSheets: ['https://magnulas.github.io/mmr/samples/docs/rpg/Eon-V/assets/css/eon.css'],
    content,
    pin: { from: 'https://magnulas.github.io/mmr/', to: 'https://cdn.jsdelivr.net/gh/owner/repo@<sha>/' },
})
```

`pin` is optional: when given, a saved copy has every `href` and `src` under `from` rewritten to `to`.
`preloads` is optional: files of `libRoot` the scripts load only after others, linked as `rel="modulepreload"`, or for a
`.wasm` as `rel="preload" as="fetch" crossorigin`, matching the formula engine's own fetch. The build passes
`libPreloads()` of `pack/sheets.ts`: every chunk the two scripts import statically, however deep, and the wasm.
Type: `CharacterSheetDocumentOptions`.

## Character-sheet symbol libraries

A game's `sheet.json` may declare `"symbolManifest": "symbols.json"`. The manifest has `version: 1`, a stable
`library` ID, and a `symbols` array. Each symbol has `id`, `label`, `shortcodes` (without colons), and `src`, the SVG
path relative to the manifest. For example:

```json
{
    "version": 1,
    "library": "my-symbols",
    "symbols": [{ "id": "spark", "label": "Spark", "shortcodes": ["spark"], "src": "assets/spark.svg" }]
}
```

`buildSymbolLibrary(manifestFile)` of `pack/symbols.ts` reads the manifest (`readSymbolManifest(file)`) and each
symbol's SVG, removes authoring metadata, normalizes namespaces, drops a traced drawing's specks (paths whose points
span at most 2 square units, which draw nothing at text size) and joins each run of paths painted alike into one,
then validates the library with `validateSymbolLibrary` of `@mmr/text-symbols`. `characterSheetDocument` embeds the
`ValidSymbolLibrary` it returns as its optional `symbols` option, in the `application/mmr+json` config, so saved
files need no manifest fetch. `renderSheetSymbols(markup, library?)` renders the static `span[data-mmr-symbol]`
placeholders of the fragments through the same symbol renderer:

```ts
import { buildSymbolLibrary, renderSheetSymbols } from '#pack/symbols'

const symbols = await buildSymbolLibrary('samples/docs/rpg/Mutant-Chronicles-III/symbols.json')
const html = characterSheetDocument({ ...options, symbols, content: renderSheetSymbols(content, symbols) })
```

Eon III and Eon V share one manifest, `samples/docs/rpg/assets/images/helmgast/aspekter/symbols.json` (library
`eon-aspects`); each document carries its own copy of all 24 aspects.
Mutant Chronicles declares only `dark-symmetry-die`, typed as `:ds:`. Its WOFF2 continues to supply ordinary lettering.
The extracted U+0101 glyph and the migration's embedded copy can be regenerated with:

```sh
uv run --with fonttools==4.67.0 --with brotli==1.2.1 python pack/extract-mutant-symbol.py
```

The extraction uses outline bounds as well as font ascent/descent to preserve the full die. Old Mutant Chronicles
files migrate only explicitly labelled legacy `ā` icon spans when their stylesheet identifies the game; ordinary
text and formula spans remain. Keep the game's and Helmgast's asset attribution with redistributed drawings.

Shortcodes convert in the F2 ProseMirror window. Direct typing on the sheet remains plain text. See the
[text-editor contract](../mmr/packages/text-editor/README.md#document-specific-symbols) for copy/paste, fallback,
validation, and editing behavior.

## Upgrade

### `upgradeSheet(html, release)`

Moves a saved sheet's text to the latest release: its script and stylesheet URLs and its pin go to
`release.release`, and every synced element gets a fresh room and password. Returns `html` unchanged when it is
already on that release. Throws `NotASheetError` when the file is not a sheet of this site or was saved before the
module loader.

```ts
import { upgradeSheet, NotASheetError } from '@mmr/site/src/samples/upgrade/upgrade-sheet'

try {
    const upgraded = upgradeSheet(savedHtml, {
        siteBase: 'https://magnulas.github.io/mmr/',
        release: 'https://cdn.jsdelivr.net/gh/owner/repo@<sha>/',
    })
} catch (error) {
    if (error instanceof NotASheetError) console.log(error.message)
}
```

Type: `Release { siteBase, release }`.

### `sheetSource(html, site)`

The base a saved sheet of this site loads its scripts from: `site.siteBase`, or a release of the same repository as
`site.release` (optional, may be null). Throws `NotASheetError` for any other file and for a sheet saved before the
module loader. `upgradeSheet` and the open page check files with it.

```ts
import { sheetSource } from '@mmr/site/src/samples/upgrade/upgrade-sheet'

sheetSource(savedHtml, { siteBase: 'https://magnulas.github.io/mmr/', release: null })
// 'https://magnulas.github.io/mmr/'
```

### `NotASheetError`

The error `upgradeSheet` and `sheetSource` throw for a file it cannot upgrade; its message is shown to the player.

```ts
new NotASheetError('This file is not a character sheet saved from this site.')
```

### `upgradeDocument(release)`

Returns the html of `samples/upgrade.html`, with `release` embedded as JSON so the page needs no request to find it.
With `null` the page says there is no release yet.

```ts
import { upgradeDocument } from '@mmr/site/src/samples/upgrade/upgrade-document'

const page = upgradeDocument({ siteBase, release })
const noRelease = upgradeDocument(null)
```

### `upgrade-page.ts`

No exports. Built into `lib/upgrade.bundle.js`: reads the embedded release, and upgrades a file chosen in
`#sheet` or dropped on the page, downloading it under its own name and reporting in `#status`.

## Open

`samples/open.html` opens a sheet saved from the site in a frame of its own. The file is untrusted, so it never runs
with the site's origin, whose storage every repository of the account shares (dom-shared-page's
[SECURE-SANDBOX.md](../mmr/packages/dom-shared-page/SECURE-SANDBOX.md)):

- The page frames the file from a `blob:` URL with `sandbox="allow-scripts allow-popups allow-modals allow-downloads"`
  and `allow="clipboard-read; clipboard-write"`. Without `allow-same-origin` the frame's origin is opaque, though a
  `blob:` URL has the page's. `allow-top-navigation`, `allow-popups-to-escape-sandbox` and `allow-forms` are left off.
- The file's markup goes into that frame alone, never into the page's DOM. The page shows no link to the `blob:` URL,
  which would run unsandboxed at the top level, and it revokes the URL when another file replaces it.
- A `blob:` document inherits the policy of the page that made it, beside its own `<meta>`. `openPagePolicy` is
  therefore the outer bound of every opened file: a file that drops or widens its own policy still runs no inline
  script and loads scripts only from the site's and its releases' roots.
- No `hostFrameStorage`: the sheet keeps nothing in the browser and says so, and Ctrl+S saves it as a file.
- Only files `sheetSource` takes are framed. This is a check for the player's sake, not the boundary.
- Clipboard reading is granted so paste through `navigator.clipboard` works. The browser still asks for a gesture or
  permission.

### `openDocument(site)`

Returns the html of `samples/open.html`, with `site` (`OpenSite { siteBase, release }`, `release` null before the
first) embedded as JSON for the page script. Its policy is `openPagePolicy` with the site's `lib/` and `samples/`,
and the release owner's jsDelivr folder (`https://cdn.jsdelivr.net/gh/<owner>/`): a source cannot match
`<repo>@<any tag>/`, so that folder covers every release, and the owner's other repositories too.

```ts
import { openDocument } from '@mmr/site/src/samples/open/open-document'

const page = openDocument({ siteBase, release: sitePin ?? null })
```

### `framingPolicy(site)`

The policy of a page framing the sheets of `site`: `openPagePolicy` with the roots `openDocument` names. The join page
declares it too.

### `open-page.ts`

No exports. Built into `lib/open.bundle.js`: a file chosen in `#sheet` or dropped on the page is checked with
`sheetSource` and framed in `#frame` (`sheetFrame`), replacing the one before. `#status` reports it or the reason it
was refused.

### `sheetFrame(container)`

Returns `show(html, title)`, which frames a sheet in `container` from a `blob:` URL, sandboxed as above, replacing the
frame before and revoking its URL. The open and join pages frame sheets with it.

## Join

`samples/join.html` lets someone without a copy of a shared sheet join it. A shared sheet built by the site declares
`joinPage` (`characterSheetDocument`'s option, `${siteBase}samples/join.html`), so its "Show the sharing key…" shows
a link here with the sheet's first room and its pin's release as the scope in the fragment, and the link's QR code.
The page asks the room for the sheet with dom-shared-page's `requestPage`. Whoever is sharing it answers with the
file a shared save writes, so somebody must have the sheet open. The sheet runs framed as on the open page and joins
the room itself, as a saved copy does. A peer may send any page, so only files `sheetSource` takes are framed, and
the frame is the boundary, as for an opened file.

### `joinDocument(site)`

Returns the html of `samples/join.html`, with `site` (`OpenSite`) embedded as JSON for the page script, a form
(`#join`, its `#key` field) for a pasted key or link, `#status` and `#frame`. Its policy is `framingPolicy(site)`.

### `join-page.ts`

No exports. Built into `lib/join.bundle.js`: reads an invitation from the address's fragment on load, or from `#key`
when the form is sent, with `readInvitation` of `@mmr/document/features/sharing/keys`. A bare key is taken under
`site.release`, the scope of a sheet opened from the site. `#status` follows the request (looking for the room, waiting
for a player to send the sheet, the signalling server unreachable, offline), then says the sheet is open, or why it
was not. A new invitation abandons the request before it.

## Content-Security-Policy

The policy the sheets and the upgrade page declare in a `<meta>`, which saved copies keep. A `<meta>` policy cannot
set `frame-ancestors`, `sandbox` or `report-to`. The inline `<script>`s the pages carry are JSON data blocks, which a
policy does not govern.

### `sheetPolicy(roots)`

A character sheet's policy, for the given `SheetRoots { libRoots, samplesRoots }`, each root ending in `/`.

| Directive | Allows |
|---|---|
| `default-src` | nothing |
| `script-src` | the lib roots, and `'wasm-unsafe-eval'` for the formula engine's wasm: no inline script, event handler, `javascript:` URL or `eval` |
| `style-src` | the samples roots, and `'unsafe-inline'` for the runtime's `<style>` elements and the sheets' `style` attributes |
| `font-src` | the samples roots |
| `img-src`, `media-src` | the samples roots, any `https:` address, `data:` and `blob:` (as mmr-embed and mmr-svg-canvas make them), and `file:` for a sheet opened from disk |
| `object-src` | the same, without `blob:` |
| `connect-src` | the lib and samples roots, any `https:` address and the signalling servers |
| `base-uri`, `form-action` | nothing |

```ts
import { sheetPolicy } from '@mmr/site/src/samples/content-security-policy'

sheetPolicy({ libRoots: ['https://magnulas.github.io/mmr/lib/'], samplesRoots: ['https://magnulas.github.io/mmr/samples/'] })
// "default-src 'none'; script-src https://magnulas.github.io/mmr/lib/ 'wasm-unsafe-eval'; ..."
```

### `openPagePolicy(roots)`

The open page's policy: `sheetPolicy(roots)` and `frame-src blob:`. The `blob:` frame inherits it, so its roots must
cover every sheet the page opens.

### `upgradePagePolicy`

The upgrade page's policy, a string: its own script and icon from where it is served (`'self'`), nothing else.

### `SIGNALING`

The signalling servers a sheet may connect to: dom-shared-page's `PUBLIC_SIGNALING`, written out so the upgrade page's
bundle does not take in the WebRTC transport. A test checks that the two agree.

## Build and checks

The build (`npm run build`, `build-samples`, `validate`, `dev`) is in `pack/`; its usage is in the
[README](../README.md). `pack/sheets.ts` builds against the site it is given: `siteConfig(env?)` reads `SITE_BASE` and
`SITE_PIN` (or the latest tagged release), and `buildSheet(sheet, config, samplesRoot?)` and
`buildUpgradePage(config)`, `buildOpenPage(config)` and `buildJoinPage(config)` take that `SiteConfig { siteBase,
sitePin? }`. `pack/dev.ts` and the storybook middleware serve a sheet the same way, at
`/samples/docs/rpg/<game>/character-sheet.html`, and the upgrade, open and join pages at `/samples/<page>.html`, each
built against their own origin rather than the committed copy built for the published site (`pageResponse`, which
falls back to `sheetResponse`, and `sharedHeaders` of `pack/dev-server.ts`). The storybook takes the pin from
`SITE_PIN` alone, so without it the upgrade page says there is no release to upgrade to. Formula syntax is in [LANGUAGE.md](../mmr/packages/data-formula/docs/LANGUAGE.md).
