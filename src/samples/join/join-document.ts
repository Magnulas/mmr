/**
 * The join page, samples/join.html, written by pack/build.ts: someone without a copy of a shared sheet pastes its
 * sharing key or opens its join link, and whoever is sharing it sends the page, which runs in a sandboxed frame as
 * on the open page.
 */
import { escapeAttribute, scriptJson } from '@mmr/common/markup'
import { framingPolicy, type OpenSite } from '@mmr/site/src/samples/open/open-document'

export function joinDocument(site: OpenSite): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Join a shared sheet</title>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="${escapeAttribute(framingPolicy(site))}">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="Joins a character sheet another player is sharing, without a copy of it.">
    <link rel="icon" href="docs/rpg/assets/images/favicon.svg" type="image/svg+xml">
    <style>#frame iframe { display: block; width: 100%; height: 90vh; border: 1px solid; } #key { width: 100%; }</style>
    <script type="application/json" id="site">${scriptJson(site)}</script>
    <script src="../lib/join.bundle.js" type="module"></script>
</head>
<body>
    <h1>Join a shared sheet</h1>
    <p>Paste the sharing key or the join link another player sees in their sheet's menu, under "Show the sharing key". Whoever is sharing the sheet sends it to you, so one of them has to have it open.</p>
    <p>It runs below, walled off from this site, as on the <a href="open.html">open page</a>. The browser does not keep it: save it with Ctrl+S to keep a copy, which stays shared.</p>
    <form id="join"><p><label>Sharing key or join link:<br><textarea id="key" rows="2" autocomplete="off" spellcheck="false"></textarea></label></p><p><button>Join</button></p></form>
    <p id="status" role="status"></p>
    <div id="frame"></div>
</body>
</html>
`
}
