/**
 * The Content-Security-Policy the site's pages declare in a `<meta>`, the one form a static page on GitHub Pages
 * and a saved file both carry (UNRESOLVED SITE-SEC2). A second line behind the sanitizer, against markup a peer sends.
 *
 * Scripts run only from the lib roots given: no inline script or event handler, no javascript: URL, no eval.
 * `'wasm-unsafe-eval'` lets the formula engine compile its wasm. The inline `<script>`s the pages carry are JSON
 * data blocks, which a policy does not govern. A `<meta>` policy cannot set `frame-ancestors`, `sandbox` or
 * `report-to`.
 */

/*shared-page's PUBLIC_SIGNALING, written out so the upgrade page's bundle does not take in y-webrtc*/
export const SIGNALING = ["wss://y-webrtc-eu.fly.dev"] as const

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
 * attributes. Pictures, media and embeds come from any https address, `data:` and `blob:` as mmr-embed and the
 * painter make them, and `file:` for a sheet opened from disk; the connections are those, the wasm and signalling.
 */
export function sheetPolicy({ libRoots, samplesRoots }: SheetRoots): string {
    const media = [...samplesRoots, 'https:', 'data:', 'blob:', 'file:']
    return policy({
        'default-src': ["'none'"],
        'script-src': [...libRoots, "'wasm-unsafe-eval'"],
        'style-src': [...samplesRoots, "'unsafe-inline'"],
        'font-src': samplesRoots,
        'img-src': media,
        'media-src': media,
        'object-src': [...samplesRoots, 'https:', 'data:', 'file:'],
        'connect-src': [...libRoots, ...samplesRoots, 'https:', ...SIGNALING],
        'base-uri': ["'none'"],
        'form-action': ["'none'"],
    })
}

/**The upgrade page's policy: its own script and icon, from where it is served*/
export const upgradePagePolicy = policy({
    'default-src': ["'none'"],
    'script-src': ["'self'"],
    'img-src': ["'self'"],
    'base-uri': ["'none'"],
    'form-action': ["'none'"],
})
