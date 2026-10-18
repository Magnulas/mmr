# SVG-EDITOR-PLAN

This plan takes `mmr-svg-painter`, now `mmr-svg-canvas` and its editor `mmr-svg-editor`, from a painter to a basic SVG editor that runs in the browser. With it you can draw shapes, move, group and order them, see the drawing as a tree, view and add attributes, style elements, and open, save and edit the markup. It is meant to be much smaller than Inkscape. The order of the items is in [SVG-EDITOR-PLAN.dot](SVG-EDITOR-PLAN.dot) (`dot -Tsvg SVG-EDITOR-PLAN.dot`).

**Research baseline.** The features shared by SVG-Edit, Method Draw, Boxy SVG and a simplified Inkscape:
- Selection, move, resize and rotate.
- Shape tools: rectangle, ellipse, line, polyline, polygon, path (pen), freehand and text.
- Node editing, group and ungroup, stacking order, align and distribute.
- Fill and stroke with stroke width, dash, caps and joins, opacity and gradients.
- An objects tree, an XML and attribute editor, and a source view.
- Zoom and pan, grid and snapping, rulers and guides, hide and lock.
- Copy, paste and duplicate; open and save SVG; canvas size and viewBox; keyboard shortcuts.

The painter already had about half of this. This plan covers the rest; what's built is in `mmr/packages/svg-canvas/docs/` and `mmr/packages/svg-editor/docs/`.

## The split (2026-10-18)

The owner's later plan split `@mmr/svg-painter` in two, which replaces the package decisions below where they differ:
- **`@mmr/svg-canvas`** (`mmr-svg-canvas`, review prefix `SVG`), renamed from svg-painter: select, move, resize, rotate, drag and drop, copy, paste, duplicate and delete, the context menu and help, zoom, pan, snapping and the grid. Its tools take narrow interfaces, and an editor joins it through its keymap, `pressTool`, the `overlay` slot, `enterScope({ returnTo })`, `reveal` and `CanvasController` (SVG-A1, SVG-N3 and SVG-N26 done).
- **`@mmr/svg-editor`** (`mmr-svg-editor`, review prefix `SVE`): opens a canvas's drawing in a window of its own, as `@mmr/formula-editor` does, edits a copy and applies it back as one change. It holds the toolbar, drawing, paint, text editing, masks, arranging, aligning, hide and lock, the canvas's size, exports and the tree (SVG-N4 and SVG-N5 done). The window's plumbing is `@mmr/common/editor-window`'s.
- The editor's items moved to `mmr/packages/svg-editor/8-NEW-FEATURES.md` under the same numbers, SVG-N1, N2 and N6–N24 becoming SVE-N1, N2 and N6–N24, each with a Moved bullet. They are named by their new IDs below. Where an item says "the painter", read the canvas for its seams and the editor for its tools; the panels are the editor window's, and SVE-N10's shell is `mmr-svg-editor`.
- `mmr` commits: the rename `d6e756f`, the editor package `11952b6`, the tools moved `1c2f11b` to `5f86273`, the tree `6b95b73`, the review items `0870a9f`.

## Owner decisions (2026-10-17)

- **Own package.** The painter moves out of `@mmr/web-components` into `@mmr/svg-painter` (`mmr/packages/svg-painter`, review prefix `SVG`) before anything else is built (WC-N9). The editor's items are written into that package's review files when it is split off.
- **Panels and a shell.**
  - The tree, attributes, inspector and source panels are separate elements. Each binds to a painter with `for="id"` or a `painter` property, and each works on its own, for example in a character sheet.
  - A thin `<mmr-svg-editor>` lays the panels out with a menubar.
  - **Their own package (owner, 2026-10-17, from the package's first review):** the panels, the editor shell and the file handling go to `@mmr/svg-editor` (`mmr/packages/svg-editor`), which depends on `@mmr/svg-painter`. The painter keeps the canvas tools and the seam the panels bind to (`PainterController`, `reveal`). This is SVG-N26, built before the panels.
  - Each canvas tool is its own `tools/*.ts` with a narrow interface, so the painter class gains only delegates (SVG-A1, which was WC-A5).
- **Undo is deferred.** It will be revisited later, and must build on `@mmr/dom-undo-history`'s `DomHistory` (SVE-N23).
  - Every edit is a `domChange`, so in an @mmr/document page undo keeps working through `undoHistoryHook`.
  - No command asks `confirm()`, not even Open, New or source Apply.
- **Only well-known SVG.** The editor adds no attributes of its own: no `data-*` and no bookkeeping.
  - Hide is `visibility="hidden"`.
  - Lock is the painter's click-through, `pointer-events="none"`.
  - This lock has nothing to do with locking a grid cell (`LOCKED_ATTRIBUTE`), and a grid lock must not affect the painter's drag and drop.
- **`foreignObject` contents are not edited.**
  - In the tree it is a leaf.
  - The attributes panel edits only its own attributes.
  - The source view is read-only when the selection holds one.
- **Names are SVG's accessible names.**
  - An element is named by `aria-labelledby`, then `aria-label`, then its own `<title>` child: the order of SVG-AAM. This is a `<title>` inside the element, not the page's `<title>` in `<head>`.
  - SVG has no `name` attribute.
  - The non-standard `data-name` is dropped (SVG-B3). No sheet uses it.
  - Tree rows show `nameOf`, so they match what the painter announces.
  - A rename writes `aria-label` when the element has one, since that is the name in effect, and otherwise the `<title>` child.
- **Opening a file drops its `<style>`.** The sanitizer's configuration removes it, so files styled by CSS classes lose that look. This is accepted and written in the docs.
- **In scope:** open, new and save; an editable source view; rulers and guides; a gradient editor.
- **The painter's words and states move into `@mmr/svg-painter`** (owner, 2026-10-17): SVG-A4, with its own `localize` that passes the other keys on to `@mmr/web-components`'. This replaces the split's choice of keeping them in web-components.

**Scales, 1–5**, as in [NEW-FEATURES-PLAN.md](NEW-FEATURES-PLAN.md):

| Scale | 1 | 5 |
|---|---|---|
| Effort (E) | a small addition | many design decisions |
| Value (V) | quality of life | functionality the package lacks |
| Risk (R) | changes nothing existing | breaks an API or an established behaviour |

## Order of resolution

| # | ID | Feature | E | V | R | Depends on | Where | Flags |
|--:|----|---------|:-:|:-:|:-:|------------|-------|-------|
| 1 | WC-N9 | The painter becomes its own package, `@mmr/svg-painter` | 4 | 3 | 3 | – | done, `mmr` `0b2696a` | risk; owner chose it (2026-10-17) |
| 2 | SVG-B2 | *Bug:* grouping a selection outside the scope throws | – | – | – | WC-N9 | done, `mmr` `9d105cc` | – |
| 2a | SVG-B3 | *Bug:* `nameOf` disagrees with the accessible name and reads `data-name` | – | – | – | WC-N9 | done, `mmr` `3e477ba` | – |
| 3 | SVG-N3 | Panel seam: `CanvasController`, `reveal`, `CanvasPanel` | 3 | 3 | 2 | SVG-B2 | done, `mmr` `547b19d`, `0870a9f` | – |
| 4 | SVE-N1 | Text tool (was WC-N7) | 1 | 2 | 1 | WC-N9 | done, `mmr` `2a9537b` | – |
| 4a | SVE-N25 | Attribute groups decide which controls are active | 2 | 3 | 2 | – | done, `mmr` `491eecc` | risk: a new line has no fill |
| 4b | SVE-N26 | The toolbar's Text group: font family, size, bold, italic, anchor | 2 | 3 | 1 | SVE-N25, SVE-N1 | done, `mmr` `d9dd3ba` | – |
| 4c | SVE-N27 | A rect's corner radius | 1 | 2 | 1 | – | done, `mmr` `e37d168` | – |
| 4d | SVE-N28 | Circle tool | 1 | 2 | 1 | – | done, `mmr` `eee518c` | – |
| 4e | SVE-N29 | An element's own opacity | 1 | 2 | 1 | – | done, `mmr` `844a24b` | – |
| 4f | SVE-N30 | Stroke opacity | 1 | 2 | 1 | – | done, `mmr` `ce805a2` | – |
| 4g | SVE-N31 | Arrowheads: an arrow or a dot at either end | 2 | 2 | 1 | – | done, `mmr` `1a48488` | – |
| 5 | SVE-N2 | Stroke width (was WC-N8) | 1 | 2 | 1 | WC-N9 | done, `mmr` `9f6a4a0` | – |
| 6 | SVG-N4 | Hide and lock with `visibility` and `pointer-events` | 2 | 2 | 2 | WC-N9 | done, `mmr` `ff56600` | – |
| 7 | SVE-N8 | `<mmr-svg-inspector>`: geometry and canvas | 3 | 4 | 1 | SVG-N3 | done, `mmr` `70439c1` | value |
| 8 | SVE-N9 | Line caps and joins (was the inspector's style section) | 3 | 3 | 1 | SVE-N8, SVE-N2 | done, `mmr` `c3f1763` | – |
| 9 | SVE-N7 | `<mmr-svg-attributes>`: view, add and edit attributes | 3 | 4 | 1 | SVG-N3 | done, `mmr` `8534b8d` | value |
| 10 | SVG-N5 | `<mmr-svg-layers>`: the drawing as a tree, with rename | 3 | 4 | 1 | SVG-N3, SVG-N4, SVG-B3 | done, `mmr` `6b95b73` | value |
| 11 | SVE-N6 | Reorder and regroup in the tree | 3 | 3 | 1 | SVG-N5 | done, `mmr` `6f9d61c` | – |
| 12 | SVE-N10 | `<mmr-svg-editor>` shell and menubar | 3 | 4 | 1 | SVG-N5, SVE-N7, SVE-N8 | done, `mmr` `7acb958` | value |
| 13 | SVE-N11 | Open, new, save and place image | 3 | 4 | 1 | SVE-N10 | done, `mmr` `4f82dd7` | value |
| 14 | SVE-N12 | `<mmr-svg-source>`: editable markup | 3 | 3 | 1 | SVG-N3, SVE-N11 | done, `mmr` `b246164` | – |
| 15 | SVE-N13 | Rulers | 3 | 2 | 1 | WC-N9 | done, `mmr` `3d89e22` | – |
| 16 | SVE-N14 | Guides that moves snap to | 3 | 2 | 1 | SVE-N13 | done, `mmr` `0bb1011` | – |
| 17 | SVE-N15 | Path-data utility (`d` and `points`) | 2 | 2 | 1 | WC-N9 | done, `mmr` `e0839ef` | – |
| 18 | SVE-N20 | Convert to path | 2 | 2 | 1 | SVE-N15 | done, `mmr` `29bc23e` | – |
| 19 | SVE-N16 | Polyline and polygon tools | 3 | 3 | 1 | SVE-N15 | done, `mmr` `a6abd49` | – |
| 20 | SVE-N17 | Freehand pencil | 3 | 3 | 1 | SVE-N15 | done, `mmr` `3c904ca` | – |
| 21 | SVE-N18 | Node editing | 5 | 4 | 1 | SVE-N15 | done, `mmr` `faa664e` | value; effort |
| 22 | SVE-N19 | Pen tool (Bézier) | 4 | 3 | 1 | SVE-N18 | done, `mmr` `b6a1ceb` | effort |
| 23 | SVE-N21 | Gradient editor | 4 | 3 | 1 | SVE-N9 | done, `mmr` `06934a9` | effort |
| 24 | SVE-N22 | Symbols: make, detach, insert | 3 | 3 | 1 | SVE-N10 | done, `mmr` `7914637` | – |
| – | SVE-N23 | Standalone undo | 3 | 3 | 1 | SVE-N10 | done, `mmr` `01e9871` | taken up by the owner (2026-10-18) |

Rulers and guides (15, 16) depend only on the split, so they can be built earlier. SVG-A1 was resolved by the split of 2026-10-18 rather than after node editing. SVE-N24 (a picked draw tool can't draw from the keyboard) came from the canvas's review; done (`mmr` `531f2cd`): Enter puts the picked tool's shape in, one grid step across in the middle of the canvas. With it every item of the plan is built, and the editor's `8-NEW-FEATURES.md` is gone. svg-canvas keeps SVG-N25 and a finding made on the way, SVG-B18 (`snap="objects"` alone never snaps a move).

## Coverage and priority (2026-10-18)

Which elements and attributes the editor can't insert or edit yet, ranked by how common they are in real-world SVG (icon sets, Inkscape, Illustrator and Figma exports, Wikimedia; an estimate, not a measurement). The ranking sets the order from here. ✓ is there; *panel* is a panel of the editor's right column: the Inspector (SVE-N8) or the Attributes panel (SVE-N7), where any attribute the sanitizer keeps can be typed. Every drawn element also has the menu's Edit, Arrange, Align, Transform, Mask and View ▸ Hide / Lock.

The toolbar holds the draw, paint and text groups' buttons, the paint's swatches, width, dash style and opacity, the font's family, size and anchor, and the canvas size. The context menu holds every labelled command, so the toolbar's buttons too, but not its inputs. A control of an attribute group is active while the selection uses it (SVE-N25):

| Group | Attributes | Elements that use it |
|---|---|---|
| fill | fill, fill-opacity, fill-rule | rect, circle, ellipse, path, polyline, polygon, text, tspan, textPath |
| stroke | stroke, stroke-width, stroke-opacity, stroke-dasharray, stroke-dashoffset, stroke-linecap, stroke-linejoin, stroke-miterlimit | as fill, and line |
| marker | marker-start, marker-mid, marker-end | line, path, polyline, polygon |
| font | font-family, font-size, font-size-adjust, font-stretch, font-style, font-variant, font-weight | text, tspan, textPath |
| text | text-anchor, dominant-baseline, letter-spacing, word-spacing, writing-mode, direction, text-decoration | text, tspan, textPath |
| compositing | opacity, clip-path, mask, filter | every selectable element |
| (content) | – | g, svg, a, switch: their descendants'; use: its target's |

| # | Element | Insert | Edit | Toolbar | Context menu | Item |
|--:|---|---|---|---|---|---|
| 1 | path | ✓ freehand, pen, from a shape | ✓ points | Draw ▸ Freehand, Pen | Draw ▸ …, Path ▸ Convert to path, Edit ▸ Edit points | – |
| 2 | g | ✓ | ✓ | – | Arrange ▸ Group / Ungroup | – |
| 3 | rect | ✓ | ✓, corner radius ✓ | Draw, Corners group | Draw | – |
| 4 | circle | ✓ | as a whole | Draw ▸ Circle | Draw ▸ Circle | – |
| 5 | linearGradient, stop | ✓ | ✓ stops, angle | Fill / stroke type, stops | – | – |
| 6 | text | ✓ | words ✓, font ✓ | Draw ▸ Text, Text group | Draw ▸ Text, Edit ▸ Edit text, Text ▸ Bold / Italic | – |
| 7 | tspan | a line each | ✗ per span | – | – | – |
| 8 | polygon | ✓ | ✓ points | Draw ▸ Polygon | Draw ▸ Polygon, Edit ▸ Edit points | – |
| 9 | use | ✓ Make symbol, Insert | href typed; Detach | – | Symbol ▸ … | – |
| 10 | clipPath | ✓ | ✓ | – | Mask ▸ … | – |
| 11 | line, ellipse | ✓ | ✓ | Draw | Draw | – |
| 12 | polyline | ✓ | ✓ points | Draw ▸ Polyline | Draw ▸ Polyline, Edit ▸ Edit points | – |
| 13 | title / desc | ✓ / ✗ | ✓ / ✗ | – | – (rename in the tree) | – |
| 14 | image | ✓ Place image, a dropped or pasted file | href typed | – | File ▸ Place image…, Edit ▸ Paste | – |
| 15 | radialGradient | ✓ | ✓ stops | Fill / stroke type, stops | – | – |
| 16 | symbol | ✓ Make symbol | its content in defs, edited in the source pane with nothing selected | – | Symbol ▸ … | – |
| 17 | mask | ✓ | ✓ | – | Mask ▸ … | – |
| 18 | marker | ✓ arrow, dot | ✓ per end | stroke's Start, End | – | – |
| 19 | a | ✗ | href ✓ | – | – (Attributes panel) | – |
| 20 | style | the sanitizer drops it | – | – | – | not planned |
| 21 | pattern, filter / fe* | ✗ | ✗ | – | – | not planned |
| 22 | foreignObject | dragged or pasted in | its content is written outside | – | Edit ▸ Paste | not planned |
| 23 | textPath, switch, view | ✗ | ✗ | – | – | not planned |

| # | Attribute | Group | Today | Toolbar | Context menu | Item |
|--:|---|---|---|---|---|---|
| 1 | d | – | ✓ by its points' dots, and typed | – | Edit ▸ Edit points; Attributes panel | – |
| 2 | fill | fill | ✓ colour, none or a gradient | type, swatch or stops, No fill | Paint ▸ No fill | – |
| 3 | transform | – | ✓ handles, keys, typed; rotation typed | – | Transform ▸ …; Attributes panel, Inspector (rotation) | – |
| 4 | stroke, stroke-width | stroke | ✓ | swatch, No stroke, width | Paint ▸ No stroke | – |
| 5 | id, class | – | ✓ (an id renamed with its references) | – | Attributes panel | – |
| 6 | x, y, width, height | – | ✓ handles, keys, Align, typed | – | Align ▸ …; Inspector | – |
| 7 | viewBox, the root's width and height | – | ✓ | size inputs | Canvas ▸ … | – |
| 8 | opacity | compositing | ✓ | Opacity group | – | – |
| 9 | cx, cy, r, rx, ry | – | ✓ handles, typed; a rect's rx, ry ✓ | Corners group (a rect's rx, ry) | Align ▸ …; Attributes panel | – |
| 10 | style | – | ✓ | – | Attributes panel | – |
| 11 | points | – | ✓ by their dots | – | Edit ▸ Edit points | – |
| 12 | fill-rule, clip-rule | fill / – | ✓ typed | – | Attributes panel | – |
| 13 | stroke-linecap, -linejoin, -miterlimit | stroke | caps, joins ✓; miter limit typed | caps and joins selects | Attributes panel (miter limit) | – |
| 14 | font-family, font-size | font | ✓ | Text group | – | – |
| 15 | offset, stop-color, stop-opacity, gradientUnits, gradientTransform | – | stops ✓, a linear angle ✓; units, transform typed | stops table, angle | Attributes panel (units, transform) | – |
| 16 | href | – | ✓ typed, judged by the policy; a use's by Make symbol and Insert | – | Attributes panel, Symbol ▸ … | – |
| 17 | font-weight, font-style | font | ✓ | Text group: Bold, Italic | Text ▸ Bold / Italic | – |
| 18 | text-anchor | text | ✓ | Text group | – | – |
| 19 | stroke-opacity | stroke | ✓ | stroke's slider | – | – |
| 20 | fill-opacity | fill | ✓ | slider | – | – |
| 21 | stroke-dasharray / -dashoffset | stroke | presets ✓ / typed | style select | Attributes panel (offset) | – |
| 22 | clip-path, mask, mask-type | compositing / – | ✓ | – | Mask ▸ … | – |
| 23 | preserveAspectRatio | – | ✓ typed | – | Attributes panel | – |
| 24 | marker-start, -mid, -end | marker | start, end ✓; mid typed | Start, End selects | Attributes panel (mid) | – |
| 25 | dominant-baseline, letter-spacing, dx, dy | text / – | ✓ typed | – | Attributes panel | – |
| 26 | visibility, pointer-events | – | ✓ | – | View ▸ Hide / Lock | – |
| 27 | aria-label, `<title>` | – | ✓ | – | – (rename in the tree) | – |

## The items

Paths are in `packages/svg-painter/src` after the first split, now `packages/svg-canvas/src` and, for the editor's tools, `packages/svg-editor/src`. Before it they are in `packages/web-components/src/components/svg-painter`. The line numbers are from `mmr` `HEAD` on 2026-10-17.

### Step 1: the split (WC-N9)

Done in `mmr` `0b2696a` (2026-10-17); the commit message says what moved and why. It moved:
- the painter;
- the two utilities that only the painter uses (`geometry.ts`, `math.ts`);
- its selection event and its manifest entries;
- its tests, story and doc.

Everything that other elements use stays in web-components.

`defineMmrElements`' core becomes a helper that `@mmr/svg-painter`'s `defineSvgPainter` shares, and @mmr/document imports `@mmr/svg-painter/define`. The tag name is unchanged.

The items carried with it:
- WC-N7 becomes SVE-N1.
- WC-N8 becomes SVE-N2.
- WC-A5 becomes SVG-A1.
- Every item below goes into the new package's review files.

### Bug first

- **SVG-B2. Grouping a selection outside the scope throws.**
  - `select()` doesn't check the scope. `groupSelection` then finds no item in the scope and calls `inOrder.at(-1)!.after(group)` on undefined (svg-painter.ts:~1141).
  - This happens today through the public API. A tree panel would make it a normal click, so it is fixed test-first before the panels.

- **SVG-B3. `nameOf` disagrees with the accessible name, and reads the non-standard `data-name`.**
  - `nameOf` (svg-painter.ts:2016) reads the `<title>` child before `aria-label`. It ignores `aria-labelledby`. It also reads `data-name`, which isn't SVG.
  - A screen reader therefore names an element with both a `<title>` and an `aria-label` by its label, while the painter announces it by its title.
  - Fix: follow SVG-AAM:
    1. the text of the elements `aria-labelledby` names, in order;
    2. then `aria-label`;
    3. then the `<title>` child;
    4. then a text's words;
    5. then the kind.
  - Remove `data-name` from `nameOf`, its doc comment and the test at `test/svg-painter-a11y.test.ts:44`. No sample sheet uses it.

### Phase 0: a seam for panels

- **SVG-N3. Panel seam (M).**
  - **`controller.ts`:** `PainterController = Pick<SvgPainter, …>` holds what panels use:
    - `getSvg`, `selectedItems`, `scope`, `select`, `run`, `canRun`, `keymap`
    - `currentPaint`, `setPaint`, `setOpacity`, `setRotation`, `setCanvasSize`
  - **New on the painter:**
    - `reveal(items, {focus})`: enters the scope of the items' common parent, then selects, without taking focus from the panel. `select` focuses the edit box at :737.
    - A `rotation` getter through `RotateTool.currentAngle`.
    - `setSelectionBox(box)`, which wraps `relayout("resize")`.
    - An exported `isSelectable`.
  - **`svg-panel/panel.ts`:** `abstract PainterPanel extends MmrElement`.
    - It finds its painter through `painter` or `for` (`getRootNode().getElementById`).
    - It listens to `mmr-selection-change` and watches the painter host with a MutationObserver, so a replaced `<svg>` is still seen.
    - It renders at most once per frame.
  - **dom-change.ts:** add the labels that are used but not listed (draw, paint, opacity, align) and the new ones (attribute, rename, visibility, open, new, source, path, gradient, symbol).

### Phase 1: drawing and style

- **SVE-N1. Text tool (S)** and **SVE-N2. Stroke width (S):** carried as written in WC-N7 and WC-N8. SVE-N1 is done (`mmr` `2a9537b`): a press puts a text where it went down, filled with the stroke colour, with its words' editor open. SVE-N2 is built too, in the owner's `mmr` `9f6a4a0`, and left the item file with the bookkeeping of `b380844`.
- **SVE-N25. Attribute groups (M), done (`mmr` `491eecc`).** Each selectable element uses groups of presentation attributes (fill, stroke, marker, font, text, compositing). A command or control of a group is disabled while no selected element uses it; with nothing selected the picked draw tool's shape decides, and every group applies with none picked. A "No …" toggle is pressed then too, which hides its controls. Writes skip the elements that don't use the group, and a new shape gets only its own groups.
- **SVE-N26. The toolbar's Text group (M), done (`mmr` `d9dd3ba`).** Bold and Italic (no keys: Mod+B is Send backward), a family select, a size input and an anchor select, while the selection uses a font. This is the font half of SVE-N9, pulled forward on 2026-10-18.
- **SVG-N4. Hide and lock (S).**
  - A `hide` command toggles `visibility="hidden"`. Visibility keeps the bounding box; `display` would not.
  - Click-through is relabelled "Lock".
  - The marquee, `selectAll` and `selectNext` skip hidden and locked elements, so the tree is how you reach them.

### Phase 2: structure panels

- **SVG-N5. `<mmr-svg-layers for>` (M).**
  - A `role=tree` with roving tabindex. `g`, nested `svg` and `a` can be expanded; foreignObject is a leaf. Rows are labelled with `nameOf`.
  - F2 or a double-click renames a row, as one "rename" change. Rename writes `aria-label` when the element has one, since that is the name in effect. Otherwise it writes the `<title>` child, creating it first. A rename that empties the name removes what it wrote.
  - A row whose name comes from `aria-labelledby` can't be renamed in the tree, since the name is the text of other elements.
  - A click calls `reveal`, and Shift or Mod extends the selection.
  - Each row has hide and lock toggles. Delete runs `run("delete")`.
- **SVE-N6. Reorder in the tree (M), done (`mmr` `6f9d61c`).** The drag measures the rows' boxes rather than `elementFromPoint` in the shadow root.
  - Alt+↑/↓ moves an element by one sibling.
  - Dragging with `followPointer` moves it between rows or into a group. `applyTransformMatrix(el, userToUser(old, new))` keeps it where it is drawn.
  - Each move is one "z-order" change.
- **SVE-N7. `<mmr-svg-attributes for>` (M).**
  - A name and value table for the primary selection, or for the scope or root `<svg>` when nothing is selected. Rows can be added and removed.
  - Each commit is one "attribute" change.
  - Each write is checked by parsing `<tag name="value"/>` with `parseSvgElement`; whatever the sanitizer removes is refused. The table is read-only where `canSanitize()` is false.
  - Renaming an `id` rewrites its references through an exported `renameReferences` (tools/references.ts).
- **SVE-N8. `<mmr-svg-inspector for>`: geometry (M).**
  - x, y, w and h of the selection's union box, measured with `calculateClientSvgBBox` as `align` does, and written through `setSelectionBox`. Also the rotation.
  - With nothing selected it shows the canvas width, height and viewBox (`setCanvasSize`).
- **SVE-N9. Inspector style (M), done (`mmr` `c3f1763`) as caps and joins in the toolbar.** Fill, stroke, their opacities, the width, the dash preset and the font were the toolbar's by then, so line caps and joins went beside them as two selects rather than into a second copy in the inspector. The miter limit and the dash offset are typed in the attributes panel.

### Phase 3: document

- **SVE-N10. `<mmr-svg-editor>` (M).**
  - A CSS grid: the tree on the left, the inspector and attributes on the right, and the source at the bottom.
  - A `role=menubar`:
    - File and View come from the editor's own `Command<SvgEditor>[]`.
    - The other menus come from the painter's `commandGroups`, opened with `ContextMenu.show`. tools/menu.ts exports an item builder for this.
- **SVE-N11. Open, new, save, place image (M), done (`mmr` `4f82dd7`).** New takes the drawing's current size rather than asking; Place image uses the canvas's `insert`, which was there already.
  - **Open:** `parseSvgElement` replaces the painter's `<svg>` element in one "open" change. That is two operations, well under `DomHistory`'s 1000.
  - **New:** works the same way.
  - **Save and Save as:** `saveFilePicker` and `writeFile` (`@mmr/common/download`), falling back to `downloadSvg`.
  - **Place image:** `fromFiles`, then a new `painter.insertFiles`.
  - **Shortcuts:** these are menu entries. Mod+O and Mod+S work only while the editor has focus, so they don't take a document page's save.
- **SVE-N12. `<mmr-svg-source for>` (M), done (`mmr` `b246164`).** Below the whole body, hidden until View shows it, read-only where the engine can't sanitize; Revert drops edits.
  - A textarea holding `serializeSvg` of the selection, or of the drawing when nothing is selected.
  - Apply sanitizes the text and replaces what it shows in one "source" change, then calls `reveal` on the result.
  - It is read-only for a selection that holds a foreignObject.

### Phase 4: precision

- **SVE-N13. Rulers (M), done (`mmr` `3d89e22`).** Not an attribute: strips of the editor, shown from View, placed through the drawing's screen matrix so a scroll of the stage moves them too, and redrawn on svg-canvas's new `mmr-view-change`.
  - A `rulers` attribute (added to the manifest) and `tools/rulers.ts`, drawn in user units through `userToOverlay`, as `paintDropSnapLines` draws.
  - They redraw on `setView` and when the host resizes.
- **SVE-N14. Guides (M), done (`mmr` `0bb1011`).** The canvas member is `snapGuides`; the guides are the editor's, drawn in a layer over the stage.
  - Dragging from a ruler makes a guide; dragging it back onto the ruler removes it.
  - The property is named `rulerGuides`, because `guides` is the snap overlay (:1988). Guides last only for the visit and are not saved.
  - They are added to `measureSnapTargets()` (:958).

### Phase 5: paths

- **SVE-N7, SVE-N8 and SVE-N10, done (2026-10-18).** The panels first, then the shell, as the owner chose: `mmr-svg-attributes` and `mmr-svg-inspector`, and a menubar over the tree, the canvas and a right column of the toolbar, the inspector and the attributes. The toolbar stays in that column rather than the inspector and attributes going beside it.
- **SVE-N27 to SVE-N30, done (2026-10-18).** The toolbar's gaps the owner chose next: a Corners group while a rect is selected, a circle tool, an Opacity group for the selection's own opacity, and a stroke opacity slider in the stroke's controls.
- **SVE-N15 to SVE-N20, done (2026-10-18).** Built as `tools/path-data.ts`, `freehand.ts`, `node-edit.ts`, `pen.ts`, `to-path.ts` and `poly.ts` of the editor; see the commits in the order table. The pen finds its first anchor by distance rather than a dot, and a freehand click draws nothing, keeping the tool.
- **SVE-N15. `utility/path-data.ts` (S).**
  - Parses `d` into absolute M, L, C, Q, A and Z, writes it back, and parses `points`.
  - Extends the jsdom `getBBox` polyfill to ellipse, polyline, polygon and path.
- **SVE-N16. Polyline and polygon (M).**
  - `tools/poly.ts`: a click adds a point; a double-click or Enter finishes; Backspace removes the last point; Escape cancels.
  - `drawTool` widens to `DrawKind`, and `handleMouseDown` (:1383) routes presses by kind.
- **SVE-N17. Freehand (M).** `tools/freehand.ts` simplifies the stroke with Ramer–Douglas–Peucker into a `<path>`.
- **SVE-N18. Node editing (L).**
  - `tools/node-edit.ts` with an `edit-nodes` command (Enter, F2 or double-click).
  - Anchors and handles can be dragged, with snapping. Delete removes an anchor. A double-click on a segment splits it.
  - Arcs can be edited only at their end points.
- **SVE-N19. Pen tool (L).** `tools/pen.ts` draws cubic Béziers and reuses the dots of SVE-N18.
- **SVE-N20. Convert to path (S).** For rect, circle, ellipse, line, polyline and polygon. Text is not converted.

### Phase 6: defs

- **SVE-N21. Gradient editor (L), done (`mmr` `06934a9`) in the toolbar.**
  - Fill and stroke each get a type: colour, linear or radial (none is their No button), while something is selected.
  - The gradient goes in `<defs>` (`defsOf`) under a random id, as masks do, and goes once nothing refers to it.
  - There is a table of stops (colour, offset, opacity) and an angle for linear gradients in the bounding box's units. Stops are edited where they're held, through `href`.
  - Copy and paste already carry referenced defs (references.ts).
- **SVE-N31. Arrowheads (M), done (`mmr` `1a48488`).** An arrow or a dot at a line's start or end from the stroke's Start and End selects: a `<marker>` filled with the stroke, since WebKit draws `context-stroke` black, swapped when the stroke's colour changes and shared by colour.
- **SVE-N22. Symbols (M), done (`mmr` `7914637`).** A Symbol menu with Make symbol, Detach and an entry inserting each symbol by name; ids are numbered `symbol-N`.
  - Make symbol moves the selection into `<defs><symbol>` and leaves a `<use>` in its place.
  - Detach replaces a `<use>` with copies made by `freshCopies`.
  - The menubar gets Insert ▸ Symbol.
  - This replaces the old carried WC-N14.
- **SVE-N23. Standalone undo, done (2026-10-18, `mmr` `01e9871`).** The editor window keeps the page's `DomHistory` over its canvas, on Mod+Z and Mod+Shift+Z and in its Edit menu; @mmr/document's `undoHistoryHook` isn't reused, as the document depends on the editor.

## Not planned

- Boolean path operations, tracing, filters and effects.
- Text to path, and text on a path.
- A star or regular-polygon tool.
- Export to formats other than SVG and PNG.
- A code-editor dependency for the source view.
- A CSS stylesheet editor.
- Patterns and gradient meshes.
- Several artboards.
- Editing foreignObject contents: a foreignObject is dragged or pasted in, its content written in any text editor (owner, 2026-10-18).
- Attributes of the editor's own.
