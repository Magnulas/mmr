import path from 'path'
import fs from 'fs/promises'

import { buildSheet, discoverSheets, root } from './sheets'
import { defaultStyleSheet, mmrDir } from './mmr-paths.js'

const __dirname = import.meta.dirname;

async function run() {
    /*@mmr/web-components owns its default stylesheet; the site publishes a copy beside rpg.css for the sheets to load*/
    await fs.copyFile(path.join(__dirname, '..', mmrDir, defaultStyleSheet), path.join(__dirname, '../samples/assets/css/mmr.default.css'))

    for (const sheet of await discoverSheets()) {
        await fs.writeFile(path.join(root, sheet.dir, 'character-sheet.html'), await buildSheet(sheet))
    }
}

await run().catch(e => {
    console.error(e)
    process.exitCode = 1
})
