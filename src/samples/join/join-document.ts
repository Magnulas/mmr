/**
 * The join page, samples/join.html, written by pack/build.ts: someone without a copy of a shared sheet pastes its
 * sharing key or opens its join link, and whoever is sharing it sends the page, which opens in a new tab.
 */
import { escapeAttribute, scriptJson } from '@mmr/common/markup'
import { openingPolicy, type OpenSite } from '@mmr/site/src/samples/open/open-document'

export function joinDocument(site: OpenSite): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Join a shared sheet</title>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="${escapeAttribute(openingPolicy(site))}">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="Joins a character sheet another player is sharing, without a copy of it.">
    <link rel="icon" href="docs/rpg/assets/images/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="assets/css/samples.css">
    <script type="application/json" id="site">${scriptJson(site)}</script>
    <script src="../lib/join.bundle.js" type="module"></script>
</head>
<body>
    <nav class="site-nav" aria-label="Main navigation">
        <a href="docs/rpg/index.html">RPG sheets</a>
        <a href="open.html">Open</a>
        <a href="join.html" aria-current="page">Join</a>
        <a href="upgrade.html">Upgrade</a>
    </nav>
    <main>
        <h1>Join a shared sheet</h1>
        <p>Paste the sharing key or the join link another player sees in their sheet's menu, under "Show the sharing key". Whoever is sharing the sheet sends it to you, so one of them has to have it open.</p>
        <p>It opens in a new tab, as on the <a href="open.html">open page</a>. The browser does not keep it: save it with Ctrl+S to keep a copy, which stays shared.</p>
        <form id="join"><p><label>Sharing key or join link:<br><textarea id="key" rows="2" autocomplete="off" spellcheck="false"></textarea></label></p><p><button>Join</button></p></form>
        <p id="status" role="status"></p>
    </main>
</body>
</html>
`
}
