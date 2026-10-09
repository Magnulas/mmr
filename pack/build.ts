import path from 'path'
import fs from 'fs/promises'

import { buildSheet, buildUpgradePage, defaultStyleSheetCopy, defaultStyleSheetPath, discoverSheets, root, upgradePagePath } from './sheets'

async function run() {
    await fs.writeFile(defaultStyleSheetPath, await defaultStyleSheetCopy())

    for (const sheet of await discoverSheets()) {
        await fs.writeFile(path.join(root, sheet.dir, 'character-sheet.html'), await buildSheet(sheet))
    }
    await fs.writeFile(upgradePagePath, buildUpgradePage())
}

await run().catch(e => {
    console.error(e)
    process.exitCode = 1
})
