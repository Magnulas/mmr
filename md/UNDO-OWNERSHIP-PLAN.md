# Ownership-aware undo while sharing (REQ-DOC-P10 follow-up, resolves DOC-P12)

Plan written 2026-10-08 from the owner's answer to QUESTIONS-FOR-OWNER.md item 3, revised the same day after comparing it with Yjs's own undo manager. It replaces the open decision in DOC-P12 (`mmr/6-PACKAGE-IMPROVEMENTS.md`): an undo must not take back a value another peer has since written. The owner's rule, restated:

- A value has an **owner**: the peer who wrote it last. Editing a value makes you its owner.
- Your undo of a change to a value **does nothing** when someone else owns it now.
- Your undo of a change to a value you own **hands ownership back** to whoever owned it before you.
- Undoing your own first change leaves the value **with no owner**.
- A redo is an edit: it makes you the owner again.
- Concurrent edits must end with the same value and the same owner on every peer.

The owner's second decision: **text merged by character is undone the way Yjs does it**, provided it fits the rest of the plan. It does (see "Merged text" below): text has no owner, and an undo takes back only your own characters.

Today (REQ-DOC-P10, `mmr/src/features/sharing/sharing.ts` `applyPeerPatch`) only a peer *removing* a node drops the entries on it; a peer *changing* a value leaves the entry in place, and Ctrl+Z overwrites the peer's value.

## Compared with Yjs's undo manager

Checked against the installed Yjs 13.6.33 (`node_modules/yjs/src/structs/Item.js` `redoItem`, `src/utils/UndoManager.js` `popStackItem`).

| | `Y.UndoManager` | This plan |
|---|---|---|
| A register (attribute, form register) a peer overwrote since | Not overwritten (`ignoreRemoteMapChanges` is off by default): the key is skipped. | Not overwritten: the entry is vetoed. |
| Hand-back after the later writer undoes | None. The restore is a fresh copy written by the undoer, and the link to the original (`item.redone`) stays on the undoer's page, so the earlier writer's undo is refused for good. | The earlier writer is back on top of the owner stack and can undo. |
| An entry where some values are blocked | Replays the rest, skips the blocked keys. | Refuses the whole entry. |
| An entry where everything is blocked | Popped silently, and the next older entry is undone in the same keystroke. | Dropped and announced; nothing else is undone. |
| Text merged by character | Undo deletes only your own inserted characters and restores only your own deleted ones; a peer's typing stays. | **Adopted**: done by a `Y.UndoManager` on the text types alone, paired with the DOM history's entries. |
| Shared state it needs | None; authorship comes from the items. | An owner map in the document, travelling in the saved file. |
| What it can see | Only the Y document: no unsynced DOM, pushed actions or component gestures. | The DOM history stays in charge, with its gestures and masking; shared-page only guards and delegates. |

So the plan takes Yjs's text undo, keeps explicit owner stacks for registers because Yjs cannot hand back, and keeps the whole-entry veto and the announced drop over Yjs's partial replay and silent skip.

## Design

Two kinds of synced value, treated differently:

| Kind | Where shared-page keeps it | Undo |
|---|---|---|
| **Registers**: replicated attributes; form registers (`r:`), checkboxes (`c:`), radio groups (`g:`), single selects (`s:`), multiple selects (`m:`) | One value per key, last-writer-wins | Owner stacks and the veto |
| **Merged text**: text nodes; text-like inputs under the form model (`v:`) | `Y.Text`, merged by character | Yjs's text undo, never vetoed |

### Registers: ownership is shared state

The hand-back rule cannot be derived locally: when peer 2 undoes, peer 1 only sees a new value written by peer 2, which looks like any edit, and Yjs's item authors say who wrote the current value but not who owned it before. So ownership is a shared structure in the Y document, written in the same transactions as the values, and every peer reads the same answer.

**Owner stacks.** A `Y.Map` named `shared-page/owners` (new constant `OWNERS_NAME` in `src/constants.ts`), one key per register, each value a plain array of client ids, bottom to top: `[clientOfFirstWriter, ..., clientOfCurrentOwner]`. An empty or missing stack means "no owner": the seeded value, or one edited before this feature existed.

**Keys**, mirroring where shared-page keeps the value:

| Value | Key |
|---|---|
| A replicated attribute of an element | `a:<syncId>:<attributeName>` |
| A form register the form model owns (`formModelOwns`) | the form model's own key (`r:`, `c:`, `g:`, `s:`, `m:`) |

The granularity is the value, not the element: two peers editing different attributes of one element do not block each other.

**Transitions**, applied by the writing page in the same transaction as the value write:

| Local write to key `k` | Stack change |
|---|---|
| An edit (the local pipeline's flush, the form model's write) | push `me` unless `me` is already on top |
| An undo replay | pop, when `me` is on top (the guard below guarantees it is) |
| A redo replay | same as an edit |

**Convergence.** The stack is a last-writer-wins register, like the value it describes. Two peers writing the same key at the same moment lose one side on both the value and the stack, and Yjs picks the same winner for both keys (the same client ordering rule decides both), so value and owner agree everywhere.

**Collection.** The store implements `SideStore` (`src/binding/side-store.ts`), so the collapser deletes the stacks of nodes that are gone, the way it collects form keys. `populate`, `applyTo` and `adopt` do nothing: a stack is created by the first edit.

**Persistence.** The stacks live in the document state and so travel in the saved file. Client ids change every session (SP-N10), so a stack from an earlier session names nobody; that is harmless: the next edit pushes above it and a dead id on top blocks no one, since the guard only blocks a replay when a *different* id is on top, and nobody holds the entries that would replay against it (the DOM history does not survive a reload either). Cap a stack at 8 entries, dropping the bottom, so it cannot grow with a long session.

### Registers: the guard is a veto at replay time

An entry is judged when it is about to replay, through dom-undo-history's `beforeApply` (UH-N2), not when the peer's change arrives: the owner's scenario 2 needs peer 1 to undo change A *after* peer 2 handed C back, so the entry must survive the peer's edit.

Rule: an undo is allowed when, for every register the entry touches, the key's stack is empty or `me` is on top. A redo is allowed when every key's stack is still exactly as this page's undo of that entry left it: the store remembers, per key, the stack it wrote when it popped, and drops that memory once the entry leaves the redo side. Without this, the hand-back would block the undoer's own redo, since the previous owner is now on top. Otherwise the whole entry is vetoed and dropped (what `beforeApply` returning `false` does today), and the user is told in a notice. Merged text never blocks an entry.

Nodes a peer *removed* keep going through `invalidate` as today (P10). Moves (an element's `place`) are not owned in this plan; see decision 5.

### Merged text: Yjs's undo, paired with the DOM history

The DOM history records a text change as a whole old value and new value, so its own replay would overwrite a peer's characters. For merged text the DOM history therefore *delegates*: it skips those operations, and shared-page undoes the same edit on the `Y.Text` with a `Y.UndoManager`, which takes back only this page's characters. The change reaches the DOM through the remote applier, inside `applyRemote`, so the history does not record it.

- **One text undo manager per session** (`src/binding/text-undo.ts`), `new Y.UndoManager([], { doc, trackedOrigins: new Set([LOCAL_ORIGIN, FORM_ORIGIN]), captureTimeout: Infinity })`. Only `Y.Text`s are in its scope: each is added with `addToScope` at the moment this page first writes it (the reconciler's `applyTextDelta` site, the form model's `v:` write), inside the local transaction, so register writes in the same transaction are never in its stack items.
- **Pairing.** A DOM history entry and a Yjs stack item stand for the same edit. When the history commits an entry (new `committed` event), shared-page flushes the local pipeline (so the entry's last writes are in Y), calls `stopCapturing()`, and, when the top of the undo stack is new since the last commit, pairs it with the entry's id in a map. An entry made before the session joined, or one with no text, has no pair.
- **Delegation.** The DOM history asks `delegate(entry, ref)` for each value operation before replaying it. Shared-page answers true when the entry has a pair and the ref maps to a `t:` or `v:` key. Unpaired entries replay text in the DOM as today.
- **Replay.** Inside the bracket below, after the DOM replay: `textUndo.undo(entryId)` puts the paired stack item alone on the manager's undo stack, calls `undo()`, takes the new redo item it produced, pairs that for the redo, and puts the other stack items back; `redo` is the mirror. The manager's stacks are public arrays, so this needs no Yjs internals; a test pins the behaviour against the installed version.
- **Dropped entries.** On each history `change`, pairs whose entry ids no longer appear in `history.entries()` are removed, with their stack items, so the manager holds no more than the history.
- **Coalesced entries** (the history's `coalesce` option) would need their stack items merged (`Y.mergeDeleteSets`). The document sets no `coalesce`, so a coalesced entry is left unpaired and replays as today.

What this gives, matching Yjs: undoing your typing in a field another player typed in after you removes your characters and keeps theirs, whoever typed last. Characters you deleted come back at their place even if a peer typed around them.

### Why the replay must be bracketed

The local pipeline turns the replayed DOM changes into Y writes on a microtask, and it cannot tell an undo from an edit by looking at the values. So the sharing feature marks the replay: before it, `session.beginReplay(entry, direction)`; after it, `session.endReplay()`, which flushes the pipeline synchronously (`DirtyTracker.takeWithScope` takes the observer's records, so nothing waits for the microtask) with the owner store in pop mode for an undo, clears the mode, and then runs the text undo or redo of the entry's pair. The bracket is closed from the history's new `applied` event; from `error`, when the replay threw, it clears the mode without the text step.

## Changes by package

### 1. dom-undo-history (`mmr/packages/dom-undo-history`) — small

- `HistoryEntry` gains:
  - `id: object`, the same object for an entry for as long as it lives (the transaction it views), so a host can key data on it;
  - `values: readonly ValueRef[]`, `ValueRef = { node: Node; attribute?: string }`: each attribute operation's element and name, each text operation's node. ChildList and action operations contribute nothing. Built lazily like `nodes` in `entryOf` (`src/dom-history.ts`).
- Two events: `committed: CustomEvent<HistoryEntry>` when an entry closes onto the undo stack, and `applied: CustomEvent<{ entry, direction, diverged }>` at the end of `step` after a successful replay, next to `diverged` (kept as is). `applied` is not dispatched for a veto or a failed replay, which end in `change` and `error` as today.
- `beforeApply` becomes a public writable property, still accepted by the constructor: the document starts undo before sharing, so the sharing feature installs the guard afterwards.
- A writable `delegate?: (entry: HistoryEntry, ref: ValueRef) => boolean`: value operations it claims are skipped by `step`, in the replay and in the divergence check.
- Tests (`test/dom-undo-history.test.ts`): `id` is stable across `entries()` calls and an undo and redo; `values` lists attribute pairs and text nodes and leaves out childList and actions; `committed` fires once per closed entry, including one closed by `endChange` and by `transaction`; `applied` fires once per replay with the direction, not on a veto; a guard and a delegate installed after construction are consulted; a delegated text operation is not replayed and does not count as diverged.
- Docs: `docs/README.md` (`HistoryEntry`, Events, `beforeApply`, `delegate`).

### 2. shared-page (`mmr/packages/shared-page`) — the bulk

- `src/binding/owners.ts`: `OwnerStore implements SideStore` over `doc.getMap(OWNERS_NAME)`, with `me = doc.clientID`:
  - `touched(key)`: the transition table above, honouring the replay mode;
  - `replayable(values, direction)`: the guard rule, over the refs that map to register keys;
  - `collect(isLive)`: deletes keys whose sync id is dead; the form keys use the form model's existing parsing.
- `src/binding/text-undo.ts`: `TextUndo`, the manager, the pairing map and `close(entryId)`, `undo(entryId)`, `redo(entryId)`, `prune(liveIds)`.
- One mapping from a `ValueRef` to a key, shared by both: `readSyncId` for the node (a text node's own id, the element's id for an attribute), and `formModelOwns(element, name, mask)` to decide between the attribute key and the form key (the form kind's `keyFor`). A node with no sync id, or an attribute shared-page does not replicate (the formula mask, `data-sync-*`), has no key: it never blocks and is never delegated.
- Hook points: the `Reconciler`'s attribute writes (`attrs.set` / `attrs.delete` in `src/binding/reconcile.ts`) call `touched`; its `applyTextDelta` site calls `TextUndo`'s `addToScope`; the `FormModel`'s `kind.write` (`src/binding/form-model.ts`) does one or the other by kind. All run inside the local transaction. `DomBinding` constructs both next to the form model and lists the owner store in `sideStores`.
- `DomBinding` and `SharedPageSession` expose `replayable(entry, direction)`, `delegates(entry, ref)`, `beginReplay(entry, direction)`, `endReplay()`, `committed(entry)` and `prune(liveIds)`. `endReplay` and `committed` drain the applier first (so a pending remote batch lands before the flush, as `beforeFlush` does) and then call `pipeline.flush()`.
- `src/constants.ts`: `OWNERS_NAME = "shared-page/owners"`.
- Tests (`test/owners.test.ts` and `test/text-undo.test.ts`, with the linked-doc helpers of `test/dom-binding.test.ts`):
  - the owner's two scenarios on an attribute, end to end on two bound documents: (1) peer 1 edits, peer 2 edits, peer 1 is not replayable, peer 2 replays its undo and the value is peer 1's; (2) the same start, peer 2 undoes and the stack tops with peer 1, peer 1 undoes and the value is the original with an empty stack;
  - a redo pushes again; a redo right after a hand-back is allowed, and refused once anyone has written the value since; an edit by the owner on top does not push twice; the cap holds;
  - a concurrent edit of one attribute ends with the same value and the same stack on both sides;
  - text: two peers type into one text node and one form text input; each undo removes only the undoer's characters on both sides, and a redo puts them back; an undo of a deletion restores the characters at their place after a peer typed beside them;
  - text pairing: one stack item per committed entry; an entry with no text gets no pair; a pruned entry's stack item is gone; an entry made before the join is not delegated;
  - an input's value under the form model maps to its form key (`v:` delegated, `r:` owned), an attribute without the form model to the attribute key, an unreplicated attribute to none;
  - `collect` removes the stacks of a deleted node;
  - `endReplay` without `beginReplay`, and a replay that touches nothing, leave both stores unchanged.
- Docs: `docs/README.md` (`SharedPageSession` methods, Constants, a paragraph in Architecture beside the form model).
- Three points from shared-page's review (SP-A11, 2026-10-08), which step 2 and its tests handle:
  - **`me` is not a stable id.** Yjs gives a document a new `clientID` when a remote update advances the old one (`yjs/src/utils/Transaction.js:360-363`), which any peer can provoke by writing under this page's id. The awareness (`src/session.ts:286`) and the sync-id minter (`src/binding/dom-binding.ts:152`) keep the old one, so the page's own stacks would name an id that is no longer `me`: its own undo is vetoed, and the notice names nobody. Capture the id once at bind time (`const me = doc.clientID`, shared by the minter, the awareness and the owner store) and refuse remote structs under it rather than following Yjs's reassignment, or re-read `doc.clientID` at each write and map presence through the awareness id.
  - **The stacks are written by peers.** A peer can put anything under `shared-page/owners`: non-arrays, thousands of ids, another client's id on top of every key. `replayable` reads a stack as "no owner" unless it is an array of at most 8 non-negative integers. The veto is cooperative, as `read-only.ts` says of read-only: a hostile peer can veto every undo in the room, and can hand ownership to itself. The docs say so.
  - **The text undo looks like a peer to the applier.** `Y.UndoManager.undo()` writes with the manager as origin, which `isLocal` (`src/binding/dom-binding.ts:175`) does not list. The applier applies it to the DOM, as the plan wants, but `afterApply` (`:393-420`) also counts this page's own client as a returning writer, so while the room is empty an undo freezes the offline record and reports the page's own edits as a `concurrent-edit` conflict. Filter `clients` in `afterApply` to drop `this.doc.clientID`.
  - Tests: a peer writing under this page's client id leaves the page's own undo replayable; a malformed or oversized stack reads as no owner; a text undo in an empty room reports no conflict.

### 3. @mmr/document (`mmr/src`) — the wiring

- `SharingOptions.history` widens to `Pick<DomHistory, "ignore" | "invalidate" | "entries" | "beforeApply" | "delegate" | "addEventListener">`.
- `sharedPageHook` installs, once, and removes on disconnect:
  - `history.beforeApply`: the session for an entry is the joined one whose root contains the entry's values' nodes (several share contexts, A9); values outside every root, or under a context not joined yet, never block. `replayable` false on any session gives the notice `"<label>" was changed by another player since, so it was not undone.`, naming the peer from `session.presence` when the top client is present, and returns `false`. Otherwise `beginReplay(entry, direction)` on every involved session;
  - `history.delegate`: asks the session that holds the ref;
  - listeners on `committed` (every session's `committed`), `applied` and `error` (`endReplay`), and `change` (`prune` with the ids of `history.entries()`).
- `applyPeerPatch` is unchanged.
- Tests (`mmr/test/sharing.test.ts`, mocked `join` as the P10 tests do): the guard vetoes with a notice when the session says so and the entry is dropped; it brackets a permitted replay with begin and end, end also after a replay that threw; delegation is asked of the right session; an entry on a root whose join failed replays without a guard; everything comes off on disconnect.
- Docs: `mmr/docs/README.md` Sharing section, `mmr/README.md` conventions list (one line beside the P10 line), DOC-P12 marked resolved in `mmr/6-PACKAGE-IMPROVEMENTS.md`.

### 4. Site

- `pack/build-lib.ts` rebuild of `lib/` at the end, as always after a package change (QUESTIONS item 12).
- `NEW-FEATURES-PLAN.md`: the SP-N3 bullet under "Decisions that block more than one feature" notes that SP-N3 is now partly built for text (a `Y.UndoManager` scoped to the text types), and that a full `Y.UndoManager` would lose the hand-back the owner stacks give registers.
- `UNRESOLVED.md`: nothing to add; DOC-P12 closes.

## Order and verification

```
1. dom-undo-history: id, values, committed, applied, writable beforeApply, delegate
                                   → verify: package tests pass; the new tests cover each
2. shared-page: OwnerStore         → verify: owners.test.ts scenarios 1 and 2 pass on two linked docs
3. shared-page: TextUndo           → verify: text-undo.test.ts passes; existing form-model and dom-binding tests unchanged
4. @mmr/document: guard, delegate, bracket in sharedPageHook
                                   → verify: sharing.test.ts guard tests; root suite green
5. docs, DOC-P12 resolved, plan bullet, lib/ rebuilt
                                   → verify: npm run validate; git status clean after commits
```

Commits: one per step in the `mmr` submodule (steps 1 to 4), then the site repo (step 5), as the unattended runs do.

## Decisions taken, unless the owner says otherwise

1. **Granularity is the value** (an attribute, a form value, a text), not the element. Two peers on different attributes of one element do not block each other.
2. **A vetoed entry is dropped and announced.** Keeping it would leave Ctrl+Z dead on it or make the stack non-chronological (undoing older entries under it is selective undo, UH-N6's territory). Yjs instead skips it silently and undoes the next older entry in the same keystroke, which can take back something the user did not expect. The consequence here: in scenario 1, after peer 1's blocked undo, peer 1 cannot undo A even once peer 2 hands C back. Scenario 2 works because peer 1 never tried while peer 2 owned C.
3. **Whole-entry veto.** An entry is refused when any register in it is owned by someone else, unlike Yjs, which replays the rest. Partial replay would leave entries that no longer describe one gesture. Merged text in a vetoed entry is not undone either.
4. **Owner stacks are plain arrays** (last-writer-wins), not `Y.Array`s: they sit only beside registers, which are last-writer-wins themselves, so value and owner always lose and win together.
5. **Moves are not owned.** A peer moving an element the user also moved still replays last-writer-wins. Owning `place` (`p:<syncId>`, from an entry's childList operations) is a follow-up if it matters in practice.
6. **`beforeApply` and `delegate` are writable** on `DomHistory` rather than boot composing delegating hooks. UH-A6 (remove `beforeApply` since nothing uses it) closes the other way: it now has a user.
7. **The notice names the peer when present** (`session.presence` lists each peer's `clientId` and name) and otherwise says "another player".
8. **Owner stacks are capped at 8** and persist in the file; stale ids are harmless (above).
9. **Merged text follows Yjs** (owner decision): no owner, never vetoed, an undo removes only your own characters even after a peer typed. Text stack items are not saved: like the DOM history, they live only for the session.

## Out of scope

- SP-N3 in full (`Y.UndoManager` replacing the DOM history while sharing). This plan uses it for text only.
- UH-P5 (pushed actions touch no nodes): the document pushes no actions, so nothing here depends on it.
- Pairing coalesced entries (the document sets no `coalesce`).
- A visible indicator of who owns a field (SP-N10 territory).
