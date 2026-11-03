/**
 * The character sheet's document shell.
 *
 * mmr.github.io's `pack/sheets.ts` writes it with the site's URLs, or, for the storybook, with its own
 * server's, so a sheet saved from a story loads this working tree's hooks
 * rather than the published ones.
 */
import { CONFIG_SCRIPT_TYPE } from '@mmr/document/config'
import { CURRENT_SCHEMA } from '@mmr/document/migrations'
import { componentsFile, loaderFile } from '@mmr/document/build/lib-entries.js'
import { escapeAttribute, escapeText, scriptJson } from '@mmr/common/markup'
import { formatValue } from '@mmr/data-formula/formula-sink'
import { sheetPolicy } from '@mmr/site/src/samples/content-security-policy'
import type { SymbolLibrary } from '@mmr/text-symbols'

export interface CharacterSheetDocumentOptions {
    symbols?: SymbolLibrary
    /** The language the sheet is written in, ex "sv". */
    lang: string
    /** Shown until the formula fills the title in from the character's name. */
    title: string
    description: string
    /** Where the hook bundles live. Ends in "/". */
    libRoot: string
    /** Where the shared sample stylesheets live. Ends in "/". */
    samplesRoot: string
    /** The game's own stylesheet URLs. */
    styleSheets: readonly string[]
    /** Markup for the inside of `<mmr-dynamic-grid id="character-sheet">`. */
    content: string
    /**
     * Declared to @mmr/document as its `pin` config: a saved copy has every `href` and `src`
     * under `from` rewritten to `to`, the release it keeps loading. The live page is not rewritten.
     */
    pin?: { from: string, to: string }
    /** Declared to @mmr/document as its `joinPage` config: the site's join page, which the sharing key links to. */
    joinPage?: string
    /**
     * Files of `libRoot` the scripts load only after others: the chunks they import, however deep, as modules, and a
     * `.wasm` as the fetch that instantiates it. Preloaded so their requests start with the scripts' own.
     */
    preloads?: readonly string[]
}

/*The sheet's grid, the one element shared with other players*/
const SHEET_ID = "character-sheet"

export function characterSheetDocument({
    lang,
    title,
    description,
    libRoot,
    samplesRoot,
    styleSheets,
    content,
    pin,
    joinPage,
    symbols,
    preloads = [],
}: CharacterSheetDocumentOptions): string {
    const cssLinks = styleSheets.map(url => `<link rel="stylesheet" href="${escapeAttribute(url)}">`).join('\n    ')
    /*Sharing touches the sheet only, never the rest of the page*/
    const share = [{ root: `#${SHEET_ID}` }]
    /*
    A sheet built now holds the current markup, so a later release knows which migrations it needs. Written after the
    scripts and preloads, so the browser finds their URLs before a large symbol library has arrived; module scripts run
    once the page is parsed, the config in it.
    */
    const config = `\n    <script type="${CONFIG_SCRIPT_TYPE}">${scriptJson({ share, ...(pin == null ? {} : { pin }), ...(joinPage == null ? {} : { joinPage }), schema: CURRENT_SCHEMA, ...(symbols == null ? {} : { symbols }) })}</script>`
    /*The live page loads from the roots and a saved copy from the pin's, so the policy names both and a save leaves it as it is*/
    const pinned = (root: string) => pin == null || !root.startsWith(pin.from) ? [root] : [root, pin.to + root.slice(pin.from.length)]
    const csp = sheetPolicy({ libRoots: pinned(libRoot), samplesRoots: pinned(samplesRoot) })
    /*Credentials and mode as the engine's own fetch of the wasm, or the browser fetches it a second time*/
    const preloadLinks = preloads.map(file => `\n    ${file.endsWith('.wasm')
        ? `<link rel="preload" href="${escapeAttribute(libRoot + file)}" as="fetch" type="application/wasm" crossorigin>`
        : `<link rel="modulepreload" href="${escapeAttribute(libRoot + file)}">`}`).join('')

    return `<!DOCTYPE html>
<html lang="${escapeAttribute(lang)}">
<head>
    <title data-fx-sel-text="#name" data-fx-expr-text="${escapeAttribute(`If(name.value = "", ${formatValue(title)}, name.value)`)}">${escapeText(title)}</title>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="${escapeAttribute(csp)}">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="${escapeAttribute(description)}">
    <link rel="icon" href="${escapeAttribute(samplesRoot)}docs/rpg/assets/images/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/mmr.default.css">
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/fonts.css">
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/rpg.css">
    ${cssLinks}
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/print.css" media="print">
    <script src="${escapeAttribute(libRoot + componentsFile)}" type="module"></script>
    <script src="${escapeAttribute(libRoot + loaderFile)}" type="module"></script>${preloadLinks}${config}
</head>
<body spellcheck="false">
    <mmr-dynamic-grid id="${SHEET_ID}">
        ${content}
    </mmr-dynamic-grid>
</body>
</html>
`
}
