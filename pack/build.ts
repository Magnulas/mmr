import path from 'path'
import fs from 'fs/promises'

import { buildSheet, buildUpgradePage, defaultStyleSheetCopy, defaultStyleSheetPath, discoverSheets, root, siteConfig, upgradePagePath } from './sheets'

async function run() {
    const config = siteConfig()
    await fs.writeFile(defaultStyleSheetPath, await defaultStyleSheetCopy())

    for (const sheet of await discoverSheets()) {
        await fs.writeFile(path.join(root, sheet.dir, 'character-sheet.html'), await buildSheet(sheet, config))
    }
    await fs.writeFile(upgradePagePath, buildUpgradePage(config))
}

await run().catch(e => {
    console.error(e)
    process.exitCode = 1
})
