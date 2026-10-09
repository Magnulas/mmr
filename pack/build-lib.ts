/*
Builds lib/, the scripts the published sheets load, with @mmr/document's own lib build (its ARCHITECTURE A2,
mmr/build/lib.ts): every entry of the submodule's build/lib-entries.js, and the site's own in pack/mmr-paths.js, under
its stable name, the code they share as hash-named chunks beside them.
*/
import path from 'path'
import fs from 'fs/promises'

import { buildLib } from '@mmr/document/build/lib.js'
import { entries } from './mmr-paths.js'
import { libBuildPath, submoduleState } from './sheets'

const watch = process.argv.includes('--watch')
const mode = process.argv.includes('--mode=development') ? 'development' : 'production'
/*lib/ is committed and published as is, so unminified development builds go elsewhere*/
const outDir = path.resolve(import.meta.dirname, mode === 'development' ? '../.cache/lib-dev' : '../lib')

/*What the published lib/ was built from, which validate checks against the submodule the site pins*/
const builtFrom = submoduleState()
await buildLib({ outDir, mode, watch, entries })
if (mode === 'production') await fs.writeFile(libBuildPath, `${JSON.stringify(builtFrom, null, 2)}\n`)
