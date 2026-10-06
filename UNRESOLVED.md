# UNRESOLVED — every package, @mmr/document and the site

Every review item still open after the review resolution runs of 2026-10-03 to 2026-10-06, in one place. This file replaces the per-package `UNRESOLVED.md` files, the review files `1.`–`7.` that were left, and the per-package `REVIEW-OVERVIEW.dot` files. Everything resolved is in the git history of this repository and of `mmr/`.

`REVIEW-OVERVIEW.dot`, beside this file, shows the order the open items depend on each other in. The packages are listed bottom-up, as they depend on each other: @mmr/common (nothing open), dom-undo-history, data-formula, web-components, shared-page, formula-editor, @mmr/document, the site. Paths are relative to this repository's root.

Each item says why it is still open:

- **Owner:** waits for a decision or a check by the owner.
- **Decided:** left by an owner decision. Kept so the reason stays on record.
- **Conditional:** worth doing only once the item's own condition arrives.
- **Blocked:** waits for another item.
- **Manual:** cannot be tested automatically, so it is checked by hand.

---

## dom-undo-history (`mmr/packages/dom-undo-history`)

### UH-R3. Value kinds share their shape — Low · Conditional
- **Where:** `src/operations.ts`: the `attribute` and `text` kinds.
- **What:** they have the same `isNoop`, the same `canApply` pattern ("current equals new on undo, old on redo") and nearly the same `merge`.
- **Fix:** a `valueKind({ read, write, key })` factory producing `apply`/`canApply`/`foldKey`/`merge`/`isNoop`. The attribute kind keeps its extra `prefix` merge.
- **Condition:** a third value kind, such as form state as an operation. It has not arrived.

### UH-SEC2 (rest). Drop the entries that touch given nodes · Blocked (new feature)
- **What:** expose `invalidate(predicate)`, so a host can drop entries whose nodes another writer replaced. The README half is done.
- **Status:** a new feature, NEW-FEATURES N2 of this package (see `NEW-FEATURES-PLAN.md`). DOC-P10 waits for it.

### UH-A1. Two undo-key bindings with two "has native undo" rules — Medium · Decided
- **Where:** `src/undo-keys.ts` (`bindUndoKeys`, `hasNativeUndo`, `textInputTypes`) against @mmr/document's `mmr/src/features/undo/undo.ts` (`Keymap` bindings, `takesCaret`).
- **What:** the two predicates differ. The same field can defer to the browser in one binding and not in the other, so a deferral fix has to be made twice.
- **Decision (2026-10-03):** the package keeps `bindUndoKeys` for hosts without a keymap. @mmr/document keeps its `Keymap` bindings, since every shortcut there goes through the `Keymap`, which also lists them in the help.

### UH-A2. Host the `dom-change` → `beginChange` / `endChange` bridge — Low · Conditional
- **Where:** @mmr/document's `mmr/src/features/undo/undo.ts`, and the package's `src/dom-history.ts` (`beginChange`/`endChange`).
- **What:** every host writes the same bridge: start → `beginChange`, end → `endChange`, abort on disconnect. Its pairing rule ("always from a `finally`") is easy to get wrong.
- **Fix:** `announceFrom(history, target, { start, end, label })`, which comes off on disconnect.
- **Condition:** a second host. Only @mmr/document uses the package. NEW-FEATURES N3 covers a simpler async-function form.

### UH-O3. The ancestor walk for masking runs per record — Low · Conditional
- **Where:** `src/dom-history.ts` (`toOperation`), `src/operations.ts` (`isIgnored`).
- **What:** each record walks from its target to `root` looking for `data-undo-ignore`. A drag that rewrites `style` on many cells yields many records whose targets share ancestors.
- **Fix:** a per-batch `Map<Element, boolean>` for the `isIgnored` result inside `recordInto`.
- **Condition:** profiling shows `absorb` in a drag trace.

---

## data-formula (`mmr/packages/data-formula`)

### DF-O3. A structural change re-resolves every formula's selectors · Conditional
- **Where:** `src/dom-hook.ts`: `for (const target of this.targets()) if (this.sourcesChanged(target)) …`.
- **What:** adding or removing any element (a table row, a moved card) runs every formula's `querySelector(All)` once, whether its scope can see the change or not. The cost grows as formulas × selector cost, per structural batch.
- **Fix:** collect the parents of the added and removed nodes in `DomChangeSource.collect` (`src/dom-changes.ts`). For `self` and `closest` scopes, skip a target when neither its scope root contains one of those parents nor the host itself moved. Document-scope formulas still re-resolve.
- **Condition:** a page that shows the cost.

### DF-O4. Build the expression parser once · Decided
- **Where:** `wasm/src/expr.rs`: `parser()` is built on every `parse` call.
- **Measured:** in a release build, building the parser and parsing `1` takes 32 µs, and a full parse of a 90-character formula 250 µs. On 2026-10-05 (jsdom, release wasm), `checkFormulaPair` took 2.1 ms and `new CompiledExpression` 2.0 ms for a typical 80-character pair. An 8,000-character chain parses in about 170 ms. Construction and parsing were not timed separately.
- **Decision:** left. A cached, boxed parser adds dynamic dispatch to every step, and construction is a small part of the cost.

---

## web-components (`mmr/packages/web-components`)

### WC-T5. The drag image and the drop-effect cursor are checked by eye only · Manual
- **Where:** `src/data-transfer/source/transfer-content.ts` (the slot's drag image), `src/components/svg-painter/svg-painter.ts` (the painter's), `src/components/data-transfer/drag-and-drop/drag-action-class.ts`.
- **What:** the browser draws these, and a test cannot read them. The browser suite (`npm run test:browser`, in Chromium, Firefox and WebKit) covers the rest of the geometry and a real drag by an item's panel handle.
- **Check before a release:** in a browser, drag a cell, a painter element, and an item with Ctrl held.

### WC-A4. A grid cell's tracks stretch once an item is placed · Decided
- **Where:** `src/components/dynamic-grid/cell.ts` (`grid-template-columns: repeat(auto-fit, minmax(var(--grid-column-width), auto))`).
- **What:** the placeholder and the drop come from one plan (`planDrop`). `auto-fit` tracks then stretch to fill the cell once an item is placed, so a dropped item lands a few pixels off the placeholder. In a 600px grid with one 300×200 item, a dropped 40×30 item lands 6px left and 7px up, as the 10px columns stretch to 27px.
- **Decision (2026-10-05):** keep the tracks as they are. Pinning them to their minimum would change how every cell lays out its items. Paste beyond the painter is NEW-FEATURES N1.

### WC-O5 (rest). Each cell resize measures every item at max-content · Decided
- **Where:** `src/components/dynamic-grid/cell.ts`, `src/components/dynamic-grid/placement.ts`.
- **Done:** the spans are written only when they changed.
- **Left:** two `max-content` writes per item on each `ResizeObserver` tick. Skipping `measureUnconstrained` while the cell's width is unchanged would miss an item whose content grows. Measuring through a `::slotted` rule would lose to the page's own width rules.

### WC-O7. A drag within the page serializes everything it carries, data URLs included · Decided
- **Where:** `src/data-transfer/source/transfer-content.ts`.
- **What:** every `dragstart` writes the dragged content's `outerHTML` into the DataTransfer. A drop within the page never reads it.
- **Decision (2026-10-05):** keep serializing everything. Dropped images are already downscaled by default (`transferPolicy.image`), so the data URLs stay small.

### WC-C1. An unresolved question left in a comment · Owner
- **Where:** `src/utility/grid.ts:89`: should rounding errors use 1 instead of 0?

---

## shared-page (`mmr/packages/shared-page`)

### SP-A1. Own WebRTC transport · Decided (multi-week)
- **Where:** `src/transport/peer-provider.ts` wraps y-webrtc. y-webrtc runs its own sync, applies updates itself, sends the full state as one unframed message, and reports peers through its internals (`room.webrtcConns`, `bcConns`).
- **What:** the default transport is the only one with no framing (SP-B8), no `updatePolicy`, no quarantine and no read-only enforcement. Every other transport goes through `DocLink`.
- **Proposal:** a signalling transport that uses y-webrtc's signalling protocol only to exchange SDP. It would run one `DocLink` per connection over the framed channel `ManualConnection` uses, keep the room-password encryption of signalling messages, and ship behind `transport: "native"`. Drop y-webrtc once the browser matrix (SP-T8) passes.
- **Decision:** left. The package would then own the mesh logic: peer discovery, glare handling and reconnection.

### SP-B8. y-webrtc sends the full state unframed — Medium · Blocked by SP-A1
- **Where:** `src/transport/peer-provider.ts` (`LARGE_STATE_BYTES`, `warnIfLarge`).
- **What:** only mitigated: a warning once the state passes 200 KiB. Large sheets between Safari or older Firefox and Chrome may fail to sync over the default transport.

### SP-T1 (rest). An untested path · Conditional
- The session-level `error` event. It needs a transport or binding failure that the jsdom doubles can't raise.

### SP-T8. Browser-only verification still open · Manual
- **Covered:** `npm run test:browser` runs `test/browser/` in Chromium, Firefox and WebKit, then the manual handshake between engines (`test/cross-engine/`). Two engines on one machine need mDNS obfuscation off; between machines the STUN candidates do that work.
- **Open:**
  - The permission prompt for a handle from a save picker, and the user-activation case. A refused picker falls back to a download (`src/file/save.ts`). A test cannot answer a picker.
  - The y-webrtc state-size limit between Safari or older Firefox and Chrome (SP-B8). It needs a signalling server and a state past 200 KiB.

### SP-O6. A `root` conflict reports both trees as full markup · Decided
- **Where:** `src/binding/collapser.ts` (`describeTree(winner)` and `describeTree(loser)`).
- **What:** a whole sheet is serialized twice for an event most hosts log or ignore.
- **Decision:** left. The losing tree is deleted in the same transaction that reports it, so lazy getters would read a deleted `Y.Map`. Reporting ids instead changes the event, for a conflict that arises only when two windows seed on a first connection.

---

## formula-editor (`mmr/packages/data-formula-browser-editor`)

### ED-SEC1 (rest). Check-on-demand mode · Decided (won't do)
- **What:** time each analysis with `performance.now()`. When one takes more than about 100 ms, stop live analysis for that card and check only on Apply or an explicit "check" click.
- **Done:** the size and nesting limit, the once-per-draft parse, and catching every engine call.
- **Decision (2026-10-04):** the check-on-demand mode will not be implemented. Kept so the item is not raised again.

### ED-A3 (rest). Completions with their signatures · Blocked (new feature)
- **Done:** the warnings, the builtin names from the engine (`welcome`, `useBuiltins`), and the mirror's first compound (data-formula's `SelectorScope.anchor`).
- **Left:** showing the engine's `completions` with their signatures and docs, which is this package's NEW-FEATURES F-1/F-3.

---

## @mmr/document (`mmr/`)

### DOC-P10. Sharing tells the undo history about nodes a peer patch replaced · Blocked by UH-SEC2
- **Where:** `mmr/src/features/sharing/sharing.ts` (peer batches applied through `ignore()`), `mmr/src/boot.ts` (`feature("undo")`).
- **What:** a peer patch can replace nodes an undo entry still points at. Replay then lands approximately (`diverged`), and nothing in this repo reacts.
- **Fix:** once dom-undo-history has `invalidate(predicate)`, the sharing feature calls it with the nodes the patch replaced. If shared-page N3 (`Y.UndoManager`) is built, decide here which history the keymap's undo drives while sharing is on. Required by dom-undo-history N2 and shared-page N3 (`NEW-FEATURES-PLAN.md`, REQ-DOC-P10).

### DOC-A5. The per-feature lib entries: are they still loaded? · Owner
- **Where:** `mmr/build/lib-entries.js`. It builds `persistence`, `monitor-data-formulas`, `undo-history` and `text-entry-caret` as `<name>.bundle.js` under stable names. The sheets the site writes load only `mmr.bundle.js` and `mmr.documents.js`. The loader fetches `formula-editor.bundle.js` and `shared-page.bundle.js` lazily. `persistence.bundle.js` (224 bytes) is `session.ts` alone.
- **Proposal:** if no sheet in use imports the four, drop them. Otherwise, document in `lib-entries.js` which old sheets they serve. The site's history check is SITE-A1.
- **Decision (2026-10-05):** keep the four entries for now, and investigate further before dropping any.

### DOC-A4. One tsconfig base for every package · Decided
- **Done:** `mmr/test/tsconfig.json` type-checks `vitest.config.ts` and the lib build (`build/`).
- **Left:** the packages' tsconfigs do not extend `mmr/tsconfig.base.json`. Extending it takes an upward path or a base package of its own, and a package split out with `git subtree split` would no longer build alone. Their options also differ on purpose (shared-page's `nodenext` and stricter checks).
- **Decision (2026-10-05):** leave the tsconfigs as they are, and never add a GitHub Actions workflow (`mmr/CLAUDE.md`).

### DOC-P8. Cheaper autosave on large sheets · Decided
- **What:** each autosave serializes the whole document and fingerprints it on the main thread, 3 s after a pause in typing.
- **Measured (2026-10-04, Chromium and Firefox, a 3.1 MB sheet with a 3 MB photo):** serializing takes 14–19 ms and the fingerprint 6–13 ms. The whole save with its IndexedDB write takes 40–72 ms, about 25 ms of it on the main thread.
- **Decision:** left, unless a sheet with more photos shows a pause.

### DOC-A9 (note). The single `share` form keeps the `<body>` default
- The list form needs each entry to name its `root`. The single form `share: { … }` still shares `root`, or else `<body>`, because every sheet saved so far declares no share root. Dropping the default would stop sharing in those files. The site's upgrade page re-mints rooms but changes nothing else in a file, so the default stays.
- **Checked (2026-10-06):** the `<body>` default applies only to a `bootDocument` caller that gives no `root`. The loader (`mmr/src/mmr.document.ts`) passes `root: "#character-sheet"`, so a loader sheet without a share list shares the grid, and `resolveRoot` throws if the grid is missing. Every sheet that loads the loader has the grid and writes `share: [{ root: "#character-sheet" }]` itself (`src/samples/docs/rpg/character-sheet-document.ts`). The pages under `html/` have no grid, but they do not load the loader. Through the loader, no file in this repo relies on the `<body>` default.

---

## Site (this repository)

### SITE-SEC2. No Content-Security-Policy on the sheets — Low · Owner
- **Where:** `src/samples/docs/rpg/character-sheet-document.ts` writes no CSP.
- **What:** the sanitizer is the only barrier against markup a peer sends. A CSP would be a second line behind it. One is possible: `script-src <siteBase> <pin> 'wasm-unsafe-eval'; object-src 'none'; base-uri 'none'`. The inline `<script>`s are JSON data blocks, and since 2026-10-06 the sheets carry no inline handler, so `script-src-attr` can stay at its default.
- **Trade-offs:** a `<meta>` policy is saved into every file. The pin rewrites only `href` and `src`, so a CSP naming `siteBase` would also have to be rewritten on save. Signalling needs `connect-src`, and dropped pictures need `img-src data: blob:`.
- **Decision (2026-10-05):** the owner reviews whether the extra protection is worth the save-time rewrite.

### SITE-A1. Saved sheets pinned to a release: the per-feature bundles, the tag and migrations · Decided / Owner
- **The bundles (answers DOC-A5):** `lib/` holds `persistence`, `monitor-data-formulas`, `undo-history` and `text-entry-caret` `.bundle.js`. `git log -S` over `samples/` and `src/` finds no sheet that ever imported the first three. Sheets from `eaf4f07` (2026-09-01) to `fbd5361` (2026-09-26) imported `monitor-data-formulas.bundle.js` and `save-page.bundle.js` inline, and loaded `mmr.bundle.js` as a classic script. Those files already fail on the live site. The site needs `mmr`, `mmr.document`, `formula-editor`, `formula-editor-window`, `shared-page` and its own `upgrade`. When the four go, say in `index.html` or the README that sheets saved before 2026-09-26 cannot be opened against the live site. Owner decision 2026-10-05: no file from the September builds is in use, but the bundles are kept until DOC-A5 is settled.
- **Step 1, tag a release:** pinned sheets load from the tagged commit through jsDelivr. Owner decision 2026-10-04: no tag until the site is officially published.
- **Step 4, run migrations at boot when a sheet's schema is older:** this is @mmr/document's NEW-FEATURES N1 (schema version and migrations), a new feature.

### SITE-P4. The README's row for the hook bundles · Blocked by SITE-A1
- **Where:** `README.md` describes "The hook bundles a sheet imports", but no sheet imports one.
- **Fix:** once the four entries are dropped, change it to "The bundles the loader fetches on demand".

### SITE-O1. Re-encoded images: the owner's visual check · Owner
- **Done (2026-10-06):** lossy re-encode with Pillow, `method=6`. PSNR is measured composited on white:
  - MC `background-tile.webp`: quality 80. 985 → 96 KiB, 38.9 dB.
  - Eon V `frame.webp`: lossy with alpha, quality 85. 573 → 407 KiB, 43.6 dB.
  - MC `body.png` → `body.webp`, 800×1100, quality 85. 382 → 197 KiB, 53.0 dB. `003 Wounds.html` links the WebP.
- **For the owner to check:** each image against `git show <commit>^:<path>` at 2× zoom, and that the background tile's mirrored edges still meet where it repeats. Also decide when `body.png` can go. It stays because unpinned saved copies still load it from the live site, which `validate` warns about.

### SITE-O2. Fonts as WOFF2: the owner's check · Owner
- **Done (2026-10-06):** format-only conversion with fontTools; tables, glyph order and character map read back the same. Uncial Antiqua 61 → 25 KiB, Sorts Mill Goudy 127 → 49 KiB, Pirata One 53 → 12 KiB. `fonts.css` lists each `.woff2` first and keeps the original as a fallback.
- **For the owner to check:** the faces on the sheets, and whether each licence (Uncial Antiqua's and Pirata One's `OFL.txt`, Goudy's `Open Font License.markdown`) allows a format-only conversion under the Reserved Font Name.

### SITE-P3, SITE-P5. Left by the owner from the previous review · Owner
- **P3:** a rules pass over the sheets' formulas, which needs the rulebooks.
- **P5:** about 13 MB of assets no sheet references. Delete them or document them. They account for 45 of `npm run validate`'s 48 warnings. The other three are Eon V's `img` rule for dropped pictures (reported twice) and print.css's `body ~ *` for the runtime's notices, all of which match only at runtime.
