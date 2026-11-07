/**
 * The Content-Security-Policy the site's pages declare in a `<meta>`, the one form a static page on GitHub Pages
 * and a saved file both carry. A second line behind the sanitizer, against markup a peer sends.
 *
 * Scripts run only from the lib roots given: no inline script or event handler, no javascript: URL, no eval.
 * `'wasm-unsafe-eval'` lets the formula engine compile its wasm. The inline `<script>`s the pages carry are JSON
 * data blocks, which a policy does not govern. A `<meta>` policy cannot set `frame-ancestors`, `sandbox` or
 * `report-to`.
 */

import { PUBLIC_SIGNALING } from '@mmr/dom-shared-page/constants'

export interface SheetRoots {
    /** Where the scripts, the chunks and the wasm are loaded from. Each ends in "/". */
    libRoots: readonly string[]
    /** Where the stylesheets, fonts and images are loaded from. Each ends in "/". */
    samplesRoots: readonly string[]
}

const policy = (directives: Record<string, readonly string[]>) =>
    Object.entries(directives).map(([name, sources]) => [name, ...sources].join(' ')).join('; ')

/**
 * A character sheet's policy. Styles allow inline, for the runtime's `<style>` elements and the sheets' `style`
 * attributes. Pictures, media and embeds come from any https address, `data:` and `blob:` as mmr-embed and
 * mmr-svg-canvas make them, and `file:` for a sheet opened from disk; the connections are those, the wasm and signalling.
 */
export const sheetPolicy = (roots: SheetRoots): string => policy(sheetDirectives(roots))

function sheetDirectives({ libRoots, samplesRoots }: SheetRoots): Record<string, readonly string[]> {
    const media = [...samplesRoots, 'https:', 'data:', 'blob:', 'file:']
    return {
        'default-src': ["'none'"],
        'script-src': [...libRoots, "'wasm-unsafe-eval'"],
        'style-src': [...samplesRoots, "'unsafe-inline'"],
        'font-src': samplesRoots,
        'img-src': media,
        'media-src': media,
        'object-src': [...samplesRoots, 'https:', 'data:', 'file:'],
        'connect-src': [...libRoots, ...samplesRoots, 'https:', ...PUBLIC_SIGNALING],
        'base-uri': ["'none'"],
        'form-action': ["'none'"],
    }
}

/**
 * The open and join pages' policy covers every release a sheet may be saved on.
 * A sheet opened in a `blob:` tab inherits this policy beside its own.
 */
export const openPagePolicy = (roots: SheetRoots): string => sheetPolicy(roots)

/**The upgrade page's policy: its own script, stylesheet and icon, from where it is served*/
export const upgradePagePolicy = policy({
    'default-src': ["'none'"],
    'script-src': ["'self'"],
    'style-src': ["'self'"],
    'img-src': ["'self'"],
    'base-uri': ["'none'"],
    'form-action': ["'none'"],
})
