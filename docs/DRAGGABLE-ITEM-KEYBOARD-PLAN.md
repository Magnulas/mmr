# Deprecate the draggable-item control panel

Status: implemented for first-party hosts. Legacy panel exports remain deprecated for explicit consumers until a future breaking release. Automated unit and browser checks cover the replacement; physical-device and screen-reader review remains a release check.

Replace the hover panel with focusable draggable items, keyboard commands, and an on-demand context menu for each item. The menu shows current state and shortcuts and lets users toggle state or run actions. Reuse the current item navigation, command descriptors, lock state, drag/drop rules, undo boundaries, and context-menu component.

## Starting behavior and gaps

- [Item keyboard handling](../mmr/packages/web-components-menu/src/components/control-panel/item-keys.ts) already provides roving `tabindex`, arrow/Home/End navigation, movement, keyboard pickup/drop, and action dispatch. Blocks and tables use it; their default actions include Delete/Backspace and Mod+Enter, but copy has no shortcut and locking belongs to the panel.
- [Grid keyboard handling](../mmr/packages/web-components-layout/src/components/dynamic-grid/grid.ts) already focuses cells, supports Enter into their content, and binds Mod+D and Delete/Backspace for the focused cell. Items inside cells need equivalent direct command handling; the cell wrapper and its contents are different targets.
- [Grid item actions](../mmr/packages/web-components-layout/src/components/dynamic-grid/cell-actions.ts) also offer pinning. A single-item cell delegates its item's lock to the cell; an item among several has its own lock. Preserve that distinction.
- [The panel](../mmr/packages/web-components-menu/src/components/draggable-control-panel.ts) supplies the lock/drag handle, highlights, buttons, placement, and hover lifecycle. [Item-panel helpers](../mmr/packages/web-components-menu/src/components/control-panel/item-panel.ts) add focus access, Ctrl+., ContextMenu, and touch long press.
- [The existing context menu](../mmr/packages/web-components-menu/src/components/context-menu/context-menu.ts) already supports shortcut hints, checked toggle entries, disabled actions, pointer placement, keyboard navigation, and focus restoration. Build the replacement on this component.
- [State counters](../mmr/packages/web-components-input/src/components/state-counter.ts) use the same panel for per-state increment/decrement. Removing the shared component immediately would remove those controls too.

## Proposed interaction contract

`Mod` means Ctrl on Windows/Linux and Command on macOS. “Copy” retains the panel's current meaning: duplicate next to the original, using the host's existing copy behavior.

| Input | Behavior |
| --- | --- |
| Tab / Shift+Tab | Enter or leave a host's item navigation; retain normal access to controls inside items. |
| Arrows, Home, End | Navigate item wrappers using the existing roving focus model. Preserve the grid's direction/reverse behavior. |
| Mod+Shift+L | Toggle the focused item's lock; proposed new binding, to be checked against existing application bindings and supported browsers. |
| Mod+D | Duplicate the focused item and focus the duplicate. Extend the grid's existing binding to blocks, rows, and items within cells. |
| Delete / Backspace | Delete the focused item and focus the next sibling, then the previous sibling, then its empty host. |
| Mod+Enter | Preserve template insertion; make it reachable on an empty template host. |
| Right-click / touch long press | Open the context menu for the targeted item. |
| ContextMenu / Shift+F10 / Ctrl+. | Open the focused item's context menu, anchored to that item; Ctrl+. preserves the existing panel-access shortcut. |
| Existing move/pickup/drop keys | Preserve their current host-specific behavior and lock restrictions. |

Each draggable item must be programmatically focusable, including locked items whose `draggable` attribute is false. Keep one `tabindex="0"` item per sibling group and `tabindex="-1"` on the rest. This builds on the existing model and avoids a Tab stop for every wrapper in a large sheet. If direct Tab traversal of every item is desired, choose that instead before implementation; keep arrow navigation and nested control behavior consistent with the choice.

Keyboard commands run only when the corresponding item wrapper is focused. Context-menu actions run on the item the menu was opened for, even while focus is inside the menu. Typing, text selection, clipboard shortcuts, Delete/Backspace, and native activation inside inputs, contenteditable, links, buttons, counters, and SVG editing remain owned by those controls. Preserve existing explicit exceptions such as Mod+Enter in content. Where a draggable item is itself a native interactive element, focus its owning wrapper for structural commands rather than stealing its native keys.

Resolve the nearest eligible host through the composed event path, including slotted content and shadow roots. A handled command must not also operate on an ancestor item or grid cell. Consume matching held-key repeats without executing another lock/copy/delete or allowing the browser's shortcut to fire. Ignore composition and retain the shared command matcher's modifier rules.

Locking continues to prevent movement; it does not become a read-only or delete-protection feature. Keep the current ability to copy/delete a locked item and the existing distinction between an item's lock, a cell's lock, and pinning within a cell.

## Implementation sequence

### 1. Separate item commands from panel rendering

- Extract the host/action protocol, keyboard helpers, and movement helpers from the `control-panel` module boundary into a neutral item-command entry point. Reuse `Command`, `commandFor`, and the existing localized labels.
- Add a lock command that delegates to `lockState` / `toggleLock`, available only when the host supports locking that target. Add Mod+D to default copy actions.
- Keep capacity checks, disabled states, and host-specific copy/delete semantics in the existing action descriptors. Make their availability consistent for keys, context-menu entries, and any remaining controls.
- Remove panel refresh as a requirement for executing an item command. Keep a temporary compatibility re-export for existing imports while callers migrate.

Verify: focused block items and table rows can lock, duplicate, and delete without creating a panel. Every mutation produces one labeled `domChange` operation.

### 2. Complete focus handling across hosts

- Reuse `refreshItemTabStops` and `focusItem` in blocks and tables. Add equivalent item focus management within grid cells without conflating cell-level and item-level commands.
- Retain cell navigation and Enter into content; provide a clear route back from item navigation to the owning cell without intercepting an editor's Escape handling.
- Restore a valid tab stop after insertion, duplication, deletion, reordering, cross-host moves, undo/redo, and remote updates. Move focus only when a local action removed or replaced its focused target.
- Make empty template hosts focusable so Mod+Enter can create their first item. Preserve author-provided focus behavior and restore managed attributes when an item leaves host management.
- Register managed `tabindex` mutations using the existing bookkeeping rules so navigation does not become an edit, autosave, sharing update, or undo entry.
- Apply existing fill-mode restrictions to structural commands and managed wrapper focus; preserve ordinary field and counter interaction in fill mode.

Verify: block items, table rows, grid cells, and items in single- and multi-item cells have predictable focus and each key affects exactly one target.

### 3. Add the item context menu

- Open the existing `ContextMenu` for block items, table rows, grid cells, and items within cells. Use pointer coordinates for right-click/long press and the item as the anchor for keyboard invocation. Wire the context-menu registration dependency into each affected host.
- Derive entries from the same commands as the keyboard: localized labels, formatted shortcuts, availability, and toggle state. Show a checked Lock entry for a locked target and an unchecked entry for an unlocked target; selecting it toggles the existing host lock. Show Pin similarly where supported, plus Copy, Delete, and host-specific actions such as Add. Distinguish cell locking from item pinning in labels/help.
- Use the shared command-to-menu helpers rather than copying shortcut strings or state into a second model. Recompute entries from live host state on every opening, including changes made by keys, undo/redo, or sharing. Omit unsupported actions and visibly disable actions that are currently unavailable.
- Retain the originating host and item while the menu is open. Revalidate target membership and command availability before execution; close without acting if the target was removed. Route selections through the same action runner as shortcuts so undo grouping, announcements, copy placement, and focus recovery agree. Close after selection; the next opening shows the resulting state.
- On Escape or cancellation, restore focus to the invoking item. After Copy/Delete/Add, let the action's focus recovery win over menu dismissal. Opening, inspecting, or dismissing a menu must not change document state.
- Resolve nested targets once through the composed path and prevent ancestor menus from also opening. Preserve native context menus for text fields, editable content, links, and specialized editors that own the interaction; their surrounding wrapper remains the route to structural item actions. Suppress the browser menu only when the item menu is actually handled.
- Replace panel long press with item-menu long press, preserving movement/cancel thresholds so scrolling, selection, and dragging remain usable. In fill mode, disable or omit structural actions according to the same rules as keyboard commands while keeping permitted counter actions available.

Verify: pointer, touch, and keyboard users can inspect the correct item's current state and shortcuts and invoke the same state changes as the keyboard. Checked and disabled entries are announced correctly, nested hosts open one menu, and dismissal restores valid focus.

### 4. Replace the panel's feedback and account for its other actions

- Give focused wrappers a visible `:focus-visible` outline using the existing focus token. Make it visible in forced colors and avoid relying on the overlay's highlight.
- Use the context menu as contextual state and shortcut help from the same command descriptors and add appropriate accessible names, descriptions, and `aria-keyshortcuts` to wrappers. Announce lock/unlock and copy/delete results through the existing announcer. Preserve native semantics; do not add button roles or `aria-pressed` indiscriminately to arbitrary content.
- Retain persistent lock/pin indicators outside the panel so users can identify why an item will not move.
- Expose template insertion and grid pin/unpin in the context menu before deleting their panel buttons; retain their keyboard commands where defined. Document each replacement.
- Migrate state-counter per-state increment/decrement actions to its context menu before removing its shared panel dependency. Preserve disabled/limit checks and state labels; existing box cycling does not automatically replace every per-state action.
- Verify direct pointer dragging remains usable, including table rows, grid cells, nested controls, images/links, and text selection. If a surface requires a handle, provide a small dedicated handle independent of the action panel.

Verify: every former panel action is reachable through the appropriate context menu or has an explicitly agreed retirement. Pointer and touch users can inspect and change state without a hardware keyboard.

### 5. Stop automatic panels, then retire the API

- After the replacements pass their checks, remove hover/focus/long-press panel creation from blocks, tables, grids, cells, and counters. Replace Ctrl+. and panel-specific ContextMenu routing with item-menu invocation, retain Shift+F10 and long press for the menu, and remove drag-start forwarding from panel handles.
- Remove internal calls to show/hide/refresh the panel, its hover timers, placement and scrolling logic, and panel-only exportparts/styles. Preserve context-menu and menubar functionality.
- Deprecate public panel exports and the `control-panel` import path with migration notes. Keep compatibility exports for the repository's normal compatibility window; remove them in a separately announced breaking release rather than silently removing public imports during the UI switch.
- At final removal, update element registration dependencies, manifests/generated declarations, document component exports, stories, package READMEs, extending docs, and sample styles that reference panel parts. Remove obsolete tests with the retired component.

Verify: hovering, focusing, and long-pressing a draggable item creates no panel; first-party hosts import the neutral command entry; compatibility consumers still build until the announced removal.

## Validation and completion criteria

Extend the existing block, table, grid, menu, and input tests around observable behavior:

- Lock/unlock, duplicate, and delete work on all supported wrapper targets. Check lock delegation for single-item cells and the separate item lock in multi-item cells.
- Context-menu checkmarks, labels, shortcut hints, and disabled states match the same commands used by keys, including after undo/redo or remote updates. Menu selections produce the same single undo step and focus result as direct shortcuts.
- Right-click, long press, ContextMenu, Shift+F10, and Ctrl+. open the correct menu; Escape/outside dismissal restores focus without edits; deleting a menu target remotely makes a pending action harmless.
- Nested hosts, slotted items, native controls, contenteditable, counters, and SVG editors retain their own keys and appropriate native menus; handled events never open two menus or mutate two levels.
- Capacity-limited copies do nothing, held keys act once, composition is ignored, and locked items remain focusable and unlockable.
- Copy focuses the newly created item; deletion of the last item leaves a reachable host; undo/redo and remote removal leave valid tab stops without stealing unrelated focus.
- Navigation/bookkeeping produces no edit history; copy/delete operations retain one undo step, and locks retain the existing host-specific persistence and undo semantics (standalone item locks are bookkeeping; grid locks update document state). Saved and reloaded sheets regain the focus model without requiring an author to add tabindex manually.
- Browser coverage in Chromium, Firefox, and WebKit checks actual Tab traversal, focus visibility, scrolling to focus, nested shadow roots, shortcut cancellation, and direct drag behavior. Manually check the proposed lock binding on Windows/Linux and macOS and review screen-reader output.
- Run affected package unit/browser tests, typechecks, builds, and required generated-manifest checks; rebuild representative character sheets and inspect their focus, drag, fill, save, and reload flows.

The migration is complete when users can focus, lock/unlock, duplicate, and delete every supported draggable target without the overlay; existing non-panel editing and dragging work; users can inspect state and shortcuts and toggle state through each item's context menu; and every remaining shared-panel dependency has a documented retirement path.
