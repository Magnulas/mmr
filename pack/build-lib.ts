/*
Builds lib/, the scripts the published sheets load, with @mmr/document's own lib build (its ARCHITECTURE A2,
mmr/build/lib.ts): every entry of the submodule's build/lib-entries.js, and the site's own in pack/mmr-paths.js, under
its stable name, the code they share as hash-named chunks beside them.
*/
import path from 'path'

import { buildLib } from '@mmr/document/build/lib.js'
import { entries } from './mmr-paths.js'

const watch = process.argv.includes('--watch')
const mode = process.argv.includes('--mode=development') ? 'development' : 'production'
/*lib/ is committed and published as is, so unminified development builds go elsewhere*/
const outDir = path.resolve(import.meta.dirname, mode === 'development' ? '../.cache/lib-dev' : '../lib')

await buildLib({ outDir, mode, watch, entries })
