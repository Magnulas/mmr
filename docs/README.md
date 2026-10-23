# mmr.github.io: public interface

The site has no published package API. Its public interface is the small set of functions in `src/samples/` that
`pack/` calls to build the character sheets and the upgrade page, plus the browser script of the upgrade page.

Source files of the public interface:

- [character-sheet-content.ts](../src/samples/docs/rpg/character-sheet-content.ts)
- [character-sheet-document.ts](../src/samples/docs/rpg/character-sheet-document.ts)
- [upgrade-sheet.ts](../src/samples/upgrade/upgrade-sheet.ts)
- [upgrade-document.ts](../src/samples/upgrade/upgrade-document.ts)
- [upgrade-page.ts](../src/samples/upgrade/upgrade-page.ts)
- [html-escape.ts](../src/samples/html-escape.ts)
- [content-security-policy.ts](../src/samples/content-security-policy.ts)
- [pack/sheets.ts](../pack/sheets.ts), the build that ties them together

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
    esc["html-escape"] --> doc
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
names (`aria-labelledby`) from the labels and headings beside them, fields a formula fills in get the `rpg-derived`
class, and with `baseUrl` relative `href`/`src` are made absolute. Throws if a file holds no elements.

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

### `characterSheetDocument(options)`

Returns the whole html document of a sheet: head with the title (filled from the character's name by a formula),
description, stylesheets, the `application/mmr+json` config, the sheet's Content-Security-Policy (`sheetPolicy`) and
the `mmr.bundle.js` and `mmr.documents.js` module scripts. The config declares that sharing touches only the sheet's
grid, the pin when one is given, and the current schema, so a later release knows which migrations a saved copy needs.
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
Type: `CharacterSheetDocumentOptions`.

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

### `NotASheetError`

The error `upgradeSheet` throws for a file it cannot upgrade; its message is shown to the player.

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

## html-escape

### `escapeText(value)`

Escapes `&` and `<` for HTML text content.

```ts
escapeText('a < b & c') // 'a &lt; b &amp; c'
```

### `escapeAttribute(value)`

`escapeText` plus `"`, for a double-quoted attribute.

```ts
`<meta content="${escapeAttribute('say "hi"')}">` // <meta content="say &quot;hi&quot;">
```

### `scriptJson(value)`

`JSON.stringify` with `</` escaped, so the value can sit inside a `<script>` element.

```ts
scriptJson({ html: '</script>' }) // '{"html":"<\\/script>"}'
```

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
| `img-src`, `media-src` | the samples roots, any `https:` address, `data:` and `blob:` (as mmr-embed and the painter make them), and `file:` for a sheet opened from disk |
| `object-src` | the same, without `blob:` |
| `connect-src` | the lib and samples roots, any `https:` address and the signalling servers |
| `base-uri`, `form-action` | nothing |

```ts
import { sheetPolicy } from '@mmr/site/src/samples/content-security-policy'

sheetPolicy({ libRoots: ['https://magnulas.github.io/mmr/lib/'], samplesRoots: ['https://magnulas.github.io/mmr/samples/'] })
// "default-src 'none'; script-src https://magnulas.github.io/mmr/lib/ 'wasm-unsafe-eval'; ..."
```

### `upgradePagePolicy`

The upgrade page's policy, a string: its own script and icon from where it is served (`'self'`), nothing else.

### `SIGNALING`

The signalling servers a sheet may connect to: dom-shared-page's `PUBLIC_SIGNALING`, written out so the upgrade page's
bundle does not take in the WebRTC transport. A test checks that the two agree.

## Build and checks

The build (`npm run build`, `build-samples`, `validate`, `dev`) is in `pack/`; its usage is in the
[README](../README.md). Formula syntax is in `mmr/packages/data-formula/LANGUAGE.md`.
