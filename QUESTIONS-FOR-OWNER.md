# Questions and review items for the owner

Written during the unattended implementation run of 2026-10-07 (UH-N2, REQ-DOC-P10, DOC-N1, ED-N1, ED-N3). Each item is a decision taken without you, or something only you can check. Delete the file once everything is settled.

## UH-N2 — `invalidate` and `beforeApply` (dom-undo-history)

1. **`beforeApply` returning `false` drops the entry.** The plan said only "a pre-apply veto". I chose drop-and-return-false over keep-and-return-false, since a kept stale entry would leave Ctrl+Z dead for good. If you wanted "ask the user first" semantics, the entry should stay; say so and I will change it.
2. **`invalidate` drops whole entries,** including the open gesture's edits when they touch a matched node. Entries recorded *after* a dropped one stay, so a later undo can still replay approximately (`diverged`) when it depended on the dropped entry's state. This is what the plan scoped; a stricter "drop everything newer too" is a one-line change if you prefer it.

## REQ-DOC-P10 — sharing invalidates (document)

3. **Only nodes a peer patch removed from the synced root invalidate** (and their subtrees). A peer changing an attribute or text on a node one of your entries also touches does *not* invalidate it: your undo then overwrites the peer's value, as before. Widening this to attribute and text targets is possible but changes who wins a concurrent edit; your call.
4. **Browser tests were not run.** `npm run test:browser` in `mmr/` (Playwright: Chromium, Firefox, WebKit) covers `test/browser/sharing-undo.test.ts`, which this change touches indirectly. The jsdom suites (1605 tests) and typecheck pass.
