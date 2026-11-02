# 5-ARCHITECTURE-IMPROVEMENTS — @mmr/site

Review of 2026-11-02, recorded from the review of @mmr/text-symbols. Since the review of 2026-10-31 the submodule was updated several times (4f83293 to da3c121), among others moving the symbol library contract into @mmr/text-symbols, and the character sheets were updated (a7ddbed). Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`. SITE-A9 is from the review of @mmr/dom-shared-page of 2026-11-02, which found it in the site's use of that package's constants entry.

### SITE-A8. The sheets' shared stylesheet bundles text-symbols' rule, which the inline style on every drawing makes inert — Low
- **Where:** pack/mmr-paths.js:37
- **What:** defaultStyleSheets copies packages/text-symbols/css/default.css into the sheets' shared stylesheet. The sheets' Content-Security-Policy allows 'unsafe-inline' styles, and the inline style renderSymbol writes always wins over that rule, so the entry adds bytes and no effect.
- **Fix:** Remove the entry together with TS-A1, which removes the stylesheet from @mmr/text-symbols. If TS-A1 instead keeps the file as the fallback for a policy that refuses inline style, keep the entry.
- **Size:** S
- **Depends on:** TS-A1
- **Obsoleted by:** none

### SITE-A9. The CSP test reads PUBLIC_SIGNALING from the WebRTC transport entry, while the module it tests reads it from /constants — Low
- **Where:** src/samples/content-security-policy.test.ts:5, src/samples/content-security-policy.ts:11
- **What:** Since SP-N10 (mmr commit 6a7664ef), content-security-policy.ts:11 imports PUBLIC_SIGNALING from @mmr/dom-shared-page/constants, the entry that loads no transport. Its test, content-security-policy.test.ts:5, still imports it from @mmr/dom-shared-page/transport, so the test loads PeerProvider, simple-peer and the signalling code only to read a constant. That commit left the site's half of the change to the site. This test is now the only importer of the transport entry's PUBLIC_SIGNALING re-export outside dom-shared-page, which already pins that the two are the same at packages/dom-shared-page/test/peer-provider.test.ts:354.
- **Fix:** Import PUBLIC_SIGNALING from '@mmr/dom-shared-page/constants' at line 5, as the module under test does. The assertion at line 33 stays as it is.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
