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

---

## web-components (`mmr/packages/web-components`)

### WC-A4. A grid cell's tracks stretch once an item is placed · Decided
- **Where:** `src/components/dynamic-grid/cell.ts` (`grid-template-columns: repeat(auto-fit, minmax(var(--grid-column-width), auto))`).
- **What:** the placeholder and the drop come from one plan (`planDrop`). `auto-fit` tracks then stretch to fill the cell once an item is placed, so a dropped item lands a few pixels off the placeholder. In a 600px grid with one 300×200 item, a dropped 40×30 item lands 6px left and 7px up, as the 10px columns stretch to 27px.
- **Decision (2026-10-05):** keep the tracks as they are. Pinning them to their minimum would change how every cell lays out its items. Paste beyond the painter is NEW-FEATURES N1.

### WC-O5 (rest). Each cell resize measures every item at max-content · Decided
- **Where:** `src/components/dynamic-grid/cell.ts`, `src/components/dynamic-grid/placement.ts`.
- **Done:** the spans are written only when they changed.
- **Left:** two `max-content` writes per item on each `ResizeObserver` tick. Skipping `measureUnconstrained` while the cell's width is unchanged would miss an item whose content grows. Measuring through a `::slotted` rule would lose to the page's own width rules.

---

## shared-page (`mmr/packages/shared-page`)

### SP-B8. y-webrtc sends the full state unframed — Medium · Blocked by SP-A1
- **Where:** `src/transport/peer-provider.ts` (`LARGE_STATE_BYTES`, `warnIfLarge`).
- **What:** only mitigated: a warning once the state passes 200 KiB. Large sheets between Safari or older Firefox and Chrome may fail to sync over the default transport.

### SP-T1 (rest). An untested path · Conditional
- The session-level `error` event. It needs a transport or binding failure that the jsdom doubles can't raise.

### SP-T8. Browser-only verification still open · Manual
- **Covered:** `npm run test:browser` runs `test/browser/` in Chromium, Firefox and WebKit, then the manual handshake between engines (`test/cross-engine/`). Two engines on one machine need mDNS obfuscation off; between machines the STUN candidates do that work.
- **Open:**
  - The y-webrtc state-size limit between Safari or older Firefox and Chrome (SP-B8). It needs a signalling server and a state past 200 KiB.

### SP-O6. A `root` conflict reports both trees as full markup · Decided
- **Where:** `src/binding/collapser.ts` (`describeTree(winner)` and `describeTree(loser)`).
- **What:** a whole sheet is serialized twice for an event most hosts log or ignore.
- **Decision:** left. The losing tree is deleted in the same transaction that reports it, so lazy getters would read a deleted `Y.Map`. Reporting ids instead changes the event, for a conflict that arises only when two windows seed on a first connection.

---

## formula-editor (`mmr/packages/data-formula-browser-editor`)

### ED-A3 (rest). Completions with their signatures · Blocked (new feature)
- **Done:** the warnings, the builtin names from the engine (`welcome`, `useBuiltins`), and the mirror's first compound (data-formula's `SelectorScope.anchor`).
- **Left:** showing the engine's `completions` with their signatures and docs, which is this package's NEW-FEATURES F-1/F-3.

---

## @mmr/document (`mmr/`)

### DOC-P10. Sharing tells the undo history about nodes a peer patch replaced · Blocked by UH-SEC2
- **Where:** `mmr/src/features/sharing/sharing.ts` (peer batches applied through `ignore()`), `mmr/src/boot.ts` (`feature("undo")`).
- **What:** a peer patch can replace nodes an undo entry still points at. Replay then lands approximately (`diverged`), and nothing in this repo reacts.
- **Fix:** once dom-undo-history has `invalidate(predicate)`, the sharing feature calls it with the nodes the patch replaced. If shared-page N3 (`Y.UndoManager`) is built, decide here which history the keymap's undo drives while sharing is on. Required by dom-undo-history N2 and shared-page N3 (`NEW-FEATURES-PLAN.md`, REQ-DOC-P10).

---

## Site (this repository)

### SITE-A1. Saved sheets pinned to a release: the tag and migrations · Decided / Owner
- **Step 1, tag a release:** pinned sheets load from the tagged commit through jsDelivr. Owner decision 2026-10-04: no tag until the site is officially published.
- **Step 4, run migrations at boot when a sheet's schema is older:** this is @mmr/document's NEW-FEATURES DOC-N1 (schema version and migrations), a new feature.

### SITE-P3, SITE-P5. Left by the owner from the previous review · Owner
- **P3:** a rules pass over the sheets' formulas, which needs the rulebooks.
- **P5:** about 13 MB of assets no sheet references. Delete them or document them. They account for 44 of `npm run validate`'s 47 warnings. The other three are Eon V's `img` rule for dropped pictures (reported twice) and print.css's `body ~ *` for the runtime's notices, all of which match only at runtime.
