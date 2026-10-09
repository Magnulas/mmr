# UNRESOLVED — every package, @mmr/document and the site

The review of 2026-10-08 (`mmr/skills/code-review/REVIEW.md`) wrote review files per module again, so this file is now an index of them. When a resolution run is done, the items it leaves open can be collected here again, as after the runs of 2026-10-03 to 2026-10-06.

Every open item from the previous version of this file was re-checked and carried forward, keeping its ID, into its module's review files. The one exception is SITE-O2 (WOFF2 font licences), which the owner removed in `3e7dce3`. `REVIEW-OVERVIEW.dot`, beside this file, combines the modules' `REVIEW-OVERVIEW.dot` graphs into one. It adds the edges between modules and three items the previous overview kept (see below). Paths are relative to this repository's root.

## Review files

Item counts per file, with the modules listed bottom-up, as they depend on each other (– means the module has no such file):

| Module | Folder | 1 Bugs | 2 Refactor | 3 Security | 4 Tests | 5 Architecture | 6 Package | 7 Optimization | 8 Features |
|---|---|---|---|---|---|---|---|---|---|
| @mmr/common (CM) | `mmr/packages/common` | 4 | 1 | – | 5 | 2 | 4 | – | – |
| dom-undo-history (UH) | `mmr/packages/dom-undo-history` | 3 | 4 | – | 5 | 2 | 1 | 2 | notes |
| data-formula (DF) | `mmr/packages/data-formula` | 4 | 2 | 1 | 6 | 2 | 1 | 4 | – |
| web-components (WC) | `mmr/packages/web-components` | 9 | 3 | – | 10 | 1 | 3 | 3 | – |
| shared-page (SP) | `mmr/packages/shared-page` | 2 | – | 9 | 8 | 2 | 2 | 1 | – |
| formula-editor (ED) | `mmr/packages/data-formula-browser-editor` | 6 | 2 | 1 | 5 | – | 1 | 2 | 2 |
| @mmr/document (DOC) | `mmr` | 13 | 3 | 2 | 10 | 3 | 2 | 1 | notes |
| Site (SITE) | `md` (graph: `REVIEW-OVERVIEW.site.dot`) | 3 | 3 | 3 | 4 | 1 | 6 | – | – |

The most severe items:

- **High:**
  - DF-B12: a cycle whose reads change between passes never ends.
  - SP-S13: a peer can turn a password field into a text field, and then receives what is typed into it.
  - SP-S14: when a peer removes a formula, its last output stays in the page unmasked and replicates.
- **Medium, the build:**
  - DOC-B20: `npm run build` in `mmr/` fails.
  - SITE-B22: `npm run validate`, and so the site build, fails.

## Waiting for the owner

- **DF-A4:** remove `adjustNumericSuffix` and the `./suffix` entry? Nothing in the repository uses them.
**Answer:** Remove it
- **WC-B19:** should a lock hold against keyboard moves? DOC-N8 (keyboard move) depends on the answer.
**Answer:** Yes
- **SITE-B22:** which `stroke-width` is right in Eon V's `027 skador.html`, `1` (the fragment) or `3` (the hand-edited sheet)?
**Answer:** 3
- **SITE-P3, SITE-P5:** carried forward, still waiting for the owner.
**Answer:** Drop SITE-P3, all the rules are correct. SITE-P5, remove the unused fonst, I removed the images assets myself, the images left should remain. Insert the logo.webp gor Mutant Chronicles into its' character sheet below the portrait frame, so it's slightly overlaps the bottom of the frame

- **UH-A1 (Decided):** re-check its premise. The @mmr/document review found that the two "has native undo" rules are now one (`hasNativeUndo`, `mmr/packages/dom-undo-history/src/undo-keys.ts:63`), so only the two key bindings remain.
- **DOC-A12:** the site review answered the question it leaves to the owner. No sheet imports `shared-page.bundle.js` or `formula-editor.bundle.js` by name, so giving the lazy entries hashed names breaks nothing that loads.

## Kept from the previous overview

The previous `REVIEW-OVERVIEW.dot` held these three items, but no review file had them. This review did not re-check them; they stay on record as decided:

- **WC-O7.** In-page drag serializes data URLs. Decided 2026-10-05.
- **DOC-A4.** One tsconfig base. Decided 2026-10-05. Related: DOC-B20 (the build lacks the @mmr/common reference).
- **DOC-P8.** Cheaper autosave on large sheets. Decided 2026-10-04. Related: DOC-O4 (each autosave serializes the page twice).
