# 5-ARCHITECTURE-IMPROVEMENTS — @mmr/site

Filed on 2026-10-20 by the review of @mmr/common, which found the site among its undeclared dependents; the site's own sources were not otherwise reviewed. Out of scope: everything but the dependency declaration.

### SITE-A2. Site samples import @mmr/common without declaring it — Low
- **Where:** src/samples/upgrade/upgrade-page.ts:5, src/samples/upgrade/upgrade-document.ts:6, src/samples/upgrade/upgrade-sheet.ts:12, src/samples/docs/rpg/character-sheet-document.ts:9, package.json:1-64
- **What:** The site's sources import @mmr/common/download and @mmr/common/markup (and @mmr/document), but package.json has only `devDependencies`, no `dependencies` field. The imports resolve only because the workspace root symlinks every workspace into node_modules/@mmr, so dependency tooling and the reviewers' dependents lists cannot see the edge.
- **Fix:** Add `"@mmr/common": "^0.1.0"` (and @mmr/document) under `dependencies` in package.json.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
