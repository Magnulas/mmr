import path from 'path'
import fs from 'fs/promises'

import { buildSheet, buildUpgradePage, discoverSheets, repoRoot, root, upgradePagePath } from './sheets'
import { defaultStyleSheet, mmrDir } from './mmr-paths.js'

async function run() {
    /*@mmr/web-components owns its default stylesheet; the site publishes a copy beside rpg.css for the sheets to load,
    in the lowest of the sheets' cascade layers, see rpg.css*/
    const defaults = await fs.readFile(path.join(repoRoot, mmrDir, defaultStyleSheet), 'utf8')
    await fs.writeFile(path.join(repoRoot, 'samples/assets/css/mmr.default.css'), `@layer mmr-default {\n${defaults}\n}\n`)

    for (const sheet of await discoverSheets()) {
        await fs.writeFile(path.join(root, sheet.dir, 'character-sheet.html'), await buildSheet(sheet))
    }
    await fs.writeFile(upgradePagePath, buildUpgradePage())
}

await run().catch(e => {
    console.error(e)
    process.exitCode = 1
})
