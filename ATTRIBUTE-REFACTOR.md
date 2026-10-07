# Shorter formula attributes

Two changes that shorten the formula markup in the character sheets. They are done in this order:

- **Part A: rename.** Abbreviate the attribute names `@mmr/data-formula` reads.
- **Part B: shared definitions.** Move repeated formula attributes into one inert `<template>` that each field points at by id. This is the same reference pattern HTML already uses in `<input list>`, `<label for>` and `form=`. Nothing is cloned or injected. Each field keeps its own DOM, its own value and its own offset.

Part A comes first so that Part B, its tests and the sample migration are written once, with the final names.

## Problem

The character sheets repeat the same formula attributes verbatim. Counts are across `samples/docs`:

| Attribute value | Count |
|---|---|
| `data-formula-edit-into-value="closest(.ob-dice)@dataset.points"` | 368 |
| `data-formula-selector-value="closest(.ob-dice)@dataset.points -> points"` | 300 |
| `data-formula-expression-value="let t = sum points in if t < 0 then 0 else floor(t / 4)"` | 184 |
| `data-formula-expression-value="let t = sum points in if t < 0 then t else mod(t, 4)"` | 184 |
| `data-formula-edit-weight-value="4"` | 184 |
| `data-formula-selector-value="closest(details) h3.attribute input! -> attribute, closest(tr) td:nth-of-type(3) input! -> expertise"` | 58 |

The names are long on their own as well. A dice input today carries 114 characters of attribute names before any value.

## Part A: abbreviated names

### Proposed names

The namespace changes from `data-formula-` to `data-fx-`, after the *fx* that marks a formula in spreadsheets. The parts get shorter too.

| Now | Proposed | Written by |
|---|---|---|
| `data-formula-selector-{target}` | `data-fx-sel-{target}` | author |
| `data-formula-expression-{target}` | `data-fx-expr-{target}` | author |
| `data-formula-offset-{target}` | `data-fx-offset-{target}` | the package, when a user edits a computed number |
| `data-formula-edit-into-{target}` | `data-fx-into-{target}` | author |
| `data-formula-edit-weight-{target}` | `data-fx-weight-{target}` | author |
| `data-formula-use` (Part B) | `data-fx-use` | author |

For the dice input, the names shrink from 114 to 73 characters. After Part B, the input only carries `data-fx-use="ob-high"`.

Why these names:
- **Kept `data-`.** The attributes stay valid HTML and keep working with `dataset`. A bare `fx-sel-value` would fail `npm run validate` and go against the standard-HTML goal.
- **No name is the start of another.** `sel-`, `expr-`, `offset-`, `into-`, `weight-` and `use` all differ in their first letters. The engine, the write policy and the formula mask match by prefix (`startsWith`), so overlapping names would misread one attribute as another.
- **`edit-` dropped.** `into` and `weight` are only meaningful for editing anyway. One prefix level less makes the parsing simpler.
- **`offset` kept in full.** `off` reads as on/off, and the package writes this attribute, not authors, so its length matters less.
- **Same `{target}` grammar.** `value`, `checked`, `class.over-budget` and so on work exactly as before.

Considered and rejected:
- **Keeping `data-formula-` and shortening only the parts** (`data-formula-sel-value`): this saves only 10 characters per pair.
- **Merging selector and expression into one attribute** (`data-fx-value="sel :: expr"`): it changes the grammar, and the editor's two panes and the per-part diagnostic spans would need reworking. That is far more than a rename.

### Not renamed

The editor's internal UI attributes (`data-formula-editor-match`, `-writes`, `-dim`, `-ui`) and its protocol ids (`data-formula-editor`, `data-formula-editor-config`) are never written by authors and don't appear in saved sheets. Renaming them doesn't shorten any sheet.

### No backward compatibility

There is no public release yet, so this is a clean rename. No sheet saved under the old names is upgraded, and the code doesn't read or check for the old names anywhere.

### Where the names are hard-coded

Most code imports the prefixes from [attributes.ts](mmr/packages/data-formula/src/attributes.ts), so the rename is mostly that one file. The literal names that must change by hand:

- [pack/checks.ts](pack/checks.ts): the `^data-formula-(selector|expression)-(.+)$` regex and the name of the matching attribute it builds.
- [character-sheet-content.ts](src/samples/docs/rpg/character-sheet-content.ts): the selectors in `markDerived`. Part B replaces them with the resolver anyway.
- [character-sheet-document.ts](src/samples/docs/rpg/character-sheet-document.ts): the `<title>` formula.
- [protocol.ts](mmr/packages/data-formula-browser-editor/src/protocol.ts) and the [host/attributes.ts](mmr/packages/data-formula-browser-editor/src/host/attributes.ts) doc comments.
- Docs: the root `README.md`, `mmr/README.md`, the `docs/README.md` of data-formula, the browser editor and shared-page, and `LANGUAGE.md`, whose examples are checked by tests.
- `stories/data-formula.stories.ts`.
- Tests in `mmr/test`, `test/sheets`, `pack/checks.test.ts`, `src/samples/upgrade` and the three packages' `test/` folders.
- Samples: the `html/` fragments of Eon-III, Eon-V and Mutant-Chronicles-III. The `character-sheet.html` files and `lib/` are rebuilt, not edited.

### Steps

A1. Change the constants in `attributes.ts` and run the test suites to list everything that reads a literal name.
   → verify: the failures match the list above and nothing outside it.
A2. Update the hard-coded names, docs, stories and tests.
   → verify: `npm test` at the root and in `mmr/`.
A3. Rename the sample fragments with a one-off script that only touches attribute names in start tags. The script is not committed.
   → verify: `grep -r "data-formula-\(selector\|expression\|offset\|edit-\)"` over the repository, excluding `node_modules`, finds nothing. `npm run build` passes, and every sheet computes the same values as before for the same inputs.

## Part B: shared definitions

The rest of this plan uses the Part A names.

### Target markup

All definitions of a game live in one fragment, `html/000 formler.html`. The fragments are concatenated in sorted order, so it comes first in `character-sheet.html`:

```html
<!-- samples/docs/rpg/Eon-V/html/000 formler.html -->
<template id="ob-high"
    data-fx-sel-value="closest(.ob-dice)@dataset.points -> points"
    data-fx-expr-value="let t = sum points in if t < 0 then 0 else floor(t / 4)"
    data-fx-into-value="closest(.ob-dice)@dataset.points"
    data-fx-weight-value="4"></template>
<template id="ob-low"
    data-fx-sel-value="closest(.ob-dice)@dataset.points -> points"
    data-fx-expr-value="let t = sum points in if t < 0 then t else mod(t, 4)"
    data-fx-into-value="closest(.ob-dice)@dataset.points"></template>
```

```html
<!-- any other fragment -->
<span class="ob-dice" data-points="7">
    <input type="number" data-fx-use="ob-high" /> T6+
    <input type="number" data-fx-use="ob-low" />
</span>
```

The selectors are already relative (`closest(...)`), so one definition gives a different result in each row.

### Semantics

1. **Reference.** `data-fx-use="{id}"` names exactly one `<template>`, looked up in the field's root node (`element.getRootNode().getElementById`), the same way `list` and `form` are resolved. A field uses one template. A value with whitespace in it is reported as an error, not split into several ids.
2. **Resolution.** For each attribute `data-fx-{sel|expr|into|weight}-{target}`, the field's own attribute wins. If the field has none, the template's attribute is used. A field can therefore override one part, for example only the selector of the `#grundskada…` rows, and still share the rest.
3. **Not shareable.** `data-fx-offset-{target}` is per-field state and is only ever read from the field. If an offset is found on a template, `pack/checks.ts` reports it as an error.
4. **Templates are never fields.** A `<template>` carrying formula attributes is only a definition. The engine must not compile it or write to it.
5. **Missing reference.** If a field names an id that doesn't exist or isn't a `<template>`, the engine reports a diagnostic once, and the field has no formula from the reference. Its own attributes still work.
6. **Live.** Editing a template's attributes re-evaluates every field that uses it. Changing a field's `data-fx-use` rebuilds that field's formulas from the new definition. Adding or removing a template is treated the same way.
7. **Protected.** Formulas may not write `data-fx-use`.

### Code changes

#### `@mmr/data-formula`

| File | Change |
|---|---|
| [attributes.ts](mmr/packages/data-formula/src/attributes.ts) | Add `useAttribute = "data-fx-use"` and include it in `formulaAttributePrefixes` (rule 7). Add one exported resolver, `formulaAttribute(element, name): string \| null`, that applies rules 1–3. Every reader below calls it. |
| [dom-changes.ts](mmr/packages/data-formula/src/dom-changes.ts) | `formulaHosts`: the XPath also matches `@data-fx-use` and excludes `template` elements (rule 4). `formulaPart`: recognise `data-fx-use` as a change that rebuilds all of the field's targets. |
| [dom-hook.ts](mmr/packages/data-formula/src/dom-hook.ts) | `rebuildFormula` (around line 416) reads through the resolver. The targets of a field are the union of its own and its template's targets. Keep a reverse index `template id → fields` so that a mutation on a template rebuilds exactly those fields (rule 6). |
| [numeric-edits.ts](mmr/packages/data-formula/src/numeric-edits.ts) | `into` / `weight` read through the resolver. The offset stays element-only. |
| [diagnostics.ts](mmr/packages/data-formula/src/diagnostics.ts) | Spans come from the resolved source. A diagnostic should say when the source lives on `#{id}` rather than on the field. Add the missing-reference diagnostic (rule 5). |
| [formula-sink.ts](mmr/packages/data-formula/src/formula-sink.ts) | No change; offsets are element-only. |
| `README.md`, `docs/README.md` | Document `data-fx-use` next to the attribute table. |

#### `@mmr/shared-page`

[formula-mask.ts](mmr/packages/shared-page/src/binding/formula-mask.ts) `sinks()` scans only the element's own `data-fx-expr-*`. It must also include the referenced template's targets. Otherwise templated fields' computed values get replicated between peers, which causes the op storms the mask exists to prevent. Template attribute changes are authored content and keep replicating as today.

#### `@mmr/data-formula-browser-editor`

[host/attributes.ts](mmr/packages/data-formula-browser-editor/src/host/attributes.ts): `formulaProperties` and `readFormula` read through the resolver. `writeFormula` keeps writing to the field, so an edit made from one field becomes an override for that field only and never changes the other rows. The formula card should show that a formula is inherited from `#{id}` and offer "reset to definition", which removes the field's overriding attributes. Editing the shared definition itself is out of scope for the first version.

#### Site build and checks

| File | Change |
|---|---|
| [pack/checks.ts](pack/checks.ts) | The selector/expression pairing check and `checkFormula` run on the resolved attributes of every field. New errors: a reference to a missing or non-`<template>` id, a `data-fx-use` with more than one id, an offset on a template, and a `<template>` with formula attributes outside `000 formler.html`. New warning: a template that no field references. Templates are excluded from the field loop. |
| [character-sheet-content.ts](src/samples/docs/rpg/character-sheet-content.ts) `markDerived` | `input[data-fx-expr-value]` misses templated fields. Select by the resolved expression instead. |
| [pack/sheets.ts](pack/sheets.ts) | No change. `000 formler.html` sorts first, and resolution is by id anyway. |

### Steps

B1. Resolver and its tests: own attribute wins, fallback to template, offset never inherited, missing id → `null`, several ids → error.
   → verify: unit tests in `mmr/packages/data-formula/test`.
B2. Engine discovery and compilation through the resolver. Templates are excluded as fields.
   → verify: a test with two rows sharing one template, where each row computes from its own `data-points` and the template element is never written.
B3. Liveness: template mutation, `data-fx-use` change, template added or removed, missing-reference diagnostic.
   → verify: `dom-hook.test.ts` / `monitor.test.ts` cases for each.
B4. Per-field independence: an edit on one row becomes an offset or `into` write on that row only. A field-level override beats the template.
   → verify: `write-policy.test.ts` (rule 7) and an edit test across two rows.
B5. `shared-page` formula mask resolves templated sinks.
   → verify: `formula-mask.test.ts` and `dom-binding.test.ts` cases where a templated output is not replicated.
B6. Browser editor reads resolved formulas and writes overrides.
   → verify: `session.test.ts` / `overlay.test.ts`.
B7. `pack/checks.ts` and `markDerived`.
   → verify: `pack/checks.test.ts` and the character-sheet content tests.
B8. Migrate the samples into `000 formler.html` per game: Eon-V `.ob-dice` first (two templates replace the attributes on 368 inputs), then Eon-III, then the `attribute + expertise` rows.
   → verify: `npm run build`, `npm run test:sheets`, and a diff of computed values before and after on each sheet (same inputs → same outputs).
B9. EPUB: check that a book with `<template>` definitions still packs and validates. Foliate blocks scripts, so it shows no computed values either way. The change must not make that worse.
   → verify: pack an Eon-V EPUB and review it as described in the EPUB-readers notes.

## Open questions

1. **Names.** Are the Part A names acceptable, in particular `fx` as the namespace and `sel` / `expr` as the abbreviations?
2. **Editing the definition from the editor.** This would affect every row. It is left out of the first version.
