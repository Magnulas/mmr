/**
 * The open page, samples/open.html, written by pack/build.ts: a saved sheet chosen or dropped on it opens in a new tab.
 */
import { escapeAttribute, scriptJson } from '@mmr/common/markup'
import { openPagePolicy } from '@mmr/site/src/samples/content-security-policy'

export interface OpenSite {
    /** Where the site is published. Ends in "/". */
    readonly siteBase: string
    /** The latest release's base URL, whose repository's other releases are opened too; null before the first. */
    readonly release: string | null
}

/**
 * The jsDelivr folder of the owner of `release` (`https://cdn.jsdelivr.net/gh/<owner>/`): a policy source cannot
 * match `<repo>@<any tag>/`, so this covers every release of the repository, and the owner's other repositories too
 */
const releasesRoot = (release: string | null) => release?.slice(0, release.lastIndexOf('/', release.lastIndexOf('@')) + 1) || null

/** The policy of a page opening the sheets of `site`: `openPagePolicy` with the site's roots and every release's. */
export function openingPolicy(site: OpenSite): string {
    const releases = releasesRoot(site.release)
    return openPagePolicy({
        libRoots: [`${site.siteBase}lib/`, ...(releases == null ? [] : [releases])],
        samplesRoots: [`${site.siteBase}samples/`, ...(releases == null ? [] : [releases])],
    })
}

export function openDocument(site: OpenSite): string {
    const policy = openingPolicy(site)

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Open a saved sheet</title>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="${escapeAttribute(policy)}">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="Opens a character sheet saved from this site in a new tab.">
    <link rel="icon" href="docs/rpg/assets/images/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="assets/css/samples.css">
    <script type="application/json" id="site">${scriptJson(site)}</script>
    <script src="../lib/open.bundle.js" type="module"></script>
</head>
<body>
    <nav class="site-nav" aria-label="Main navigation">
        <a href="docs/rpg/index.html">RPG sheets</a>
        <a href="open.html" aria-current="page">Open</a>
        <a href="join.html">Join</a>
        <a href="upgrade.html">Upgrade</a>
    </nav>
    <main>
        <h1>Open a saved sheet</h1>
        <p>Choose a character sheet you saved with Ctrl+S, or drop it on this page. It opens in a new tab.</p>
        <p>Save the sheet in the new tab with Ctrl+S to keep your changes.</p>
        <p>A sheet saved on an older release that does not work here can be moved to the latest one on the <a href="upgrade.html">upgrade page</a>.</p>
        <p><label>Saved sheet: <input type="file" id="sheet" accept=".html,text/html"></label></p>
        <p id="status" role="status"></p>
    </main>
</body>
</html>
`
}
