/*
Runs the checks of pack/checks.ts over the sheets' sources, the sheets built from them, and lib/. Exits non-zero on
an error; warnings are only listed.
*/
import path from 'path'
import fs from 'fs/promises'

import { buildOpenPage, buildSheet, buildUpgradePage, defaultStyleSheetCopy, defaultStyleSheetPath, discoverSheets, fileNames, libBuildPath, openPagePath, readSheetConfig, repoRoot, root, siteConfig, submoduleState, upgradePagePath } from './sheets'
import { readSymbolManifest } from './symbols'
import { checkAssets, checkFormulas, error, checkPinnable, checkStylesheet, checkTags, checkWasmReferences, cssUrls, markupUrls, noProductionOrigin, parseSheet, type Finding, type UrlSource } from './checks'

const relative = (file: string) => path.relative(repoRoot, file)
const config = siteConfig()
const { siteBase } = config
/*A build for another host (SITE_BASE) is not the published site, which serves what is committed*/
const published = process.env.SITE_BASE == null

/*The published site serves the committed file, so it has to be what its sources build today*/
const stale = async (file: string, built: string): Promise<Finding[]> =>
    published && await fs.readFile(file, 'utf8').catch(() => null) !== built
        ? [error(`${relative(file)} is not what its sources build, run npm run build-samples`)]
        : []

/*lib/ is committed build output of the submodule, so it has to come from the commit the site pins, built from a clean tree*/
async function staleLib(): Promise<Finding[]> {
    if (!published) return []
    const recorded = JSON.parse(await fs.readFile(libBuildPath, 'utf8').catch(() => 'null')) as { commit?: string, clean?: boolean } | null
    const pinned = submoduleState().commit
    if (recorded?.commit !== pinned) return [error(`lib/ was not built from the submodule's ${pinned.slice(0, 7)}, run npm run build`)]
    if (recorded.clean !== true) return [error(`lib/ was built from a submodule with uncommitted changes, run npm run build on a clean one`)]
    return []
}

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
    const stylesheet = (file: string, text: string, { checkOrigin = true } = {}) => {
        if (checkOrigin) findings.push(...noProductionOrigin(relative(file), text))
        urlSources.push({ file: relative(file), base: path.dirname(file), urls: cssUrls(text) })
    }
    for (const { file, text } of await readSources(sharedCssDir, '.css')) {
        const generated = path.basename(file) === 'mmr.default.css'
        stylesheet(file, text, { checkOrigin: !generated })
        if (!generated) sharedCss.push({ file, text })
    }

    const assetDirs = [path.join(repoRoot, 'samples/assets/fonts')]
    const builtSheets: Document[] = []
    for (const sheet of await discoverSheets()) {
        const dirPath = path.join(root, sheet.dir)
        for (const { file, text } of await readSources(path.join(dirPath, 'html', sheet.variant ?? ''), '.html')) {
            findings.push(...checkTags(relative(file), text), ...noProductionOrigin(relative(file), text))
            //Fragments are written relative to the sheet's folder, see characterSheetContent's baseUrl
            urlSources.push({ file: relative(file), base: dirPath, urls: markupUrls(text) })
        }
        const gameCss = await readSources(path.join(dirPath, 'assets/css'), '.css')
        for (const { file, text } of gameCss) stylesheet(file, text)
        /*Saved characters are legacy pages with absolute URLs; they are read only for what they reference*/
        const charactersDir = path.join(dirPath, 'characters')
        for (const { file, text } of await readSources(charactersDir, '.html')) {
            urlSources.push({ file: relative(file), base: charactersDir, urls: markupUrls(text) })
        }
        assetDirs.push(path.join(dirPath, 'assets'), charactersDir)

        let built: string
        try {
            built = await buildSheet(sheet, config)
        } catch (e) {
            findings.push(error(`${sheet.dir}: ${(e as Error).message}`))
            continue
        }
        const { symbolManifest } = await readSheetConfig(dirPath, sheet.variant)
        if (symbolManifest != null) {
            const { symbols } = await readSymbolManifest(symbolManifest)
            urlSources.push({ file: relative(symbolManifest), base: path.dirname(symbolManifest), urls: symbols.map(symbol => symbol.src as string) })
        }
        urlSources.push({ file: sheet.dir, base: dirPath, urls: markupUrls(built) })
        findings.push(...checkFormulas(sheet.dir, built), ...checkPinnable(sheet.dir, built, siteBase))
        const document = parseSheet(built)
        builtSheets.push(document)
        for (const { file, text } of gameCss) findings.push(...checkStylesheet(relative(file), text, [document]))
        findings.push(...await stale(path.join(dirPath, `${sheet.variant ?? 'character'}-sheet.html`), built))
    }
    for (const { file, text } of sharedCss) findings.push(...checkStylesheet(relative(file), text, builtSheets))
    const upgradePage = buildUpgradePage(config)
    urlSources.push({ file: relative(upgradePagePath), base: path.dirname(upgradePagePath), urls: markupUrls(upgradePage) })
    findings.push(...await stale(upgradePagePath, upgradePage))
    const openPage = buildOpenPage(config)
    urlSources.push({ file: relative(openPagePath), base: path.dirname(openPagePath), urls: markupUrls(openPage) })
    findings.push(...await stale(openPagePath, openPage))
    findings.push(...await stale(defaultStyleSheetPath, await defaultStyleSheetCopy()))
    findings.push(...await staleLib())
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
