# Document-specific text symbols: implementation plan

Add a generic ProseMirror `symbol` inline atom, backed by a JSON library embedded in each document. Typing `:astro:` in an Eon editor inserts its Astro SVG. Mutant Chronicles declares its own library and never acquires Eon symbols implicitly.

Implemented with the document registry, session-local schemas, and migration described below. Integration testing required one rendering adjustment: inline SVG replaces the proposed SVG data-URL image because the existing commit and sharing sanitizers reject SVG data URLs. The sanitizer policy remains unchanged.

## Existing integration points

- [Text schema](../mmr/packages/text-editor/src/schema.ts): currently a shared schema with a `computed` inline atom, HTML parsing, and HTML serialization. Reuse that atom pattern while keeping computed parts separate.
- [Editor](../mmr/packages/text-editor/src/editor/editor.ts): builds ProseMirror with `exampleSetup`, history, and a computed-part NodeView.
- [Host session](../mmr/packages/text-editor/src/host/session.ts), [protocol](../mmr/packages/text-editor/src/protocol.ts), and [window boot](../mmr/packages/text-editor/src/editor/boot.ts): the page sends `{ markup, label }`, and committed HTML passes through `sanitizeTree(..., strictPolicy)` before one `domChange` writes it into the field.
- [Document configuration](../mmr/src/config.ts): reads and validates the head's `application/mmr+json` block. The [sheet builder](../src/samples/docs/rpg/character-sheet-document.ts) emits this block from build inputs supplied by [pack/sheets.ts](../pack/sheets.ts).
- [HTML save](../mmr/src/features/persistence/serialize.ts) clones document markup. [EPUB export](../mmr/src/features/persistence/epub-pack.ts) removes every script element in static books, including JSON configuration. Rendered symbols must remain visible without the registry or JavaScript.

## 1. Define the document library contract

Use a separate top-level `symbols` declaration in `DocumentConfig`, so symbol definitions survive independently of whether the text editor is enabled. Initially support one library per document, containing any symbols that document needs. No global defaults or runtime directory scanning.

Keep authoring files beside each game's `sheet.json`, for example `symbols.json`:

```json
{
  "version": 1,
  "library": "eon-aspects",
  "symbols": [
    {
      "id": "astro",
      "label": "Astro",
      "shortcodes": ["astro"],
      "src": "assets/images/helmgast/aspekter/Astro.svg"
    }
  ]
}
```

The enclosing colons are input syntax, not part of a shortcode value. Use lowercase ASCII IDs and shortcode names, with digits, `_`, and `-` allowed after the first letter. Match case sensitively. Reject duplicate IDs and aliases when building a library. Keep the format version distinct from the library ID: content continues to reference stable IDs when the format changes.

At build time, resolve `src` relative to the declaring file, read and validate the SVG, and emit a self-contained runtime form in the existing configuration block:

```json
{
  "symbols": {
    "version": 1,
    "library": "eon-aspects",
    "symbols": [
      {
        "id": "astro",
        "label": "Astro",
        "shortcodes": ["astro"],
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 252 252\"><path d=\"M0 0h252v252H0z\"/></svg>"
      }
    ]
  }
}
```

The SVG above is a format illustration, not the actual Astro artwork. Serialize the block with the existing `scriptJson` helper. Runtime libraries contain SVG data rather than source paths, so saved files need no new JSON fetch, asset-base resolution, or pin rewriting inside JSON strings.

Keep registry validation, lookup, and rendering in `@mmr/text-editor`, exposed through a small public module. The synchronous config reader checks library shape; the host and editor validate SVG drawings before rendering. The site builder uses the same validator. Do not introduce a new package initially.

## 2. Add the atom and its persistent HTML

Create a schema factory that receives a validated library, rather than mutating the current shared schema. Each editor session gets its own schema and registry. Refactor helpers that currently reference `richTextSchema`, including `newComputedPart`, to use the appropriate session schema. Keep the no-library behavior compatible with existing callers.

Proposed node:

```ts
symbol: {
  inline: true,
  group: "inline",
  atom: true,
  selectable: true,
  draggable: false,
  attrs: { library: {}, symbol: {}, shortcode: {} }
}
```

It has no editable children. Attributes identify the symbol and retain the inserted shortcode for fallback and plain-text copy. They carry no arbitrary SVG, URL, HTML, or style. Library identity prevents an Eon symbol being reinterpreted as a Mutant Chronicles symbol with the same short name.

Persist a marked wrapper around a rendered inline SVG:

```html
<span data-mmr-symbol-library="eon-aspects"
      data-mmr-symbol="astro"
      data-mmr-symbol-shortcode="astro"
      contenteditable="false"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 252 252" role="img" aria-label="Astro" width="20" height="20"><!-- validated drawing paths --></svg></span>
```

Use a validated inline SVG drawing. Give drawings shared page/editor CSS for roughly one-em height, natural aspect ratio, and baseline alignment; HTML dimensions provide a useful rendering fallback. Preserve the Eon artwork's colors. Preserve explicit fills rather than changing artwork to `currentColor`.

Both `toDOM` and any NodeView use the same renderer. A NodeView alone cannot supply persistent HTML or clipboard output. Parse only the explicit marker, before generic image rules, and resolve known IDs through the active registry. Ignore embedded drawing data when reconstructing a known atom. Keep ordinary images working as before.

For an unavailable library or symbol, retain the identity in an unresolved atom and render `:shortcode:` as readable text. Do not erase content or silently remap it. Do not auto-convert existing literal shortcodes when opening a document.

Update `readRichText` diagnostics to treat descendants consumed by an atom as handled: otherwise the symbol's drawing can be reported as omitted even though its parent was parsed successfully.

ProseMirror supports inline atoms and DOM parse/serialize specifications directly; see its [NodeSpec source](https://github.com/ProseMirror/prosemirror-model/blob/master/src/schema.ts).

## 3. Implement shortcode input and editing behavior

- Add one `InputRule` that recognizes a completed `:name:` and looks it up in the session library. Replace exactly that token when the closing colon is typed; leave unknown or incomplete names as ordinary text.
- Require the token to start at a block boundary, after whitespace or opening punctuation, or immediately after another symbol. Preserve any matched prefix. Avoid substitutions inside words, URLs, code blocks, and inline code.
- Preserve applicable surrounding marks, move the caret after the atom, and allow normal arrow navigation, node selection, deletion, and replacement. Test these behaviors rather than assuming `atom: true` handles every browser interaction.
- Wire `undoInputRule` so immediate Backspace restores the exact shortcode. Verify regular undo/redo too. This provides a way to retain a literal shortcode without adding a second escape syntax.
- Let ProseMirror finish IME composition before conversion. Add browser coverage for composition and mobile-style text input.
- Plain-text copy emits `:shortcode:` using a clipboard serializer; rich HTML copy retains the marked atom. Pasting a known atom resolves its ID from the destination library. A foreign or unknown atom becomes its shortcode text on paste, without importing its library. Existing unresolved atoms loaded from saved HTML retain their IDs.
- In the first version, pasted plain text stays literal; input rules are for typing. Do not scan and rewrite whole documents or pasted paragraphs.

Use ProseMirror's [InputRule and undoInputRule implementation](https://github.com/ProseMirror/prosemirror-inputrules/blob/master/src/inputrules.ts) rather than a document-wide replacement plugin.

Conversion initially runs in the F2 ProseMirror window. Direct typing in the sheet's `contenteditable="plaintext-only"` fields remains plain typing. Adding live conversion there would require a separate input implementation and is outside this change.

## 4. Carry the library through the document and window

Extend document configuration validation, boot wiring, `textEditorHook`, and `TextEditorOptions` to provide the current document's validated registry. Include it in the window's `open` message, validate its shape on receipt, and load it before parsing field HTML. Send it again on reload. Keep it scoped to the owning document and session, including when multiple documents are open.

Increment `TEXT_EDITOR_PROTOCOL.version` because older windows cannot preserve the new atoms. Test the existing incompatible-version behavior. Keep Apply/Overwrite/reload and formula editing semantics intact.

The host remains authoritative: sanitize committed markup, validate marked symbols against the host's library, and reconstruct known symbol contents with the shared renderer before writing. An editor or pasted fragment cannot redefine a registered symbol by supplying another SVG. Preserve unresolved markers with text fallback, without trusting their supplied drawing payloads.

SVG ingestion uses an inert XML parse, requires an SVG root, rejects malformed documents and external entities/references, and permits only the drawing subset needed by the assets. Exclude scripts, handlers, `foreignObject`, animation, external resources, and CSS that loads URLs. Apply the existing sanitizer plus symbol-specific restrictions; do not loosen `strictPolicy` globally. Validate SVG strings again at runtime before creating live DOM, since a document's JSON is editable.

Set explicit library, SVG-size, and element-count limits after inventorying the source assets. Astro alone is about 43 KB with 385 elements and lacks a `viewBox`; normalize its existing dimensions to a `viewBox` without changing artwork. Measure document growth from repeated drawings before rollout. Start with portable inline SVG rendering; defer a sprite/reference scheme unless measured size warrants its additional save, clipboard, and export handling.

## 5. Configure Eon III and V

Build the library from the 24 SVGs in [Eon V's aspect directory](../samples/docs/rpg/Eon-V/assets/images/helmgast/aspekter). Explicitly record IDs and aliases in JSON, such as `astro` → `Astro.svg`, rather than deriving permanent IDs from filenames at runtime.

Eon V includes that library. Eon III explicitly opts into the same library; its authoring declaration may reference the Eon V source manifest, but the builder embeds an independent copy into each generated document. Mutant Chronicles opts into only its own library. An absent declaration means no shortcode substitutions.

Extend `pack/sheets.ts` and the character-sheet builder options to consume an optional symbol manifest alongside `sheet.json`; build and Storybook must use the same path. Regenerate character-sheet HTML through the builder, not hand edits. Preserve the existing [Helmgast attribution](../samples/docs/rpg/Eon-V/assets/images/helmgast/LICENSE.md) when embedding or redistributing artwork.

## 6. Extract the Mutant Chronicles Dark Symmetry die

Extract only the Dark Symmetry die used by the Mutant Chronicles sheets. Current fragments represent it as `<span role="img" aria-label="Dark Symmetry dice">ā</span>` (U+0101). Confirm that codepoint's glyph in the font and locate its intentional icon occurrences in source fragments, formulas, and editable content. Preserve ordinary uses of `ā`. The extraction tool confirms the font mapping and includes outline bounds above the font ascent to prevent clipping.

Extract that single glyph to an SVG path using a reproducible development-time tool such as FontTools with WOFF2 support. Preserve its bearings and advance width, invert the font's Y axis, and set a suitable `viewBox`. Compare the SVG against the original font glyph before accepting the extraction. Commit the extracted SVG and the explicit U+0101-to-symbol mapping; no font parser belongs in the browser bundle.

Declare a separate library, `mutant-chronicles-iii`, containing only `dark-symmetry-die`, with proposed shortcode `:ds:`. Typing it in the Mutant Chronicles ProseMirror editor inserts the extracted SVG as an inline atom. Replace the identified source spans with the same persistent symbol markup used by ProseMirror. Static labels use that HTML directly; they need not become editor instances.

Retain `Mutant-Chronicles-III.woff2` and its existing `@font-face` and body font reference in the [stylesheet](../samples/docs/rpg/Mutant-Chronicles-III/assets/css/mutant-chronicles.css). The font continues to provide the sheet's lettering; the extracted SVG supplies the Dark Symmetry die in symbol markup and the editor.

Add a narrowly scoped, idempotent document migration for old Mutant Chronicles sheets using [the existing migration mechanism](../mmr/src/migrations.ts). Identify the game positively, add its embedded registry when missing, and replace only confirmed legacy icon markup or explicitly mapped text in known icon contexts. Preserve ordinary `ā`, user-entered text, inputs, and formula attributes. Cover restoration of an older browser-saved copy as well as loading an older file. Keep the original [asset attribution](../samples/docs/rpg/Mutant-Chronicles-III/assets/LICENSE.md).

## 7. Delivery order and acceptance checks

| Stage | Deliverable | Evidence required |
|---|---|---|
| 1 | Registry contract, validator, SVG normalization, renderer | Valid Eon assets accepted; malformed SVG, duplicate aliases, and active/external SVG content rejected. |
| 2 | Session schema, persistent symbol HTML, input rule | Schema/HTML round trips preserve ID, marks, and computed parts; typing, Backspace, undo/redo, navigation, copy/paste, and IME work. |
| 3 | Config, host protocol, and commit integration | Two documents with different libraries stay isolated; forged drawings are reconstructed; reload and Apply conflicts retain their current behavior. |
| 4 | Eon III/V manifests and sample builds | `:astro:` renders in both Eon editors and stays literal in Mutant Chronicles and documents without libraries. |
| 5 | Single Mutant Chronicles glyph extraction and migration | The die SVG matches the font glyph; `:ds:` inserts its atom; the font and lettering remain; migrated icons survive editing; migration is idempotent and Eon sheets are untouched. |
| 6 | Persistence, sharing, export, and documentation | Saved/reopened HTML, restore, shared edits, print, and static/interactive EPUB preserve visible icons; static output renders without JavaScript or the JSON block. |

Extend existing tests in `mmr/packages/text-editor/test/`, `mmr/test/config.test.ts`, `mmr/test/text-editor.test.ts`, `mmr/test/migrations.test.ts`, `mmr/test/serialize.test.ts`, and `mmr/test/epub.test.ts`. Add builder coverage beside `src/samples/docs/rpg/character-sheet-document.test.ts` and `pack/sheets.test.ts`. Include a peer receiving an atom before any editor window opens, and a missing-library saved file showing readable fallback.

Document the public registry contract, authoring/build format, shortcode and paste behavior, and single-glyph migration mapping in the text-editor and document docs plus the site's builder docs. A symbol picker, autocomplete popup, runtime library editing, and automatic plain-text paste conversion can follow separately if requested.
