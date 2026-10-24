/*
Every path into the mmr submodule (@mmr/document) the site builds from, so that a change to the
library's layout is a change to this file alone. The README's "What the site takes from
@mmr/document" says what each one is for.

JavaScript rather than TypeScript, so the storybook middleware, which node loads as is, can import it too.
*/

import path from 'path'

import { libEntries } from '@mmr/document/build/lib-entries.js'

/**The submodule's folder, relative to the repo root*/
export const mmrDir = 'mmr'

/**
 * The scripts built into lib/, by name: the library's own list, as paths within mmr/ (see mmr/build/lib-entries.js),
 * and the site's upgrade page, by its absolute path
 */
export const entries = [
    ...libEntries,
    { name: 'upgrade', entry: path.resolve(import.meta.dirname, '../src/samples/upgrade/upgrade-page.ts'), kind: 'hook' },
]

/**The stylesheet the web components need, copied beside rpg.css for the sheets to load*/
export const defaultStyleSheet = 'packages/web-components-common/css/mmr.default.css'
