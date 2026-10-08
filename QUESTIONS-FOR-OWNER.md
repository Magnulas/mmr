# Questions and review items for the owner

Written during the unattended implementation run of 2026-10-07 (UH-N2, REQ-DOC-P10, DOC-N1, ED-N1, ED-N3). Each item is a decision taken without you, or something only you can check. Delete the file once everything is settled.

## UH-N2 — `invalidate` and `beforeApply` (dom-undo-history)

1. **`beforeApply` returning `false` drops the entry.** The plan said only "a pre-apply veto". I chose drop-and-return-false over keep-and-return-false, since a kept stale entry would leave Ctrl+Z dead for good. If you wanted "ask the user first" semantics, the entry should stay; say so and I will change it.
2. **`invalidate` drops whole entries,** including the open gesture's edits when they touch a matched node. Entries recorded *after* a dropped one stay, so a later undo can still replay approximately (`diverged`) when it depended on the dropped entry's state. This is what the plan scoped; a stricter "drop everything newer too" is a one-line change if you prefer it.

## REQ-DOC-P10 — sharing invalidates (document)

3. **Only nodes a peer patch removed from the synced root invalidate** (and their subtrees). A peer changing an attribute or text on a node one of your entries also touches does *not* invalidate it: your undo then overwrites the peer's value, as before. Widening this to attribute and text targets is possible but changes who wins a concurrent edit; your call.
**Answer:** If we have a undo, which touches a value/attribute applied by another peer, we should not undo that value. we might have the following scenario though:
- Peer 1 applies change A to C
- Peer 2 applies change B to C
- Peer 1 performs an undo of change A - nothing should happen
- Peer 2 peforms an undo, change B is undone to C - this would put the element back in to the state change A left it in, even though Peer 1 back tracked through it. But this is intended, Peer 2 has assumed ownership of that attribute by editing it. 

* This implies we need to track which user owns a entity that has been changed. Ownership should be tracked when appplying changes, so that ownership can be handed back to other peers, ex:

- Peer 1 applies change A to C - assuming ownership over C
- Peer 2 applies change B to C - assuming ownership over C
- Peer 2 performs an undo of change B - Putting C back into the state change A left it in and the ownership is retunred to Peer 1
- Peer 1 peforms an undo, change A is undone to C - Peer 1 gives up ownership of this item and C is tracked as having no owner.

* On a redo step, when applying a change, the peer would assume ownership again if it edits aj item.

* Simulatinous edits would also have to be handled of course and resvoled so they are applied in the same order on both sides of the peers. 

**Plan (2026-10-08):** [UNDO-OWNERSHIP-PLAN.md](UNDO-OWNERSHIP-PLAN.md). Owner stacks for registers (attributes, form registers) in the Y document with a veto at replay time through `beforeApply`; text merged by character undone the way Yjs does it, by a `Y.UndoManager` scoped to the text types and paired with the DOM history's entries. It also compares the approach with Yjs's own undo manager. Its "Decisions taken" section lists the defaults to confirm or overrule before it is built.


## dom-undo-history review (after UH-N2)

The review skill produced `mmr/packages/dom-undo-history/{1,2,4,5,6,7,8}-*.md` and `REVIEW-OVERVIEW.dot`. I resolved UH-B5 to B10 and T6 (defects in my own `invalidate` / `beforeApply` code) the same day; the rest waits for you:

5. **UH-B11 (Owner):** when a peer patch invalidates the *open* entry in the middle of an announced change (`beginChange` … `endChange`), the rest of that interaction is still recorded and committed as a partial entry, so Ctrl+Z can leave a drop's placeholder behind. The review's fix is to discard the rest of the interaction too. Decide whether that rule applies to every open entry or only inside `beginChange` / `transaction`; UH-T5 (its tests) waits on that.
6. **UH-A6 (Owner):** nothing in this repo uses `beforeApply`. The review suggests removing it (which also drops UH-P4). I kept it because the plan asked for it; say if you would rather have it gone.
7. **UH-P5:** pushed actions (and so every `formStateRecorder` entry) touch no nodes, so `invalidate` can never drop them. A `nodes` hint on `UndoableAction` would fix it; not done, since it widens the API.

## DOC-N1 — schema version and migrations (document, site)

8. **Where the stamp is written.** The plan said "`cloneWithState` sets it in the copy". I write it once into the *live* page's `application/mmr+json` at boot instead (`declareSchema`, after the fingerprint, before the features start), because shared-page serializes the document itself and would have missed a copy-side stamp; every save path copies the head, so all of them carry it. A page without a config script gets one (`{"schema":0}`). Check that this is acceptable for pages that never declared a config.
9. **`CURRENT_SCHEMA` is 0 and `MIGRATIONS` is empty,** as agreed: the mechanism only. The first real markup change adds `MIGRATIONS[0]`.
10. **The site's `build-samples` and `dev` scripts now run `tsx --conditions=source`,** since `character-sheet-document.ts` imports `CURRENT_SCHEMA` from `@mmr/document/migrations` and `tsx` otherwise resolves to a `dist/` that does not exist. `validate` already did this. The three sample sheets were rebuilt and now declare `"schema":0`.
11. **A never-saved file's stored edits** are keyed by a fingerprint of the page; a migration (none yet) changes that fingerprint, so edits a browser kept for an *unsaved* old-schema file would not be offered after a migration. Saved files carry a revision and are unaffected. Acceptable, I think; flagging it.
12. **`lib/` is not rebuilt yet** (`pack/build-lib.ts`); I rebuild it once at the end of the run so the bundles reflect every change.

## ED-N1 and ED-N3 — completion, signature help, hover docs (formula-editor)

13. **One commit for both features.** The signature help and the hover docs are built on the completion module (the builtins with their signatures and docs arrive once per window), so splitting them would have meant two half-features; the plan's dependency ED-N1 → ED-N3 is honoured in order within it.
14. **Protocol version 4 → 5:** `welcome.builtins` carries `{ name, signature?, doc? }` objects instead of names, plus `ids`; `analysis.bindings[i].properties` is new. A cached old window bundle gets "reload the page", as the protocol intends. `lib/` must be rebuilt for the two bundles to agree (item 12).
15. **Which properties `alias.` completes to** is an approximation made on the host: `checked` for a checkbox or radio, else `value` when the element has one, always `textContent`, and `dataset.<key>` for each `data-*` attribute, sampled over the first 20 matches. The engine's own readable-property list (`readableProperties()` in data-formula) is not consulted, since the editor does not import the engine; say if you would rather the engine supplied the list through `FormulaEngine`.
16. **Hover docs** are shown as the textarea's native tooltip (`title`), set from a hit test (`elementsFromPoint`) on each pointer move. jsdom has no hit testing, so only the text of the tooltip is tested; please hover a builtin and an alias in a real browser once.
17. **The page's ids are sent once**, when the window opens, as the plan said; ids added to the page later are not offered until the window is opened again.

## Reviews after the features (formula-editor, @mmr/document)

The review skill ran on both packages. I resolved every defect it found in the new code the same day (ED-B14 to B21, R8, R9, T6 to T8, T10; DOC-B16 to B19, R8, SEC4, T12 to T15, P11, P13, O3), each as its own commit after the review's commit, so the descriptions are in git history. What remains in the review files is yours:

18. **formula-editor** (`mmr/packages/data-formula-browser-editor/`): ED-A6 (take the readable-property list from the engine through `FormulaEngine` instead of the host's approximation, see item 15), ED-P9 (Ctrl+Space to open the list), ED-P10 (`welcome.ids` without duplicates and without the app's own UI ids), ED-P11 (the listbox for assistive technology), ED-O6/O7 (redraw costs on arrow keys), ED-T9 (a real-browser test of the caret position), ED-N11/N12 (hover shows an alias's matches; completing classes and `@property`).
19. **@mmr/document** (`mmr/`): DOC-P12 (a peer changing a value your undo entry holds: Ctrl+Z overwrites it; your decision between dropping the entry, replaying over the peer's value, or waiting for SP-N3), DOC-A10 and DOC-A11 (both conditional on the first migration: scoping shared rooms by schema, and the contract a migration must keep inside a synced root).
20. **One editor test is flaky under load.** `test/editor-window.test.ts` "marks the window's title while anything is not applied" failed twice when the whole root suite ran while other agents were also running tests, and passed on every run alone (and under the root runner alone). Pre-existing timing sensitivity in `settle()`, I believe; if it recurs for you, lengthening `settle()` in that test is the first thing to try.
21. **The Storybook story now passes `schema: CURRENT_SCHEMA`** to `bootDocument` (`stories/rpg.stories.ts`), since it boots a built sheet's body with a hand-made config and would otherwise count the canvas as schema 0 once a migration exists (DOC-B18).
