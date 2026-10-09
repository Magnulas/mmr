# 3-SECURITY-ISSUES — the site (mmr.github.io)

The threat model is @mmr/document's and shared-page's: a peer holding a sheet's room can write any markup into `#character-sheet`, which shared-page's sanitizer filters. What the site adds: the pages it hosts on `magnulas.github.io`, the Content-Security-Policy its sheets declare (`src/samples/content-security-policy.ts`), the upgrade page, and the dev servers.

What was checked and holds:

- **No page of the site reads its address into markup.** `index.html` has no script. The upgrade page writes only text (`src/samples/upgrade/upgrade-page.ts:19-25`, `textContent`) and reads only the file the player picks. The sheets run scripts from `lib/` alone (the policy's `script-src`); the runtime reads `#key=` as a room password (`mmr/packages/shared-page/src/session.ts:783-785`) and `?mmr-debug` as a flag, neither into markup. The component demos (`samples/components/*.html`) read nothing. So DOC-S12's worst case, a DOM-based XSS reached through `mmr-embed src`, has no target among the site's own pages. Other repositories the account publishes with Pages share the origin and were not checked here.
- **The site's own sheets carry no room** until a player saves one, so a peer embedding `character-sheet.html#key=…` gets a page that joins nothing. It still boots a second sheet in the viewer's tab, with its own restore offer for the same stored copy (its fingerprint is the live sheet's): Discard pressed there discards the viewer's own unsaved edits of that sheet. That is DOC-S12's "boots a second sheet inside it", and its fix covers it.
- **The policy and the upgrade**: `upgradeSheet` moves the policy's sources with the URLs (`upgrade-sheet.ts:36`) and adds one to a copy saved before it (`:38`); the escaping of the title, the description and the config is tested (`character-sheet-document.test.ts:30`, `:82`).

Reported elsewhere: **DOC-S11 / SP-S17**, the synced root without `contain: paint`. The site's stylesheets do not set it on `#character-sheet` either (no `contain` in `samples/assets/css/` or a game's `assets/css/`). When DOC-S11 lands, check in a browser that the control panel over a hovered item in the sheet's first row is not clipped: the panel is drawn above the item (`mmr/packages/web-components/src/components/draggable-control-panel.ts:177-178`, `bottom: 100%`).

### SITE-SEC5. The dev server lets any web page read the working tree — Low
- **Where:** `pack/dev.ts:68` (`'Access-Control-Allow-Origin': '*'` on every response), with `:42-46` (anything under the repository, except dot-folders).
- **What:** the header is there so a saved sheet opened from disk (a `null` origin) can load its module scripts from the server (`:67`). Sent on every path, it also lets every page the developer visits while `npm run dev` runs `fetch` any file of the working tree, untracked ones included (saved characters, `md/` notes, `debug-storybook.log`). The Storybook middleware sends it for `/lib` only (`.storybook/middleware.js:57-60`).
- **Fix:** send it only for `/lib/` and `/samples/`, which a saved sheet loads from.
- **Size:** S.
