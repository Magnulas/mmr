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

5. **UH-B11 (settled 2026-10-08):** you chose to discard the rest of an invalidated open entry only inside `beginChange` / `endChange` or `transaction`; plain gestures go on recording. Implemented with UH-T5's tests.
6. **UH-A6 (settled 2026-10-08):** you kept `beforeApply`. UH-P4 is done with it: a vetoed entry is dropped and the same undo/redo goes on to the entry behind, so one keypress is one visible undo.
7. **UH-P5 (done 2026-10-08):** `UndoableAction` takes an optional `nodes`, and `formStateRecorder` passes its control (the radio group for a radio), so `invalidate` now drops a form-state entry whose control a peer removed.

## DOC-N1 — schema version and migrations (document, site)

8. **Where the stamp is written.** The plan said "`cloneWithState` sets it in the copy". I write it once into the *live* page's `application/mmr+json` at boot instead (`declareSchema`, after the fingerprint, before the features start), because dom-shared-page serializes the document itself and would have missed a copy-side stamp; every save path copies the head, so all of them carry it. A page without a config script gets one (`{"schema":0}`). Check that this is acceptable for pages that never declared a config.
9. **`CURRENT_SCHEMA` is 0 and `MIGRATIONS` is empty,** as agreed: the mechanism only. The first real markup change adds `MIGRATIONS[0]`.
10. **The site's `build-samples` and `dev` scripts now run `tsx --conditions=source`,** since `character-sheet-document.ts` imports `CURRENT_SCHEMA` from `@mmr/document/migrations` and `tsx` otherwise resolves to a `dist/` that does not exist. `validate` already did this. The three sample sheets were rebuilt and now declare `"schema":0`.
11. **A never-saved file's stored edits** are keyed by a fingerprint of the page; a migration (none yet) changes that fingerprint, so edits a browser kept for an *unsaved* old-schema file would not be offered after a migration. Saved files carry a revision and are unaffected. Acceptable, I think; flagging it.
12. **`lib/` is not rebuilt yet** (`pack/build-lib.ts`); I rebuild it once at the end of the run so the bundles reflect every change.

## ED-N1 and ED-N3 — completion, signature help, hover docs (formula-editor)

13. **One commit for both features.** The signature help and the hover docs are built on the completion module (the builtins with their signatures and docs arrive once per window), so splitting them would have meant two half-features; the plan's dependency ED-N1 → ED-N3 is honoured in order within it.
14. **Protocol version 4 → 5:** `welcome.builtins` carries `{ name, signature?, doc? }` objects instead of names, plus `ids`; `analysis.bindings[i].properties` is new. A cached old window bundle gets "reload the page", as the protocol intends. `lib/` must be rebuilt for the two bundles to agree (item 12).
15. **Which properties `alias.` completes to (done 2026-10-08, ED-A6):** `FormulaEngine` takes an optional `readableProperties`, which `editorEngine` fills from data-formula's list. `alias.` now offers each readable name an element has, each `dataset` key, and each other attribute an expression can name; without the member it keeps the old short list.
16. **Hover docs** are shown as the textarea's native tooltip (`title`), set from a hit test (`elementsFromPoint`) on each pointer move. jsdom has no hit testing, so the jsdom suite tests only the tooltip's text; since ED-T9 a real-browser test hovers a builtin, but please hover an alias once.
17. **The page's ids are sent once**, when the window opens, as the plan said; ids added to the page later are not offered until the window is opened again.

## Reviews after the features (formula-editor, @mmr/document)

The review skill ran on both packages. I resolved every defect it found in the new code the same day (ED-B14 to B21, R8, R9, T6 to T8, T10; DOC-B16 to B19, R8, SEC4, T12 to T15, P11, P13, O3), each as its own commit after the review's commit, so the descriptions are in git history. What remains in the review files is yours:

18. **formula-editor** (`mmr/packages/data-formula-browser-editor/`): ED-A6, P9 to P11, O6 and O7 were done on 2026-10-08; ED-N11/N12 (hover shows an alias's matches; completing classes and `@property`) are new features. **Check by hand (ED-P11):** with NVDA or VoiceOver, open the completion list ("2 suggestions" is announced, each option says its kind), and move the caret between a call's arguments (the signature is read out once per parameter, not on every move). Also, `#` now leaves out ids inside an element that carries **all** of `pageUiAttributes`, not any one of them, since `data-undo-ignore` alone can mark sheet content.
19. **@mmr/document** (`mmr/`): DOC-P12 (settled 2026-10-08: waits for SP-N3 or a later decision), DOC-A10 and DOC-A11 (both conditional on the first migration: scoping shared rooms by schema, and the contract a migration must keep inside a synced root).
20. **One editor test is flaky under load.** `test/editor-window.test.ts` "marks the window's title while anything is not applied" failed twice when the whole root suite ran while other agents were also running tests, and passed on every run alone (and under the root runner alone). Pre-existing timing sensitivity in `settle()`, I believe; if it recurs for you, lengthening `settle()` in that test is the first thing to try.
21. **The Storybook story now passes `schema: CURRENT_SCHEMA`** to `bootDocument` (`stories/rpg.stories.ts`), since it boots a built sheet's body with a hand-made config and would otherwise count the canvas as schema 0 once a migration exists (DOC-B18).

## SVG editor plan (2026-10-17)

22. **How should `nameOf` name an element?** `nameOf` (`mmr/packages/web-components/src/components/svg-painter/svg-painter.ts:2016`) names an element for announcements, the status line and the help. It reads a `<title>` child first, then `aria-label`, then `data-name`, then the element's text, then its kind. [SVG-EDITOR-PLAN.md](SVG-EDITOR-PLAN.md) leaves it alone: the tree labels rows by tag name and `#id`, and nothing new reads `<title>`. You said the painter should not read anything outside itself to decide its content. Should `nameOf` keep what it reads, or name an element by its kind and `id` only? `data-name` is not well-known SVG either.
**Answer (2026-10-17):** `<title>` (the one inside the element, not the page's) and `aria-label` name an element. `data-name` is dropped. SVG has no `name` attribute. The plan now has SVG-B3, which makes `nameOf` follow SVG-AAM (`aria-labelledby`, then `aria-label`, then `<title>`) and removes `data-name`. The tree is labelled by `nameOf`, and its rename writes `aria-label` when the element has one, otherwise the `<title>` child.

## Unattended run of 2026-10-19 (DS-N2, DF-N1, DF-N2, ED-N11 to ED-N15, ED-N2, ED-N5)

Asked and answered before you left: one commit per feature; ED-N5 as an "explain" trace through `evaluateTrace`; ED-A9 and DOC-A13 resolved with DS-N2; ED-N13's first version (hold back every outgoing change while the editor is open). Decisions taken alone after that:

23. **DS-A5 removed with DS-N2.** It asked for the same `sourceName` export (it was `Obsoleted by: DS-N2`), so it is resolved by that commit, not left open.
24. **DF-N1: FILTER and MAP return a list even for a single value** (`filter p 'a'` is `['a']`, `map f 1` is `[f 1]`), as `elements()` reads a scalar as a one-element list. Nothing is unwrapped, so `length (filter …)` always counts.
25. **DF-N2: `PRODUCT` of no numbers is 1,** the empty product, as `SUM` of none is 0. Excel answers 0; the item suggested `over_numbers`, which would answer NaN. I used `numbers_in` directly, which reports strict-mode skipping the same way. Say if you want Excel's 0 or NaN.
26. **DF-N2: `TRUNC(x)` takes no `digits`,** unlike Excel's `TRUNC(x, digits?)`; `ROUND(x, digits)` covers decimals. `SQRT` of a negative is NaN, as `^ 0.5` is.
27. **The document's item-less `mmr/8-NEW-FEATURES.md` was kept.** `review-items.py remove . DOC-A13` deletes every review file left without items, and that one had none before (only the notes on the planned DOC-N features); I restored it rather than lose the notes. The helper's rule may want an exception for such files.
28. **ED-N14: a source name `sourceName` refuses (`from(1a)`) is left uncoloured,** rather than coloured as a source; the planner's error underlines it anyway. An unclosed `from(` still colours the name begun in it.
29. **ED-N14: `?` after an alias is coloured as `!` is** (`t-bang`); before, only `!` was.
30. **ED-N12: `.` and `@` complete only with the caret at the end of a CSS query.** In JSONPath and XPath both are the language's own; `@` completes the path's root only (nothing after `@dataset.`, whose keys the window does not know). Classes are capped at 2000 (`MAX_CLASSES`), as ids are. Protocol 7 → 8.
31. **ED-N2 (pick a selector), the commit names it by its plan row.** The commit guards accept only IDs that have a review-file section, and ED-N2 is only in `md/NEW-FEATURES-PLAN.md`. Design choices: four candidates at most, ordered by kind (id, compound, `closest(scope) compound`, `[name="…"]`, `:nth-child` path) and by length within one; a compound alone is offered only when it is unique, so `span` may come before `closest(...)`; the alias is the engine's, with every character an expression name cannot hold turned into `_` and a number added when the card binds it already. A press (not the click) picks, so the page sees neither; the following click is swallowed for up to a second. Protocol 8 → 9. **Check by hand:** pick in a real sheet, a checkbox and a grid cell, from the popup window (the page window must take the press; Escape needs it focused).
32. **ED-N5 (step evaluation) is the explain trace you chose, and only that.** No inline hints over the text and no "evaluate selection" fallback: an engine without `trace` explains nothing. The list is in source order, outer first, indented by nesting (data-formula records steps in the order evaluation finished them, inner first), duplicate spans kept once, at most 200 steps (the last 200, so the whole expression stays), each text cut at 60 characters. It shows only while the text on screen is the one analysed. The explain flag lives in the card and on the host's target; a reopened window starts with it off. Protocol 9 → 10. **Check by hand:** whether the list is readable for a long formula, or wants to fold.
33. **ED-N13, how the hold works.** dom-shared-page's transports now exchange a second `Y.Doc` (the "wire") that the session's `doc` is relayed to; `holdOutgoing()` buffers what `doc` records instead of relaying it, and the last `release()` sends it merged. So the local page, its formulas and its undo work as before, peers' changes arrive, and a peer that joins meanwhile is answered with what was sent, never with what is held. Costs: a second copy of the document in memory, and `stats()` still counts held updates as sent. Presence (carets, selection) keeps going out while held; say if it should be held too.
34. **ED-N13, what is left (the item is now `(rest)`).** "The editor loads the elements the edited formulas affect" is not built: the page itself shows them (only the outgoing side is held), but the editor's mirror shows only what a formula reads and the host it writes, and showing the fields downstream needs the formulas that read the host, which is ED-N4's scan. Your TODO (hold back only what the edited formulas reach) is untouched.
35. **ED-N13, the conflict view.** A card whose formula a peer (or an undo) changed shows the page's text for each part that differs from its own, beside Use the page's / Keep mine. "Before closing" is not enforced: the editor window's close is never blocked by design (`pagehide`, not `beforeunload`), so a conflicted card is left unwritten on close, as before. Say if closing should ask.
36. **ED-N13, which sessions.** The hold covers every share context's session (`running.get("sharing").sessions`), asked again at each opening since Restore restarts sharing; a session that joins after the window opened is held too; one that failed to join is skipped. **Check by hand:** two browsers in one room, open the editor in one, apply a formula, check the other sees nothing until the editor window is closed, and that edits from the other arrive meanwhile.

## Feature run of 2026-10-20 (UH-N1, UH-N4, UH-N6, UH-N7, UH-N8, ED-N13, SP-N4, SP-N5, DOC-N5)

Asked and answered before the run: SP-N4 and SP-N5 are dom-shared-page's review-file splits, not the plan's rows 74 and 31; UH-N6 and UH-N7 are new packages; ED-N13 gets a plan for the selective hold, not a build; one commit per feature. Decisions taken alone after that:

37. **"IH-N4" was read as UH-N4** (the dev diagnostics hook); no `IH` prefix exists.
38. **Five new packages have no `review.json`:** `@mmr/undo-tree`, `@mmr/undo-persistence`, `@mmr/sdp-code`, `@mmr/html-sanitize` and `@mmr/fractional-key`. A package joins the review toolkit only with a prefix, and choosing one is yours. Each is registered in the site's workspaces and builds and tests with the rest; none is a git subtree.
39. **UH-N4: `drop` counts what is left after masking, with `label` null,** so a change made with nothing open shows up instead of vanishing; `commit` is reported before any `coalesce` merge.
40. **UH-N1: `checkpoint()` closes the open entry and reopens the gesture,** so what the interaction does after the checkpoint lands in the next entry. A checkpoint taken while a change or transaction is in flight marks the history before that change. The entry a checkpoint marks is never merged into by `coalesce`.
41. **UH-N6 needed hooks in dom-undo-history itself:** a `branched` event handing out the discarded redo side as an opaque `Branch`, `restoreBranch(branch)` and `reaches(checkpoint)`. `UndoTree` keeps 10 branches by default (`maxBranches`). An edit that discards a branch is never merged by `coalesce`.
42. **UH-N7 loses more than the plan's note said:** an entry holding a pushed action (form state, `perform`) is not saved, and every entry beyond it goes with it; on loading, an entry whose nodes no longer resolve is dropped the same way. Paths are resolved when loading, so no `beforeApply` refusal is needed. A saved history writes its markup and attribute values into the page as they are: load only what the page saved itself.
43. **SP-N4: `fnv1a32` moved to a new `@mmr/common/hash`,** not into `@mmr/sdp-code` as the item suggested, since dom-shared-page's file format and presence and the document's persistence hash with it too. `@mmr/dom-shared-page/util` and `@mmr/dom-shared-page/codec` re-export what moved.
44. **SP-N5: the reserved names stayed dom-shared-page's.** `@mmr/html-sanitize` takes reserved names as an option (`reserved`), and dom-shared-page's `binding/sanitize.ts` passes its own to the floor and every policy, a host's own included. The new package's permissive policy is `trustedPolicy` (`TRUSTED_OPTIONS`); dom-shared-page keeps `trustedRoomPolicy` and `resolvePolicy`.
45. **ED-N13's plan recommends holding every formula attribute while the editor is open,** not only the hosts it wrote, so the editor needs no new hook. Say whether to build it, and with which scope.
    **Answer (2026-10-20):** build it, holding every formula attribute. Built in `mmr` `5ede1747`: `holdOutgoing({ attributes })` in dom-shared-page, the selector, expression and offset attributes (`data-fx-sel-*`, `data-fx-expr-*`, `data-fx-offset-*`) from `holdWhileEditing`. A field added while the editor is open reaches peers without its formula until the window closes. **Check by hand** (replaces 36's): two browsers in one room, open the editor in one and apply a formula; the other sees the text edits and other changes at once, and the new formula only once the editor window is closed.
46. **DOC-N5 keeps 3 copies (`EARLIER_VERSIONS`).** Discard forgets only the copy the notice offered: an older one stays and is offered on a later visit. Restore keeps the page's own unsaved edits as an earlier version. The notice names how many earlier versions there are; the `?` help's "Restore an earlier version…" lists them by time. **Check by hand:** edit a sheet and close it twice without answering the offer, then open it: the notice says one earlier version is kept, and `?` restores it.
47. **Review files left without items were deleted by `review-items.py remove`:** `mmr/1-BUGS.md`, `mmr/4-TEST-COVERAGE.md` and dom-shared-page's `8-NEW-FEATURES.md`. The coverage file also held the 2026-10-10 review's test run and coverage table; restore it with `git -C mmr show e708e21b^:4-TEST-COVERAGE.md` if you want to keep that record.
48. **Stale references noticed, not changed (outside this run):** `mmr/3-SECURITY-ISSUES.md` cites `src/boot.ts:161` and `mmr/5-ARCHITECTURE-IMPROVEMENTS.md` cites `src/boot.ts:159`, neither of which is the line described; `md/REVIEW-OVERVIEW.dot` still lists DOC-T25 (rest) and points DOC-O4 at `mmr/7-OPTIMIZATION.md:5`.
