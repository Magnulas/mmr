# 8-NEW-FEATURES — @mmr/site

Review of 2026-10-31. Since the last review (2026-10-24, 06d6bc2) the Eon sheets embed a symbol library built by pack/symbols.ts (503d8ea), the submodule update e9ac7f0 moved the favicon and the Helmgast images under samples/docs/rpg/assets/, the sheets' layout and fragments were fixed (ccca324), the sheets' formulas moved to Power Fx (ce3506b), and the submodule was updated several times. SITE-N1 was recorded by the review of @mmr/data-formula on 2026-10-31 and stays open: sharedDefinitions and markDerived's `computes` are unchanged. Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`.

### SITE-N1. markDerived decides which fields a formula computes from the expression attribute alone, with its own lookup of shared definitions — Low
- **Where:** src/samples/docs/rpg/character-sheet-content.ts:75-81, src/samples/docs/rpg/character-sheet-content.ts:163-166
- **What:** `sharedDefinitions` collects each `<template>`'s `data-fx-expr-*` targets across the fragments. `markDerived`'s `computes` then counts a field as derived when it has `data-fx-expr-{target}` itself or its `data-fx-use` names a template with it. The monitor runs a formula only when both the selector and the expression, its own or the definition's, are present and non-empty (`formulaProperties`, mmr/packages/data-formula/src/attributes.ts:77-81). So a field with an expression and no selector, or with an empty expression such as a computed part made in the text editor, gets the `rpg-derived` class, `aria-readonly` and `tabindex=-1`, although nothing computes it.
- **Fix:** Apply markDerived after the fragments are joined into one fragment, so that `formulaDefinition` finds the templates by id. Then use `formulaProperties(field).some(t => t === "checked" || t === "value")` and delete sharedDefinitions.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
