# Questions and review items for the owner

What still waits for you, trimmed on 2026-10-23. Everything answered or settled before then is in the packages' documentation, the review files or git history; earlier versions of this file are in the site's git log. Delete an entry once it is settled.

## Checks by hand

1. **Grid cells after the layout change (WC-A4).** A cell's tracks now keep their minimum size, so its items no longer stretch over its free space, and an item takes up to one track more than before. The three sample sheets looked the same or better in Chromium (Mutant Chronicles' "Chronicle points" heading no longer breaks inside the word). Look at any sheet of your own that lays several items out in one cell.
2. **Sharing between two machines.** The new transport was tested between Chromium, Firefox and WebKit on one machine, over a local signalling server. Not covered: two machines over the public server and STUN, older Firefox releases, and Safari as opposed to Playwright's WebKit. With two browsers in one room, open the formula editor in one and apply a formula. The other should see text edits at once and the new formula only once the editor window is closed.
3. **Formula editor, screen reader.** With NVDA or VoiceOver, open the completion list ("2 suggestions" is announced, and each option says its kind). Then move the caret between a call's arguments: the signature should be read once per parameter, not on every move.
4. **Formula editor, hover docs.** Hover an alias in the expression: the tooltip should give its selector and match count.
5. **Formula editor, Pick in page.** Pick in a real sheet, picking a checkbox and a grid cell, from the popup window. The page window must take the press, and Escape needs it focused.
6. **Formula editor, Explain.** Is the list readable for a long formula, or should it fold?
7. **Earlier versions (DOC-N5).** Edit a sheet and close it twice without answering the offer, then open it. The notice should say one earlier version is kept, and `?` should restore it.
8. **Formula editor, closing with a card in conflict.** Edit a card, change the same formula in the page (an undo), then close the editor window with the browser's own close. The browser should ask before closing; once the conflict is settled (Keep mine or Use the page's) it should close without asking.
9. **Joining without the wait.** Open a never-saved shared sheet in one window: it should share at once. Then open it in a second window of the same browser: the second should take the first's edits. The wait now happens only when another window of the browser holds the room (Web Locks), tested in Chromium, Firefox and WebKit through Playwright, not in Safari.

## Decisions taken alone (2026-10-27, html-sanitize and sdp-code)

10. **Links that keep the opener (HS-S4).** A peer's named `target`/`formtarget` and `rel=opener` are refused unless the new `openers` option is on; `TRUSTED_OPTIONS` (the trusted room) turns it on, as it does every hardening switch. Say if a trusted room should refuse them too.
11. **Handshake codes across page versions (SDP-S2, SDP-S3, SDP-N2).** A room with a password now keys its codes with PBKDF2 (100,000 iterations) and refuses codes without a fingerprint, and answer codes use byte layout version 6. So a page from before these changes and one after cannot pair by hand in a room with a password, and an older page cannot read a newer page's codes at all. No wire-version bump distinguishes the fingerprint derivation; the refusal reads "This code is for another sheet".

## Decisions taken alone (2026-10-27, dom-undo-history)

12. **Reactions past `maxOperations` (UH-S3).** When the page makes more DOM changes than `maxOperations` in the task after an undo or redo, the history now drops that entry (it is not reverted, so a component's re-render stays) and fires `limit` with the new `HistoryLimitError.reverted` false; the sheet tells the user that step was taken out of the undo history. Say if you would rather have those changes reverted, as an edit past the limit is.

## Decisions taken alone (2026-10-27, undo-tree and undo-persistence)

15. **The saved page fingerprint covers the root's own attributes (UP-B4).** `saveHistory` now hashes `root.outerHTML` instead of `root.innerHTML` (format version 3; version 2 records are refused as `invalid`), so a history that changed the root's attributes is refused as `stale` when the reloaded root's differ. The cost: an attribute a host sets on the root at every load (a generated id, a script-set class) now refuses every saved history, which the README tells hosts to keep off the root. The narrower alternative, hashing only the root attributes the saved operations name, was left out as more code for no current caller. Keep it?

## Decisions taken alone (2026-10-27, web-components-common)

16. **Where `DropZone` is exported (WCC-A6).** It was in both `@mmr/web-components-common` and its `/data-transfer` entry; it now lives in the main entry only (with `dropPointer` and `DropInto`), where most callers took it and the docs call it a host's extension surface, while the handlers and sessions stay in `/data-transfer`, which no longer re-exports `@mmr/data-transfer`. The entry was not renamed to `/drag-and-drop`. Say if you would rather keep the drop zone beside its handlers.
17. **Common's own words table is gone (WCC-A5).** With `GestureHandle` moved to `@mmr/web-components-handles`, its one word, `handle`, went to the handles' table, and the empty `strings` export of `@mmr/web-components-common` was removed rather than kept empty; `localize({ handle })` still works.

## Decisions taken alone (2026-10-27, web-components-handles)

19. **The keys follow the edge attributes, not `::part` rules (WCH-B2).** Arrows move only the edges the `left`/`right`/`top`/`bottom` attributes show (falling back to the other edge of the axis). Hiding done by a page's `::part` rules can't be read from the attributes, so the default stylesheet's textarea rule (top, left and right hidden) still lets Alt+arrows and plain horizontal arrows move hidden edges; the docs tell such pages to name their edges. Reading each handle's computed `display` instead would follow every rule in a browser; say if you want that.
20. **Leaving a page's own grip cancels a rotation, in the handles rather than in common (WCH-P3).** `GestureHandle.beginPress` watches the pressed element for its pointer leaving; common's `PointerGesture.begin` was left alone, since adding it there would also cancel svg-canvas's move and pivot gestures on leave. `handle_onpointerleave` is gone.
21. **Snapping moved into the rotation handle (WCH-P1, WCH-N2).** The handle has a `snap` attribute: a drag's angle is rounded to it, to 15 degrees with Shift (even without `snap`, as svg-canvas did), and left alone with Alt; keys and `rotateBy` are not rounded. svg-canvas binds its `snapRotate` to it, and no longer writes `originx`/`originy` on its handle. One visible change: an arrow key on svg-canvas's focused rotation handle now turns by the handle's step (15) instead of that step rounded to `snapRotate` (10 by default, giving 20). svg-canvas does not listen to the new `mmr-reset-rotation` (WCH-N4), so Enter/Delete on its rotation handle does nothing there yet.

## Decisions taken alone (2026-10-27, web-components-menu)

23. **`@mmr/web-components-menu/*` narrowed to `/components/*` (WCM-A5).** `strings`/`MenuStrings` moved into `/items`; `@mmr/web-components-menu/strings`, `/cyclic` and the other top-level modules are no longer importable from outside. Every first-party importer was moved. Say if an outside page relies on the old paths.
24. **A menu entry's `run` runs after the menu has given the focus back (WCM-N5),** before `show()` resolves, so a command that moves the focus keeps it. svg-editor's menubar and svg-canvas's context menu now carry their actions on the entries; `runChosen` is gone. `commandEntry` in @mmr/common was left without a `run` option (callers spread it on).

## Decisions taken alone (2026-10-27, web-components-layout)

25. **The grid's key map stays its own (WCL-A3 declined).** Since the context menu replaced the panel the grid has Home/End and calls the menu's action and focus helpers; what the item still asked for is Space pick-up/put-down of a cell (Alt+Arrow already moves cells; a put-down through the grid's drop path would rename the carried cell's slot, so it needs a same-grid branch) and folding the arrows into `handleItemKeys` (needs a `reversed` step and a per-host move announcement in web-components-menu). Say if you want Space carry of cells, e.g. for carrying a block item into a grid or a cell out to a block.
26. **Drop hosts clip with `overflow: clip`, not `contain: paint` (WCL-S2).** `mmr-block` and `mmr-table` clip what their items paint (with a 2px `overflow-clip-margin` for focus rings); `contain: paint` would also have stopped their items' margins collapsing through the host and made it a containing block. A table wider than its `mmr-table` is now clipped rather than overflowing; say if you'd rather it scroll (`overflow-x: auto`).
27. **A grid cell's items reorder by Alt+Arrow, but the page's move commands still move the cell (WCL-N3).** The cell got `moveItem` but no `moveItemAlong`, so `moveItemOf`/"move-up"/"move-down" keep taking the grid (the nearest host with `moveItemAlong`). Say if those commands should reorder within a cell of several items instead.
28. **A refused Alt+Arrow still announces an empty `move` change (WCL-B13).** web-components-menu's `moveItemAlong` opens its `domChange` before asking `moveItem`, so a table row refused next to a row of another width (as already at a locked neighbour) fires `mmr-dom-change-start`/`-end` with nothing changed. Harmless to the undo history as far as I can see; say if hosts should check first, as the grid's `moveCell` does.

## Decisions taken alone (2026-10-28, from your answers)

31. **A `max` list still counts by its first number (WCI-B12).** `max` is one number now, but `max="4,2"` reads as 4 rather than falling back to the default 10, so a sheet saved with a list keeps its boxes; the rest of the list is ignored. No sample sheet uses a list or `min`. One visible change: the state-counter story's three-state counters have `min="2"`, so two boxes now always sit in the last state.
32. **undo-tree doesn't use `onStop` yet (UH-P10).** `switchTo` still answers `unreachable` both when nothing moved and when a veto stopped the walk partway. Passing `onStop` there and adding a `SwitchResult` such as `"stopped-partway"` would let a host tell the two apart; say if you want it.
33. **An inline drop onto a filled embed keeps the old content until the copy arrives (WCI-O4).** An empty embed shows nothing meanwhile, as you chose; a filled one doesn't blank first. An address that can't be fetched is linked when the fetch fails.
34. **The control panel's removal also dropped `ActionDescriptor.icon` as a required field and `hidesPanel`**, along with `ICONS`/`iconOf`, `editingSelection`, `CONTROL_PANEL`/`defineControlPanel` and `@mmr/document/components`' `DraggableControlPanel`/`ControlPanel` exports. `icon` remains as `Command`'s optional field, which nothing draws.
