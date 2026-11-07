import path from 'path'
import fs from 'fs/promises'

import { buildJoinPage, buildOpenPage, buildSheet, buildUpgradePage, defaultStyleSheetCopy, defaultStyleSheetPath, discoverSheets, joinPagePath, root, openPagePath, siteConfig, upgradePagePath } from './sheets'

async function run() {
    const config = siteConfig()
    await fs.writeFile(defaultStyleSheetPath, await defaultStyleSheetCopy())

    for (const sheet of await discoverSheets()) {
        await fs.writeFile(path.join(root, sheet.dir, `${sheet.variant ?? 'character'}-sheet.html`), await buildSheet(sheet, config))
    }
    await fs.writeFile(upgradePagePath, buildUpgradePage(config))
    await fs.writeFile(openPagePath, buildOpenPage(config))
    await fs.writeFile(joinPagePath, buildJoinPage(config))
}

await run().catch(e => {
    console.error(e)
    process.exitCode = 1
})
