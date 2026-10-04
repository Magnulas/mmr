/*
Every path into the mmr submodule (@mmr/document) the site builds from, so that a change to the
library's layout is a change to this file alone. The README's "What the site takes from
@mmr/document" says what each one is for.

JavaScript rather than TypeScript, so the storybook middleware, which node loads as is, can import it too.
*/

/**The submodule's folder, relative to the repo root*/
export const mmrDir = 'mmr'

/**The scripts built into lib/, by name, as paths within mmr/: the library's own list, see mmr/build/lib-entries.js*/
export { libEntries as entries } from '../mmr/build/lib-entries.js'

/**The stylesheet the web components need, copied beside rpg.css for the sheets to load*/
export const defaultStyleSheet = 'packages/web-components/css/mmr.default.css'
