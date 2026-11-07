/**
 * The upgrade page, samples/upgrade.html, written by pack/build.ts with the latest release
 * in it, so the page needs no request to find it. Without a release there is nothing to upgrade to, and it says so.
 */
import type { Release } from '@mmr/site/src/samples/upgrade/upgrade-sheet'
import { scriptJson } from '@mmr/common/markup'
import { upgradePagePolicy } from '@mmr/site/src/samples/content-security-policy'

export function upgradeDocument(release: Release | null): string {
    const form = release == null
        ? `<p>There is no release to upgrade to yet.</p>`
        : `<p><label>Saved sheet: <input type="file" id="sheet" accept=".html,text/html"></label> or drop it on this page.</p>
        <p id="status" role="status"></p>`

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Upgrade a saved sheet</title>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="${upgradePagePolicy}">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="Moves a saved character sheet to the latest release of the site.">
    <link rel="icon" href="docs/rpg/assets/images/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="assets/css/samples.css">
    <script type="application/json" id="release">${scriptJson(release)}</script>
    <script src="../lib/upgrade.bundle.js" type="module"></script>
</head>
<body>
    <nav class="site-nav" aria-label="Main navigation">
        <a href="docs/rpg/index.html">RPG sheets</a>
        <a href="open.html">Open</a>
        <a href="join.html">Join</a>
        <a href="upgrade.html" aria-current="page">Upgrade</a>
    </nav>
    <main>
        <h1>Upgrade a saved sheet</h1>
        <p>A saved sheet keeps running on the release it was saved with, so later fixes do not reach it. Upgrading moves a copy to the latest release; the upgraded copy is downloaded under the same name.</p>
        <p>The upgraded copy no longer shares with copies on the old release. To play together again, send it to your fellow players.</p>
        ${form}
    </main>
</body>
</html>
`
}
