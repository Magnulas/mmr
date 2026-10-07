# Questions and review items for the owner

Written during the unattended implementation run of 2026-10-07 (UH-N2, REQ-DOC-P10, DOC-N1, ED-N1, ED-N3). Each item is a decision taken without you, or something only you can check. Delete the file once everything is settled.

## UH-N2 — `invalidate` and `beforeApply` (dom-undo-history)

1. **`beforeApply` returning `false` drops the entry.** The plan said only "a pre-apply veto". I chose drop-and-return-false over keep-and-return-false, since a kept stale entry would leave Ctrl+Z dead for good. If you wanted "ask the user first" semantics, the entry should stay; say so and I will change it.
2. **`invalidate` drops whole entries,** including the open gesture's edits when they touch a matched node. Entries recorded *after* a dropped one stay, so a later undo can still replay approximately (`diverged`) when it depended on the dropped entry's state. This is what the plan scoped; a stricter "drop everything newer too" is a one-line change if you prefer it.

## REQ-DOC-P10 — sharing invalidates (document)

3. **Only nodes a peer patch removed from the synced root invalidate** (and their subtrees). A peer changing an attribute or text on a node one of your entries also touches does *not* invalidate it: your undo then overwrites the peer's value, as before. Widening this to attribute and text targets is possible but changes who wins a concurrent edit; your call.
4. **Browser tests were not run.** `npm run test:browser` in `mmr/` (Playwright: Chromium, Firefox, WebKit) covers `test/browser/sharing-undo.test.ts`, which this change touches indirectly. The jsdom suites and typecheck pass.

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
