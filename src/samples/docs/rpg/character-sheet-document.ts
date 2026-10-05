/**
 * The character sheet's document shell.
 *
 * mmr.github.io's `pack/build.ts` writes it with the site's URLs, the storybook with its own
 * server's, so a sheet saved from a story loads this working tree's hooks
 * rather than the published ones.
 */
import { escapeAttribute, escapeText, scriptJson } from '@mmr/site/src/samples/html-escape'

export interface CharacterSheetDocumentOptions {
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
     * Written as `<base>`, so relative asset URLs still resolve once the file
     * is saved and opened locally.
     */
    baseHref?: string
    /**
     * Declared to @mmr/document as its `pin` config: a saved copy has every `href` and `src`
     * under `from` rewritten to `to`, the release it keeps loading. The live page is not rewritten.
     */
    pin?: { from: string, to: string }
}

/*The sheet's grid, the one element shared with other players*/
const SHEET_ID = "character-sheet"

/** `text` as a string in a formula: quoted, its backslashes and quotes escaped */
const formulaString = (text: string) => `'${text.replace(/[\\']/g, '\\$&')}'`

export function characterSheetDocument({
    lang,
    title,
    description,
    libRoot,
    samplesRoot,
    styleSheets,
    content,
    baseHref,
    pin,
}: CharacterSheetDocumentOptions): string {
    const base = baseHref == null ? '' : `\n    <base href="${escapeAttribute(baseHref)}">`
    const cssLinks = styleSheets.map(url => `<link rel="stylesheet" href="${escapeAttribute(url)}">`).join('\n    ')
    /*Sharing touches the sheet only, never the rest of the page (@mmr/document's ARCHITECTURE A9)*/
    const share = [{ root: `#${SHEET_ID}` }]
    const config = `\n    <script type="application/mmr+json">${scriptJson(pin == null ? { share } : { share, pin })}</script>`

    return `<!DOCTYPE html>
<html lang="${escapeAttribute(lang)}">
<head>
    <title data-formula-selector-text="#name" data-formula-expression-text="${escapeAttribute(`if name.value == '' then ${formulaString(title)} else name.value`)}">${escapeText(title)}</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="${escapeAttribute(description)}">${base}
    <link rel="icon" href="${escapeAttribute(samplesRoot)}assets/images/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/mmr.default.css">
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/fonts.css">
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/rpg.css">
    ${cssLinks}
    <link rel="stylesheet" href="${escapeAttribute(samplesRoot)}assets/css/print.css" media="print">${config}
    <script src="${escapeAttribute(libRoot)}mmr.bundle.js" type="module"></script>
    <script src="${escapeAttribute(libRoot)}mmr.documents.js" type="module"></script>
</head>
<body spellcheck="false">
    <mmr-dynamic-grid id="${SHEET_ID}">
        ${content}
    </mmr-dynamic-grid>
</body>
</html>
`
}
