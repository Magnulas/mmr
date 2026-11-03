/**
 * The open page, samples/open.html, written by pack/build.ts: a saved sheet chosen or dropped on it runs in a frame
 * sandboxed without `allow-same-origin`, so the file never runs with the site's origin.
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

/** The policy of a page framing the sheets of `site`: `openPagePolicy` with the site's roots and every release's. */
export function framingPolicy(site: OpenSite): string {
    const releases = releasesRoot(site.release)
    return openPagePolicy({
        libRoots: [`${site.siteBase}lib/`, ...(releases == null ? [] : [releases])],
        samplesRoots: [`${site.siteBase}samples/`, ...(releases == null ? [] : [releases])],
    })
}

export function openDocument(site: OpenSite): string {
    const policy = framingPolicy(site)

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Open a saved sheet</title>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="${escapeAttribute(policy)}">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="Opens a character sheet saved from this site, walled off from the site.">
    <link rel="icon" href="docs/rpg/assets/images/favicon.svg" type="image/svg+xml">
    <style>#frame iframe { display: block; width: 100%; height: 90vh; border: 1px solid; }</style>
    <script type="application/json" id="site">${scriptJson(site)}</script>
    <script src="../lib/open.bundle.js" type="module"></script>
</head>
<body>
    <h1>Open a saved sheet</h1>
    <p>Choose a character sheet you saved with Ctrl+S, or drop it on this page. It runs below, walled off from this site: what is shown in the frame comes from the file, not from the site, and it cannot reach the site or what your browser keeps for it.</p>
    <p>The browser does not keep the changes made here. Save the sheet with Ctrl+S to keep them.</p>
    <p>A sheet saved on an older release that does not work here can be moved to the latest one on the <a href="upgrade.html">upgrade page</a>.</p>
    <p><label>Saved sheet: <input type="file" id="sheet" accept=".html,text/html"></label></p>
    <p id="status" role="status"></p>
    <div id="frame"></div>
</body>
</html>
`
}
