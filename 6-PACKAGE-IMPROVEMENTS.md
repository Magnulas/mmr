# 6-PACKAGE-IMPROVEMENTS — @mmr/site

Review of 2026-10-31. Since the last review (2026-10-24, 06d6bc2) the Eon sheets embed a symbol library built by pack/symbols.ts (503d8ea), the submodule update e9ac7f0 moved the favicon and the Helmgast images under samples/docs/rpg/assets/, the sheets' layout and fragments were fixed (ccca324), the sheets' formulas moved to Power Fx (ce3506b), and the submodule was updated several times. SITE-P12 was recorded by the review of @mmr/document on 2026-10-31 and stays open: stories/rpg.stories.ts:76 still writes the page by hand. Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`.

### SITE-P12. The rpg story writes its web-page save by hand instead of through serializeDocument — Low
- **Where:** stories/rpg.stories.ts:76
- **What:** recorded by the review of @mmr/document on 2026-10-31. The story's html saver writes `new Blob([`<!DOCTYPE html>\n${page.documentElement.outerHTML}`])` around the page it builds for saving. @mmr/document's public `serializeDocument(doc)` (mmr/src/features/persistence/serialize.ts:65-69) takes any Document and returns common's `pageFile` of it. That output also escapes raw-text and comment content that would close its element early, keeps a `pre`/`textarea` leading newline, and removes dom-shared-page's runtime nodes and the modulepreload links. The hand-written string does none of these.
- **Fix:** use `new Blob([serializeDocument(page)], { type: "text/html" })`, importing `serializeDocument` from `@mmr/document`. The state is already in the copy, and re-applying it to the clone changes nothing. The same story's `saver` also builds an empty `disconnect` that DOC-P23 drops.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
