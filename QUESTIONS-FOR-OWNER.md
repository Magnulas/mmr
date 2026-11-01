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
10. **An image whose size can't be read (DT-S13).** Drop an .ico (or a .tif in Safari) on an embed or a grid cell: a corner question should ask whether to load it, Load showing the image and Cancel or ✕ leaving nothing and no error notice. Tested in jsdom with a fake notifier only.


## Decisions

11. **How `variants` learns a tag's type (CM-P26, @mmr/common/guards).** `variants(key, guards)` keys its guards by the tag's text, so at run time `{ v: "1" }` and `{ v: 1 }` both select the guard under `1`, and a numeric or boolean union is safe only because each variant guard repeats `literal(tag)`. Checking the type in `variants` itself needs the declared tag values at run time, which the guards' text keys cannot give. Options: (a) a third argument listing the tags, `variants("v", guards, [1, 2])`, from which the text-to-tag lookup is built; (b) a declared tag type, `variants("v", guards, "number")`, for unions whose tags share one type; (c) leave the check to the variant guards, as now, and only add the `Fields` form (each variant as a record of its other fields, `variants` building the `shape` and its `literal(tag)` itself) — which still needs (a) or (b) to know whether the literal is `1` or `"1"`. The second half of the item (callers drop their repeated `literal` lines; editor-window's `checkMessage` becomes `variants("kind", schema)`) follows whichever you pick. Left open; nothing changed.
