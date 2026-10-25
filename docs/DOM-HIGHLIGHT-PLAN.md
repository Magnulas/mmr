# Plan: shared DOM highlighting

There is a benefit to introducing `@mmr/dom-highlight`, provided its initial scope is passive document overlays: boxes, labels, and caret bars. Formula matching, formula pick mode, and dom-spy's caret drawing can share rendering, placement, layout tracking, and cleanup. Replacing every SVG and grid overlay with one controller would add substantial geometry and interaction options for relatively little code removal.

This is an implementation plan; it does not introduce the package or change runtime behavior.

**What the current code actually shares**

| Consumer | Current implementation | Useful shared work | Work that stays with the consumer |
| --- | --- | --- | --- |
| Formula input matches and write destination | [`MatchHighlights`](../mmr/packages/formula-editor/src/host/highlight.ts), using [`overlay.ts`](../mmr/packages/formula-editor/src/host/overlay.ts) | Isolated overlay host, boxes and labels, clipping, origin correction, scroll/resize observation, frame batching, teardown | Alias grouping, selector results, dashed write destination, 200-match limit and on-screen prioritization |
| Formula element picking | [`ElementPicker`](../mmr/packages/formula-editor/src/host/pick.ts), using the same layer helper | The same box/label rendering and positioning; currently it rebuilds these nodes when drawing | Pointer interception, candidate selection, element descriptions, Escape and click suppression |
| SVG selection and hover | [`view.ts`](../mmr/packages/svg-canvas/src/view.ts), [`EditBox`](../mmr/packages/svg-canvas/src/edit-box.ts), [`HoverOutline`](../mmr/packages/svg-canvas/src/picking.ts), [`Viewport`](../mmr/packages/svg-canvas/src/viewport.ts) | Potentially passive hover rendering and frame cleanup | Rotated selection frames, handles, focus, resize/move/rotate gestures, SVG matrices, zoom/pan, shadow-root parts and clipping |
| Grid drop zones | [`DropZone`](../mmr/packages/web-components-common/src/data-transfer/drag-and-drop/drop-zone.ts), [`DynamicGrid`](../mmr/packages/web-components-layout/src/components/dynamic-grid/grid.ts), [`DynamicGridCell`](../mmr/packages/web-components-layout/src/components/dynamic-grid/cell.ts), [`flow-gap.ts`](../mmr/packages/web-components-layout/src/flow-gap.ts) | Potentially rectangle placement on an existing placeholder | Accepted transfers, nested-zone ownership, delayed visibility, source size, gap/fine-grid planning, cached drag measurements, local coordinates and custom states |
| Remote focus, dragging, selection and carets | [`PresenceHighlights`](../mmr/packages/dom-spy/src/highlight.ts), [`attachPresenceUi`](../mmr/packages/dom-spy/src/attach.ts) | Caret/name-tag overlay ownership, placement, stable nodes, layout observation, frame batching, teardown | Peer resolution, colors/idle/drag state, 16-peer limit, scoped CSS outlines, `CSS.highlights`, range resolution and roster |

Dom-spy's focused-element outlines are stylesheet rules, not added rectangle nodes. Its selection tint uses the CSS Custom Highlight API; only carets and name tags use DOM overlays. Keeping those existing mechanisms avoids adding geometry tracking to outlines that already follow their elements through CSS.

SVG and grid overlays are inside component shadow trees. SVG overlays move with the drawing and can contain interactive controls. Grid placeholders describe a proposed insertion, which may have no corresponding target element. Neither is equivalent to placing a fixed rectangle over `getBoundingClientRect()`.

Several small pieces are already shared: [`placeBox`](../mmr/packages/web-components-common/src/utility/elements.ts), [`FrameQueue`](../mmr/packages/web-components-common/src/utility/frame.ts), and [`coalesced`/`nextFrame`](../mmr/packages/common/src/events.ts). A new package should reuse the applicable scheduling utilities and add cancellation ownership, rather than introduce another general event-helper library. Moving the four assignments in `placeBox` alone would not justify a package.

**Recommendation and boundary**

Create a small package depending only on `@mmr/common`. It must not import FAST, data transfer, formula evaluation, SVG editing, dom-spy, or dom-shared-page. This keeps formula-editor and dom-spy from acquiring the web-component stack merely to draw a highlight.

The package owns passive overlay rendering and lifecycle. Consumers provide the meaning of a highlight and retain their current styles. Initially migrate formula matches, formula picking, and dom-spy carets. Keep CSS-based presence outlines/tints and interactive SVG selection in their current packages. Treat SVG hover and grid placeholder migration as a later decision requiring demonstrable code removal.

The principal gain is one implementation of geometry refresh and overlay lifetime, plus removal of the repeated box/label rendering in formula matching, formula picking, and caret drawing. Overall line savings will be moderate: alias selection, peer state, SVG geometry and drop planning remain necessary. Bundle-size improvements are unmeasured; compare built output after migration rather than promise a reduction.

**Proposed common interface**

Use one keyed set of passive highlights per consumer. The following is a design sketch, to refine against the first two consumers before committing to public exports:

```ts
type HighlightSpec = {
    readonly key: string
    readonly target: Element | (() => DOMRectReadOnly | null)
    readonly className: string
    readonly label?: string
    readonly variables?: Readonly<Record<`--${string}`, string>>
    readonly clipToAncestors?: boolean
}

interface Highlights {
    set(items: readonly HighlightSpec[]): void
    invalidate(): void
    clear(): void
    detach(): void
    reattach(): void
    destroy(): void
}
```

Create this handle with an explicit owner `Document`, consumer stylesheet, host attributes, and a top-layer choice. Provide the formula editor's optional before-serialize event through the layer options. Keep the host available to adapters for existing IDs, markers and color configuration. Do not add a local-container or arbitrary renderer API until a migrated consumer requires it.

The contract is:

- `set` reconciles keys within this handle, preserves unchanged nodes, and places them immediately. A changed target or appearance updates the existing entry; entries absent from the new set are removed. Identical keys in different handles are independent.
- An element target is measured by the package. A callback target returns a rectangle in viewport CSS pixels, or `null` to hide it. Dom-spy supplies a callback that resolves and measures its range, returning a two-pixel caret with the existing height fallback. Range and peer knowledge stay outside the package.
- `className` selects consumer styling. The package supplies a documented box/label structure and geometry styles; consumer CSS supplies fill, outline, label position and typography. Custom properties carry per-peer color and opacity without generating peer-specific classes. Labels use `textContent`.
- Element clipping is explicit. Formula matches opt into their current ancestor-clipping behavior; formula picking and carets retain their current visibility behavior initially. Callback geometry owns any extra clipping it needs. Do not silently change all consumers to formula-style clipping.
- `invalidate` coalesces requests into one frame. Measure the layer origin, targets, and shared clipping ancestors before writing positions; measure a target only once when multiple entries refer to it. Consumer callbacks also perform reads only.
- Track captured scroll events, window resizing, and observed target/root sizes. Consumers explicitly invalidate after position-only changes, transforms or reparenting that those signals do not cover. Do not claim that `ResizeObserver` detects every layout shift or add continuous polling to do so.
- `clear` removes entries and releases their observers while leaving a reusable handle. `destroy` is idempotent and releases nodes, listeners, observers and pending work. A queued frame or reattachment timer cannot recreate a destroyed layer.
- `detach` and `reattach` temporarily suspend this handle for serialization without losing entries. Reattachment refreshes geometry. Formula-editor's existing public serialization helpers continue to operate on its own handles.

All geometry inside this initial interface is in viewport coordinates. The layer corrects for its actual origin, including the non-popover fallback. Do not pass SVG user coordinates or grid-local offsets into it. A future local renderer would consume geometry already mapped by its caller and retain existing nodes, parts and containing blocks; it would not try to infer SVG transforms.

**Layer behavior that must survive extraction**

Start from formula-editor's existing layer implementation. Preserve shadow-root style isolation, click-through behavior, manual-popover support and fallback, origin correction, host attributes, and serialization detachment. Passive hosts are hidden from accessibility APIs and never focusable. Formula picking still intercepts events through its existing controller.

Keep document-wide state keyed by `Document`, with reference-counted subscriptions where layers share scroll, resize, top-layer or serialization listeners. The current module-global layer set and single `guards` controller assume one document and the first serialization-event option. They should not become a global coupling between independent consumers. Use the supplied document's window, constructors and animation-frame functions; creating an overlay in one window must not attach listeners or nodes to another.

Top-layer ordering remains a consumer policy. Formula layers continue to use a manual popover and regain their place above subsequently opened page popovers. Dom-spy carets should initially retain their existing stacking priority without automatically becoming top-layer popovers. Converting caret placement from document coordinates to viewport coordinates is acceptable only with browser evidence that its visible position remains equivalent, including page scrolling and transformed containing blocks.

Preserve runtime identity and exclusion contracts:

- Keep formula-editor's `data-formula-editor-ui` kinds and `inEditorUi` behavior, and pass through the host's configured attributes and before-serialize event. Retain `detachForSerialization` and `reattach` exports through a compatibility facade.
- Keep dom-spy's caret host IDs and `SPY_RUNTIME_NODE_SELECTOR` contract. [`dom-shared-page/constants.ts`](../mmr/packages/dom-shared-page/src/constants.ts) incorporates that selector and [`serializeDocument`](../mmr/packages/dom-shared-page/src/file/save.ts) removes matching runtime nodes from saved clones. A new generic host name alone would break that exclusion.
- Shared document overlay hosts carry the existing undo-ignore and sync-ignore attributes from [`@mmr/common/attributes`](../mmr/packages/common/src/attributes.ts), plus consumer markers. These are runtime filtering signals, not a universal serializer: arbitrary save implementations still need explicit filtering or detachment.
- No class, attribute or inline style is written onto a highlighted target. Formula selector matching and synchronized content must remain unaffected. Overlay insertion/removal must not create undo steps or replicated content, including when the synchronized root is `body`.

**Implementation sequence and verification**

1. **Record the existing contracts.** Run the focused formula overlay/picker, dom-spy presence, SVG overlay/geometry, and grid drop/measurement suites before extraction. Add regression cases for simultaneous formula/presence layers, two documents, destruction with queued work, and existing serialization exports. Preserve formula alias merging and limits, peer limits, unchanged-node reuse and safe label text. This establishes which behavior belongs to the adapters before moving code.

2. **Add `mmr/packages/dom-highlight`.** Follow sibling packages' `source`/`types`/`default` exports, `#*` imports, TypeScript build and Vitest setup. Register it in the site's explicit workspace list and update the lockfile; `mmr/package.json` already discovers `packages/*`. Add the package to `mmr/tsconfig.build.json` and ensure affected consumer project references/build ordering resolve its declarations. Add dependencies only to migrated consumers. The ordinary utility import needs no standalone script entry in `build/lib-entries.js`.

   Implement the layer and keyed rectangle renderer with unit tests for reconciliation, batching, per-target reads, observer replacement, document isolation, and complete cleanup. Run browser tests for scroll/resize placement, clipping, stylesheet isolation, popover/fallback origin behavior and detach/reattach. Document the coordinate and lifecycle contract in the new package README.

3. **Migrate formula-editor first.** Keep `MatchHighlights` as a thin adapter: group aliases, select the capped matches, and submit box/label and write-destination entries. Keep picker event logic and element descriptions, replacing its box rebuilding with the same renderer. Move generic overlay mechanics out of `host/overlay.ts`; retain the formula-specific markers, options and serialization facade there. Preserve the current label offsets and appearances through its stylesheet. Remove superseded private clipping, placement, listener and observer code after the migrated tests pass.

   Verify existing [`overlay.test.ts`](../mmr/packages/formula-editor/test/overlay.test.ts), [`browser/overlay.test.ts`](../mmr/packages/formula-editor/test/browser/overlay.test.ts), and picker tests. Preserve the assertions for one placement per frame, shared ancestor measurements, the 200-match cap, clipped scrollers, top-layer ordering and serialization restoration. Keep public editor behavior tests alongside the new package's geometry tests.

4. **Migrate dom-spy carets and layout tracking.** Keep peer processing, range resolution, stylesheet outlines, `CSS.highlights`, range fallbacks and roster in dom-spy. Submit keyed caret rectangles and text labels to the shared renderer, preserving the existing outer ID and markers. Replace caret DOM ownership and `followLayout` with the shared lifecycle. Retain dom-spy's coalesced rebuilding of CSS ranges after remote patches, with the resulting caret update placed in that pass instead of adding a second frame of delay. Awareness changes update the same keyed entries. Keep explicit refresh support for layout changes that scroll/resize observers cannot detect.

   Verify [`presence.test.ts`](../mmr/packages/dom-spy/test/presence.test.ts) and [`browser/presence.test.ts`](../mmr/packages/dom-spy/test/browser/presence.test.ts). Add save/sync/undo integration coverage with formula highlights and presence carets active together. Check unchanged caret reuse, malicious-looking names as plain text, range replacement after patches, inner and outer scrolling, stopping with a queued frame, and independence between roots. Rendering inside a shadow root changes private DOM-query assertions; retain behavior assertions and the public host-ID exclusion contract.

5. **Reassess SVG hover and grid placeholders against the extracted code.** Do not move their interactive controllers or geometry planners. Prototype reuse only if it removes a meaningful block of rendering/lifecycle code while preserving their existing shadow nodes, CSS parts, theme variables, custom states and update timing. The SVG edit box remains local because its oriented geometry and controls are inseparable from editing. If the only saving for hover or grid is `placeBox` plus a visibility toggle, leave them as they are and record that decision. Avoid adding a second frame scheduler around `DropZone` or invalidating its cached measurements on every move.

   If either consumer migrates, run SVG overlay/parts/hover/selection and browser geometry tests, or grid/drop/flow-gap and browser measurement/real-drag tests, respectively. Verify SVG zoom, pan, CSS zoom and rotated selections, and grid placeholder size, cell placement and nested-zone ownership. Retain the existing test that a drag measures a cell once rather than on every dragover.

6. **Check the result before broadening the API.** Run tests, typechecks and builds for the new package and migrated consumers, then the document integration tests and normal library build. Use each affected package's `test:browser` script to cover Chromium, Firefox and WebKit; the document browser configuration does not discover package browser suites. Compare source deleted versus shared code added, remaining adapter complexity, geometry-read counts and relevant bundle sizes. The package should remove the independent layer/placement implementations without introducing feature-specific branches into its core.

The first delivery is complete when formula matches, picking and presence carets share the renderer/lifecycle, compatibility and integration checks pass, and the package documents how new passive highlights use that interface. SVG and grid adoption is conditional on additional savings, not a prerequisite for that delivery.
