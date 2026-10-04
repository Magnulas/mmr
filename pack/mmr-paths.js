/*
Every path into the mmr submodule (@mmr/document) the site builds from, so that a change to the
library's layout is a change to this file alone. The README's "What the site takes from
@mmr/document" says what each one is for.

JavaScript rather than TypeScript, so the storybook middleware, which node loads as is, can import it too.
*/

/**The submodule's folder, relative to the repo root*/
export const mmrDir = 'mmr'

/**
 * The bundles built into lib/, by name, as paths within mmr/.
 * - hook: a module a sheet's hooks are imported from, see mmr.document
 * - window: the formula editor window's own script, loaded with a classic <script> by the document the editor writes
 * - loader: the script a sheet loads its hooks through, written as lib/mmr.documents.js
 * `engine` marks the bundles that hold the formula engine and its wasm; pack/validate.ts checks no other does.
 */
export const entries = [
    /*The components*/
    { name: 'mmr', entry: 'src/components.ts', kind: 'hook' },
    { name: 'persistence', entry: 'src/features/persistence/session.ts', kind: 'hook' },
    { name: 'monitor-data-formulas', entry: 'src/features/formulas/monitor.ts', kind: 'hook', engine: true },
    { name: 'undo-history', entry: 'src/features/undo/undo.ts', kind: 'hook' },
    { name: 'text-entry-caret', entry: 'src/features/text-entry/caret.ts', kind: 'hook' },
    { name: 'formula-editor', entry: 'src/features/formulas/editor.ts', kind: 'hook', engine: true },
    { name: 'formula-editor-window', entry: 'packages/data-formula-browser-editor/src/editor/boot.ts', kind: 'window' },
    { name: 'shared-page', entry: 'src/features/sharing/sharing.ts', kind: 'hook' },
    { name: 'mmr.document', entry: 'src/mmr.document.ts', kind: 'loader' },
]

/**The stylesheet the web components need, copied beside rpg.css for the sheets to load*/
export const defaultStyleSheet = 'packages/web-components/css/mmr.default.css'
