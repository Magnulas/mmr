/*
Runs the checks of pack/checks.ts over the sheets' sources, the sheets built from them, and lib/. Exits non-zero on
an error; warnings are only listed.
*/
import path from 'path'
import fs from 'fs/promises'

import { buildSheet, buildUpgradePage, discoverSheets, fileNames, root, siteBase, upgradePagePath } from './sheets'
import { checkAssets, checkFormulas, checkPinnable, checkStylesheet, checkTags, checkWasmReferences, cssUrls, markupUrls, noProductionOrigin, parseSheet, type Finding, type UrlSource } from './checks'

const repoRoot = path.join(import.meta.dirname, '..')
const relative = (file: string) => path.relative(repoRoot, file)

async function readSources(dir: string, extension: string) {
    return Promise.all((await fileNames(dir, extension)).map(async name => {
        const file = path.join(dir, name)
        return { file, text: await fs.readFile(file, 'utf8') }
    }))
}

async function run() {
    const findings: Finding[] = []
    const urlSources: UrlSource[] = []
    const sharedCss: { file: string, text: string }[] = []
    const sharedCssDir = path.join(repoRoot, 'samples/assets/css')
    for (const { file, text } of await readSources(sharedCssDir, '.css')) {
        if (path.basename(file) !== 'mmr.default.css') {
            findings.push(...noProductionOrigin(relative(file), text))
            sharedCss.push({ file, text })
        }
        urlSources.push({ file: relative(file), base: path.dirname(file), urls: cssUrls(text) })
    }

    const assetDirs = [path.join(repoRoot, 'samples/assets/fonts')]
    const builtSheets: Document[] = []
    for (const sheet of await discoverSheets()) {
        const dirPath = path.join(root, sheet.dir)
        for (const { file, text } of await readSources(path.join(dirPath, 'html'), '.html')) {
            findings.push(...checkTags(relative(file), text), ...noProductionOrigin(relative(file), text))
            //Fragments are written relative to the sheet's folder, see characterSheetContent's baseUrl
            urlSources.push({ file: relative(file), base: dirPath, urls: markupUrls(text) })
        }
        const gameCss = await readSources(path.join(dirPath, 'assets/css'), '.css')
        for (const { file, text } of gameCss) {
            findings.push(...noProductionOrigin(relative(file), text))
            urlSources.push({ file: relative(file), base: path.dirname(file), urls: cssUrls(text) })
        }
        /*Saved characters are legacy pages with absolute URLs; they are read only for what they reference*/
        const charactersDir = path.join(dirPath, 'characters')
        for (const { file, text } of await readSources(charactersDir, '.html')) {
            urlSources.push({ file: relative(file), base: charactersDir, urls: markupUrls(text) })
        }
        assetDirs.push(path.join(dirPath, 'assets'), charactersDir)

        let built: string
        try {
            built = await buildSheet(sheet)
        } catch (e) {
            findings.push({ level: 'error', message: `${sheet.dir}: ${(e as Error).message}` })
            continue
        }
        findings.push(...checkFormulas(sheet.dir, built), ...checkPinnable(sheet.dir, built, siteBase))
        const document = parseSheet(built)
        builtSheets.push(document)
        for (const { file, text } of gameCss) findings.push(...checkStylesheet(relative(file), text, [document]))
        /*The published site serves the committed sheet, so it has to be what its sources build today*/
        if (process.env.SITE_BASE == null) {
            const committedPath = path.join(dirPath, 'character-sheet.html')
            const committed = await fs.readFile(committedPath, 'utf8').catch(() => null)
            if (committed !== built) findings.push({ level: 'error', message: `${relative(committedPath)} is not what its sources build, run npm run build-samples` })
        }
    }
    for (const { file, text } of sharedCss) findings.push(...checkStylesheet(relative(file), text, builtSheets))
    if (process.env.SITE_BASE == null && await fs.readFile(upgradePagePath, 'utf8').catch(() => null) !== buildUpgradePage())
        findings.push({ level: 'error', message: `${relative(upgradePagePath)} is not what its source builds, run npm run build-samples` })
    findings.push(...await checkAssets(urlSources, assetDirs, { siteBase, repoRoot }))
    findings.push(...await checkWasmReferences(path.join(repoRoot, 'lib')))

    const errors = findings.filter(f => f.level === 'error')
    const warnings = findings.filter(f => f.level === 'warning')
    for (const { message } of warnings) console.warn(`warning: ${message}`)
    for (const { message } of errors) console.error(`error: ${message}`)
    console.log(`${errors.length} errors, ${warnings.length} warnings (${siteBase})`)
    if (errors.length > 0) process.exitCode = 1
}

await run()
