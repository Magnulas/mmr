# EPUB export: findings and open questions

What I found while you were away, the decisions I took, and what needs your answer. Answer inline, or leave a point as it is to keep the decision.

## Findings

1. **Foliate runs no book scripts, by design.** Its reader page carries `Content-Security-Policy: script-src 'self'` (reader.html in the Foliate 3.3 gresource), which refuses inline scripts, packed scripts (they become `blob:` URLs) and WebAssembly alike. Its stdout says so when a book tries: "Refused to execute a script because its hash, its nonce, or 'unsafe-inline' does not appear in the script-src directive". So an interactive book can never work in Foliate; a static one is what Foliate shows.

2. **Module scripts never run in any EPUB.** Content documents are XHTML, i.e. XML, and no browser engine runs `<script type="module">` in an XML document (Chromium reports it outright, crbug.com/717643; WebKit ignores it silently). That is why the original export's two module scripts did nothing anywhere. A classic script does run where the reader allows scripts.

3. **Interactive books work where scripts are allowed.** Verified with Foliate's own rendering code (foliate-js, extracted from the installed gresource) running in Playwright's WebKit without the app's CSP: the cells lay out, a click moved the chronicle counter from 2 to 4, typing a name recomputed the title through the formulas, and formulas, undo, caret and autosave all started. The book carries one classic script, `lib/mmr.book.js` (1.4 MB, the components, the features and the wasm in one file), inlined. Two XHTML quirks needed fixes: fast-element builds its templates with `createElement("TEMPLATE")` (no template in a case-sensitive XML document) and `innerHTML` (XML parsing of HTML), so a book's template elements come from an HTML document (`src/utility/xhtml-templates.ts`).

4. **Static books render in Foliate as the web page does**, dark theme included: paper, banners, grid cells with their panels, the chronicle disc, the dread boxes, the portrait frame. Verified through foliate-js in WebKit, and opened in the real Foliate without a single console or CSP message.

5. **One component bug surfaced by the flattening**: the SVG painter's hover overlay (`#hover-overlay`, a full-size absolutely positioned layer in its shadow DOM) carried no `part`, unlike its sibling overlays, so it was kept as content and, under Foliate's dark theme with the reader's style, painted over the whole portrait. It now has `part="overlay hover-overlay"`, which also keeps it off paper (print.css hides `::part(overlay)`).

## Decisions taken

1. **"Interactive" is off by default** in the save dialog, since your reader is Foliate (finding 1). The checkbox says so: "Interactive: … readers that run a book's scripts (Foliate does not)". Say if you'd rather default to interactive anyway.

2. **Static books keep the `mmr-*` tag names.** You suggested eliminating the web components in a static book. Their shadow DOM is flattened into plain markup (the cells, counter boxes and so on are `div`/`svg` now), but the host tags (`<mmr-dynamic-grid>`, `<mmr-state-counter>`…) stay as undefined elements, since the sheets' stylesheets select on them (`#hit-location mmr-svg-painter { width: 400px }`, `mmr-state-counter.chronicle-counter { … }`). Without scripts an undefined element is an inert box in every engine; what breaks readers is scripts, not tag names. Say so if you want them turned into `div`s anyway.

3. **A static book keeps the counters' current values**, as it keeps the fields' values. I read "clear state counters so we have an empty state counter" as the fallback for when the rendering can't be recovered; the live rendering is available at export, so the filled boxes are drawn as they are. If you meant a static book should always be a blank sheet, that is one line to change.

4. **The interactive book shows the editing chrome** (the empty embed's "Drop or click to add an image", the painter's status line), as the web page does; the static book leaves it out, as print does. Fine either way?

5. **The sheet's style is written inline, element by element** (`background-color` on every element, `color` where it differs from the parent's, border colours, the body's paper), marked `!important`, which is what outranks a reader's theme. It adds ~40 kB to the document. The alternative, a generated stylesheet, would weigh the same.

6. **With the reader's style under Foliate's dark theme, the empty portrait embed shows as a dark square over part of the frame.** The theme paints every element `#222`, the embed's `foreignObject` among them, and WebKit paints that layer above the SVG image that follows it. That is the reader's style doing what it does; the sheet's style freezes the embed transparent and the frame shows whole. Left as is.

## Resolved (2026-10-07)

1. **Reader width.** The layout is the document designer's: a sheet meant for books sizes its elements for a reader's width (Foliate's at most 720 px, columns when paginated), as it does for the web page. Noted under "What an e-book copy does not do" in mmr/README.md; the export leaves layout alone.

2. **Restore, saving and sharing in a book.** A book never offers them. The interactive book now boots through `bootBook` (`mmr/src/book.ts`), which runs the formulas and their editor and nothing else, so `mmr.book.js` carries no undo, caret fix, saving, sharing, export, or copy of the page between visits; what becomes of the edits is the reader's. The export declares every other feature off in the book's config and packs the editor window's script (`formula-editor-window.bundle.js`) beside the book's resources, declared as `editor.windowScript`. Which features a copy runs is configurable on the saves (`features`): `serializeDocument`/`saveWebPageHook` default to every feature for a web page; `serializeEpub` runs none in a static book (no script at all) and `BOOK_FEATURES` (formulas, editor) in an interactive one. Documented in mmr/README.md ("Saving as EPUB") and mmr/docs/README.md (`bootBook`, `FeatureKey`, the save tables).

3. **Size.** With Yjs, undo, the session store and the zip writer gone, `lib/mmr.book.js` went from 1,434 kB to 1,080 kB (404 kB gzipped). What remains is the components, the formula engine with its 360 kB wasm inlined as a data URL, and the editor host; the wasm is the floor.

4. **Browser tests.** With Firefox installed, `npm run test:browser` in mmr/ passes in Chromium, Firefox and WebKit (15 files, 24 tests).
