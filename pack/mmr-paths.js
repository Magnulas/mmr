/*
Every path into the mmr submodule (@mmr/document) the site builds from, so that a change to the
library's layout is a change to this file, pack/build-lib.ts and tsconfig.json alone; the sheet shell and the upgrade under src/,
browser code that cannot import node's path, take build/lib-entries.js's file names directly. The README's
"What the site takes from @mmr/document" says what each one is for.

JavaScript rather than TypeScript, so the storybook middleware, which node loads as is, can import it too.
*/

import path from 'path'

import { componentsFile, libEntries, libFileOf, loaderFile } from '@mmr/document/build/lib-entries.js'

/**The file in lib/ an entry is built to*/
export { libFileOf }

/**The two scripts a sheet loads: the components, and the loader it imports its hooks through*/
export { componentsFile, loaderFile }

/**The submodule's folder, relative to the repo root*/
export const mmrDir = 'mmr'

/**
 * The scripts built into lib/, by name: the library's own list, as paths within mmr/ (see mmr/build/lib-entries.js),
 * and the site's upgrade, open and join pages, by their absolute paths
 */
export const entries = [
    ...libEntries,
    { name: 'upgrade', entry: path.resolve(import.meta.dirname, '../src/samples/upgrade/upgrade-page.ts'), kind: 'hook' },
    { name: 'open', entry: path.resolve(import.meta.dirname, '../src/samples/open/open-page.ts'), kind: 'hook' },
    { name: 'join', entry: path.resolve(import.meta.dirname, '../src/samples/join/join-page.ts'), kind: 'hook' },
]

/**The stylesheets the web components need, one per package that owns elements or markup states, joined into one copy beside rpg.css for the sheets to load*/
export const defaultStyleSheets = [
    'packages/web-components-common/css/mmr.default.css',
    'packages/web-components-handles/css/default.css',
    'packages/web-components-layout/css/default.css',
    'packages/web-components-input/css/default.css',
    'packages/svg-canvas/css/default.css',
    'packages/text-editor/css/default.css',
    'packages/text-symbols/css/default.css',
]
