# NEW-FEATURES-PLAN

Every `NEW-FEATURES.md` of the site, `@mmr/document` and the five packages, ranked and put in the order they should be resolved. The graph of dependencies is in [NEW-FEATURES-PLAN-DEPENDECIES.dot](NEW-FEATURES-PLAN-DEPENDECIES.dot) (`dot -Tsvg NEW-FEATURES-PLAN-DEPENDECIES.dot`).

**Scales, 1–5.** **Effort:** 1 is a small addition; 5 means many design decisions, challenges or limits to weigh. **Value:** 1 is a quality-of-life improvement; 5 is functionality the package did not have. **Risk:** 1 changes nothing that exists; 5 breaks an API or an established behaviour.

**Order.** Dependencies come first. Among features that do not depend on each other the order is: lower Risk, then lower Value, then lower Effort. This is a guideline only. A feature that has a flag in the last column needs the owner before it is built:

- **Value 4–5:** is it desirable in this package, or bloat?
- **Effort 4–5:** many design decisions rest with the owner.
- **Risk 3–5:** the owner decides if the trade-off is worth it.
- **new package?:** the source file itself asks.

**Sources** are paths from the repository root. The `NEW-FEATURES.md` files were deleted on 2026-10-06, so each is cited at the commit before its deletion, in the submodule (`mmr`) or the site: `git -C mmr show 45af403^:packages/web-components/NEW-FEATURES.md`, or `git show 31bf56d^:NEW-FEATURES.md` for the site's.

**Required changes.** Eight changes that features need and that are not features themselves were found. They are recorded as review items in the package's review file (the item is named in the table) and take their place in the order as `REQ-…` rows. Soft dependencies (in the dependency column) improve a feature but do not block it.

## Order of resolution

| # | ID | Feature | E | V | R | Depends on | Source | Flags |
|--:|----|---------|:-:|:-:|:-:|------------|--------|-------|
| 1 | **REQ-DF-P5** | *Required change:* `evaluate` with per-element overrides | – | – | – | – | done, `mmr` `dd57f3c` | – |
| 2 | **REQ-DOC-P9** | *Required change:* Room re-minting and state dropping as one shared step | – | – | – | – | done, `mmr` `e1a6656` | – |
| 3 | **REQ-SP-A10** | *Required change:* Retention (`gc: false`) between a disconnect and a decision | – | – | – | – | done, `mmr` `a733080` | – |
| 4 | **REQ-WC-P7** | *Required change:* Theme tokens through `light-dark()` | – | – | – | – | done, `mmr` `dd86473` | – |
| 5 | **REQ-WC-P8** | *Required change:* Hosts respond to `data-mmr-mode` | – | – | – | – | done, `mmr` `9f42859` | – |
| 6 | **REQ-WC-P9** | *Required change:* Keyboard move up/move down commands on the hosts | – | – | – | – | done, `mmr` `f970ccd` | – |
| 6a | **DOC-P12** | *Review item:* Ownership-aware undo while sharing, plan in `UNDO-OWNERSHIP-PLAN.md` | 3 | 3 | 2 | REQ-DOC-P10 (done) | `document` review, `mmr/6-PACKAGE-IMPROVEMENTS.md P12` | Owner: the plan's eight defaults |
| 7 | ED-N9 | Draft history | 1 | 1 | 1 | – | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | – |
| 8 | SITE-N1 | `validate` warns about fields with no accessible name | 1 | 1 | 1 | site PACKAGE-IMPROVEMENTS P1 | `NEW-FEATURES.md` at `31bf56d^` | – |
| 9 | SP-N8 | Invite links for served pages (`#room=`) | 1 | 1 | 1 | – | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | – |
| 10 | UH-N3 | `group(label, fn)` for async work | 1 | 1 | 1 | – | `mmr/packages/dom-undo-history/NEW-FEATURES.md` at `mmr` `7d3aa7f^` | – |
| 11 | UH-N4 | Dev diagnostics hook | 1 | 1 | 1 | – | `mmr/packages/dom-undo-history/NEW-FEATURES.md` at `mmr` `7d3aa7f^` | – |
| 12 | DF-N14 | String templates for text sinks | 1 | 2 | 1 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 13 | DOC-N7 | Feature toggles from the address (`?mmr-features=`) | 1 | 2 | 1 | – | `mmr/NEW-FEATURES.md` at `mmr` `9e68cda^` | – |
| 14 | SP-N7 | Shared application state (`session.state`) | 1 | 2 | 1 | – | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | – |
| 15 | UH-N8 | `perform(action)` | 1 | 2 | 1 | – | `mmr/packages/dom-undo-history/NEW-FEATURES.md` at `mmr` `7d3aa7f^` | – |
| 16 | DF-N2 | `let` with several bindings and function bindings | 2 | 2 | 1 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 17 | DF-N8 | Unit conversion (`CONVERT`) | 2 | 2 | 1 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 18 | DOC-N6 | Theme from the declared config | 2 | 2 | 1 | REQ-WC-P7 | `mmr/NEW-FEATURES.md` at `mmr` `9e68cda^` | – |
| 19 | SP-N9 | Follow a peer | 2 | 2 | 1 | – | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | – |
| 20 | UH-N5 | Opt-in open-shadow-root observation | 3 | 2 | 1 | – | `mmr/packages/dom-undo-history/NEW-FEATURES.md` at `mmr` `7d3aa7f^` | Owner: keep or drop? |
| 21 | WC-N12 | Document outline of a grid | 3 | 2 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | – |
| 22 | UH-N1 | Checkpoints | 2 | 3 | 1 | – | `mmr/packages/dom-undo-history/NEW-FEATURES.md` at `mmr` `7d3aa7f^` | – |
| 23 | DF-N11 | Inspection API (`inspect`, `graph`) | 3 | 3 | 1 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 24 | **REQ-DF-P6** | *Required change:* `evaluateTrace` for sub-expression values | – | – | – | DF-N11 (soft) | done, `mmr` `dd57f3c` | – |
| 25 | DOC-N4 | New sheet from this one | 3 | 3 | 1 | REQ-DOC-P9 | `mmr/NEW-FEATURES.md` at `mmr` `9e68cda^` | – |
| 26 | DOC-N5 | Earlier versions (last N stored copies) | 3 | 3 | 1 | – | `mmr/NEW-FEATURES.md` at `mmr` `9e68cda^` | – |
| 29 | ED-N2 | Pick a selector from the page | 3 | 3 | 1 | – | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | – |
| 30 | ED-N6 | What-if values | 3 | 3 | 1 | REQ-DF-P5 | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | – |
| 31 | SP-N5 | Named versions in the saved file | 3 | 3 | 1 | REQ-SP-A10 | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | – |
| 32 | SP-N10 | "Who changed this" (`authorOf`) | 3 | 3 | 1 | SP-N5 | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | – |
| 35 | WC-N13 | Presence hooks for shared editing | 3 | 3 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | – |
| 36 | WC-N15 | Tabular text and Markdown loaders | 3 | 3 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | – |
| 37 | WC-N5 | Properties inspector for SVG elements | 3 | 3 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | absorbed by [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md): SVG-N8, SVG-N9 |
| 38 | WC-N8 | `mmr-page`: page boxes for printing | 3 | 3 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | Owner: new package? |
| 39 | DOC-N2 | Print: hide UI layers, release formula suspension on `beforeprint` | 2 | 2 | 1 | WC-N8 (soft) | `mmr/NEW-FEATURES.md` at `mmr` `9e68cda^` | – |
| 40 | WC-N4 | Layer panel for the painter | 4 | 3 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | absorbed by [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md): SVG-N5, SVG-N6 |
| 41 | WC-N14 | Symbol library for reused artwork | 3 | 3 | 1 | WC-N4 (soft) | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | absorbed by [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md): SVG-N22 |
| 42 | SP-N11 | A relay for networks WebRTC cannot cross | 5 | 3 | 1 | – | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | effort; Owner: new package? |
| 43 | UH-N7 | Lossy persistence | 5 | 3 | 1 | – | `mmr/packages/dom-undo-history/NEW-FEATURES.md` at `mmr` `7d3aa7f^` | effort; Owner: new package, or drop? |
| 44 | SP-N1 | Local persistence of unsaved edits | 3 | 4 | 1 | – | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | value |
| 45 | SP-N12 | Merge two saved files offline | 3 | 4 | 1 | SP SEC3 (existing review item) | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | value |
| 46 | SP-N6 | Comments anchored to elements | 3 | 4 | 1 | – | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | value; Value: is it bloat? |
| 47 | ED-N4 | Dependency view and find references | 4 | 4 | 1 | DF-N11 (soft) | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | value; effort; Value: is it bloat? |
| 48 | ED-N8 | A list of every formula | 2 | 2 | 1 | ED-N4 | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | – |
| 49 | ED-N7 | Find and replace across formulas | 3 | 3 | 1 | ED-N4, UH-N3 (soft) | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | – |
| 50 | ED-N5 | Step evaluation | 5 | 4 | 1 | REQ-DF-P6 (soft), DF-N11 (soft) | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | value; effort; Value: is it bloat? |
| 51 | WC-N2 | Drawing tools for the painter | 5 | 4 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | rect, ellipse and line done; the rest absorbed by [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md): SVG-N1, SVG-N16, SVG-N17, SVG-N19 |
| 52 | WC-N3 | Path and point editing | 5 | 4 | 1 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | absorbed by [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md): SVG-N15, SVG-N18 |
| 53 | DF-N13 | New safe sinks (CSS custom properties, `<meter>` attributes) | 2 | 2 | 2 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 54 | WC-N16 | `mmr-embed` holding an element written inside it | 2 | 2 | 2 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | – |
| 55 | DF-N1 | More builtins (tiers P0–P2; lazy IFS/SWITCH; dice functions) | 3 | 3 | 2 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | Dice functions: ask the owner, new package? |
| 56 | DF-N5 | Number formatting (`TEXT`, optional sink format attribute) | 3 | 3 | 2 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 57 | DF-N6 | Volatile functions and a refresh policy | 3 | 3 | 2 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 58 | DF-N12 | Host-registered functions | 3 | 3 | 2 | DF-N6 | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | – |
| 60 | WC-N1 | Paste into every host through the drop pipeline | 3 | 3 | 2 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | – |
| 61 | WC-N6 | Template palette | 3 | 3 | 1 | WC-N1 | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | – |
| 62 | DF-N10 | References across roots (`monitor.linkRoot`) | 4 | 3 | 2 | – | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | effort |
| 63 | DF-N9 | Sub-queries relative to a bound element (`QUERY`, `QUERYONE`) | 4 | 4 | 2 | DF-N1 | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | value; effort; Value: is it bloat? |
| 64 | WC-N7 | `mmr-include`: shared fragments by URL | 4 | 4 | 2 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | value; effort; Owner: new package? |
| 65 | DF-N3 | Named formulas (definitions block) | 5 | 4 | 2 | DF-N2 (soft) | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | value; effort; Value: is it bloat next to DF-N2 + DF-N1? |
| 66 | ED-N10 | Copy as attributes | 1 | 1 | 1 | DF-N3 (soft) | `mmr/packages/data-formula-browser-editor/NEW-FEATURES.md` at `mmr` `80f1896^` | – |
| 67 | SP-N2 | Conflict review: mine, theirs or neither | 5 | 4 | 2 | REQ-SP-A10 | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | value; effort |
| 68 | UH-N6 | Branching history | 5 | 4 | 2 | UH-N1 (soft) | `mmr/packages/dom-undo-history/NEW-FEATURES.md` at `mmr` `7d3aa7f^` | value; effort; Owner: new package? |
| 69 | WC-N11 | Pointer-driven drag for touch and pen | 5 | 4 | 2 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | value; effort |
| 70 | WC-N9 | Multi-selection across block, table and grid | 5 | 4 | 2 | – | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | value; effort |
| 71 | WC-N10 | Trash zone | 2 | 2 | 1 | WC-N11 (soft), WC-N9 (soft) | `mmr/packages/web-components/NEW-FEATURES.md` at `mmr` `45af403^` | – |
| 72 | DF-N7 | Dates as values | 4 | 4 | 3 | DF-N6 (soft) | `mmr/packages/data-formula/NEW-FEATURES.md` at `mmr` `c28141e^` | value; effort; risk; Risk: owner decides |
| 73 | SP-N3 | Per-person undo across peers (`Y.UndoManager`) | 4 | 4 | 3 | – | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | value; effort; risk; Owner: replace the DOM history? |
| 74 | SP-N4 | Roles: enforced read-only peers | 5 | 4 | 3 | SP B7 (existing review item), SP A1 (existing review item) | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | value; effort; risk |
| 75 | DOC-N3 | Fill mode and layout mode | 3 | 3 | 4 | REQ-WC-P8 | `mmr/NEW-FEATURES.md` at `mmr` `9e68cda^` | risk; Risk: owner decides if the default mode is acceptable |
| 76 | DOC-N8 | Document-level accessibility: focus after Restore, keyboard move | 3 | 3 | 2 | REQ-WC-P9, DOC-N3 (soft) | `mmr/NEW-FEATURES.md` at `mmr` `9e68cda^` | – |
| 77 | SP-N13 | Share a whole document in a sandboxed iframe | 5 | 4 | 5 | SP SEC5 decision, DOC A9 (existing review item) | `mmr/packages/shared-page/NEW-FEATURES.md` at `mmr` `8288fb7^` | value; effort; risk; Owner decision; not a review item |
| 78 | ED-N13 | Editing formulas in a shared sheet holds the editor's changes back from peers | 3 | 3 | 2 | – | `mmr/packages/data-formula-browser-editor/8-NEW-FEATURES.md` | Owner's design (2026-10-09, from SP-S16); TODO: plan holding back only what the edited formulas reach |
| 79 | WC-N9 | The painter becomes its own package, `@mmr/svg-painter`; first step of [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md) | 4 | 3 | 3 | – | `mmr/packages/web-components/8-NEW-FEATURES.md` | risk; owner chose it (2026-10-17) |

## Notes per feature

Only features with something to add to the table row.

- **SITE-N1:** One warning-only check, about 15 lines.
- **UH-N5:** The review itself asks whether to keep it listed.
- **DF-N11:** Read-only; the editor is the consumer.
- **DOC-N5:** Storage growth per document.
- **ED-N6:** Needs engine support, otherwise not proposed.
- **SP-N5:** Grows the blob.
- **WC-N13:** The shared-page side that would use them is not a listed feature.
- **WC-N14:** Needs the `freshCopy` item (B6) of this package's review.
- **UH-N7:** Contradicts the package's live-node premise.
- **SP-N1:** Must degrade to nothing on `file://`.
- **ED-N5:** Has a fallback without engine support (evaluate selection).
- **DF-N13:** Widens the write policy; finite numbers only.
- **DF-N1:** New names can collide with existing aliases; the lazy forms need one registry design decision.
- **DF-N9:** A second host callback and a `#children` dependency key.
- **DF-N3:** Compilation, dependency tracking and the editor all see the definitions; the largest design in the package.
- **SP-N2:** Keeps the losing side until decided; memory cost.
- **UH-N6:** Keeps detached live nodes, so it needs a size budget.
- **DF-N7:** A date input would stop reading as text, which changes existing formulas.
- **SP-N3:** Might replace the DOM history while sharing is on.
- **SP-N4:** Signed updates; needs WebCrypto and a secure context.
- **DOC-N3:** Changes who owns the pointer by default and starts the formula editor only in layout mode.
- **SP-N13:** Changes how a sheet is opened and saved; touches shared-page, @mmr/document and the site.
- **WC-N9 (row 79):** the current review's WC-N9, not the row 70 feature of the same number in the file at `45af403^`; WC-N7 and WC-N8 of the current review likewise differ from rows 64 and 38. The painter's further features are ranked in [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md).

## Decisions that block more than one feature

- **Retention (`gc: false`)** (REQ-SP-A10) decides SP-N2, SP-N5 and SP-N10 together: all three pay for it in memory or file size.
- **Who owns undo while sharing** (SP-N3): if `Y.UndoManager` replaces the DOM history while sharing is on, the invalidation the sharing feature does today (REQ-DOC-P10, done 2026-10-07) is needed only for the unshared case.
- **The three packages the sources ask about** (data-formula's dice functions, WC-N7/WC-N8, UH-N6/UH-N7, SP-N11): none is built until the owner says whether it is a new package.
- **Schema versioning** (DOC-N1, done 2026-10-08): DF-N3, DF-N7 and WC-N7 change what markup means, so each ships with a migration in `mmr/src/migrations.ts`.

## Not placed

`TODO-old-legacy.txt` and the items the sources mark as dropped are not features and are left out. The shared-page side that would draw peers' selections through WC-N13 is not in any list and is not planned here.
