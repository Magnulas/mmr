# 3-SECURITY-ISSUES — @mmr/site

Review of 2026-10-31. Since the last review (2026-10-24, 06d6bc2) the Eon sheets embed a symbol library built by pack/symbols.ts (503d8ea), the submodule update e9ac7f0 moved the favicon and the Helmgast images under samples/docs/rpg/assets/, the sheets' layout and fragments were fixed (ccca324), the sheets' formulas moved to Power Fx (ce3506b), and the submodule was updated several times. Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`.

### SITE-S1. The dev server serves the working tree to any Host header, so a DNS-rebinding page can read it despite the CORS restriction — Low
- **Where:** pack/dev.ts:58-73, pack/dev.ts:42-44
- **What:** pack/dev.ts listens on 127.0.0.1 and limits `Access-Control-Allow-Origin: *` to /lib/ and /samples/ (lines 68-71). The comment gives the reason: "any page the developer visits meanwhile could otherwise read the whole working tree". The request handler never looks at `req.headers.host`. A page on a domain the attacker controls can rebind its DNS name to 127.0.0.1. Its requests then count as same-origin, CORS no longer applies, and it can read every path the handler serves: every non-dot path under the repository root, such as untracked notes like QUESTIONS-FOR-OWNER.md, debug-storybook.log, src/, pack/, mmr/ and node_modules. The Storybook server does not have this gap: storybook/dist/core-server/index.js installs getHostValidationMiddleware ahead of .storybook/middleware.js, and with `--host 127.0.0.1` that middleware accepts only IP and localhost hosts.
- **Fix:** At the top of the createServer callback, before any path handling, answer 403 unless `req.headers.host` is exactly `localhost:${port}` or `127.0.0.1:${port}` (add `[::1]:${port}` if the server should later listen on IPv6). Then reword the comment at lines 68-69 so that it covers both checks. A raw http.request for /README.md with `Host: rebound.example:${port}` then gets 403, where today it gets 200 with the README; the same request with `Host: localhost:${port}` still gets 200.
- **Size:** S
- **Depends on:** SITE-T14
- **Obsoleted by:** none

### SITE-S2. The dev server's dot-file guard checks the URL's '/' segments, not the resolved path, so on Windows a backslash reaches .git and .cache — Low
- **Where:** pack/dev.ts:42-44
- **What:** The guard on line 44 splits the decoded URL path on '/' and rejects a segment that starts with '.'. It then checks only that `path.join(repoRoot, urlPath)` stays under repoRoot. On Windows, path.join also treats `\` as a separator. `/x%5C..%5C.git%5Cconfig` decodes to the single URL segment `x\..\.git\config`, which does not start with '.', and joins to `<repo>\.git\config`, which is inside repoRoot. That file is then served, against the stated rule "nothing in it that starts with a dot (.git, .cache)". On Linux, where the site is developed today, `\` is not a separator and the guard holds.
- **Fix:** Run the dot check on the resolved path. Compute `const relative = path.relative(repoRoot, file)`, then reject when `relative.startsWith('..')`, when `path.isAbsolute(relative)`, or when `relative.split(path.sep).some(s => s.startsWith('.'))`. This replaces both conditions on line 44.
- **Size:** S
- **Depends on:** SITE-T14
- **Obsoleted by:** none

### SITE-S3. upgradeSheet looks for the declared pin anywhere in the saved file, so text a player typed can stand in for it and the upgraded copy gets no pin — Low
- **Where:** src/samples/upgrade/upgrade-sheet.ts:40, src/samples/upgrade/upgrade-sheet.ts:46-50
- **What:** withPin tests and replaces `PIN = /("pin":\{"from":"[^"]*","to":")[^"]*"/` across the whole file text. The other rewrites stay inside start tags through inStartTags, and @mmr/document's fresh-rooms module (mmr/src/features/sharing/fresh-rooms.ts) documents that limit as what keeps typed text out of reach. The PIN search has no such limit. HTML serialization leaves `"` unescaped in text nodes, so a contenteditable cell or a textarea in a sheet saved before pinning can hold the characters `"pin":{"from":"a","to":"b"`, and any sharing peer can type them. PIN.test then succeeds, the player's text is rewritten, and the config script's pin is never added. As the comment on lines 42-45 says, the upgraded copy then has no ownUrls and no room scope (mmr/src/boot.ts:344 takes the scope from `config.pin?.to`). Content in the file decides how its own security-relevant config is rewritten.
- **Fix:** Rewrite only the text of the config script. Find it with `/(<script type="application\/mmr\+json">)([^<]*)(<\/script>)/`, apply PIN, or the fallback insertion, to the captured group 2 alone, and leave the rest of the file byte for byte.
- **Size:** S
- **Depends on:** SITE-T18
- **Obsoleted by:** none
