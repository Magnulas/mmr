/*
How a character sheet is put together from samples/docs/rpg/<game>/, and the upgrade page, shared by pack/build.ts,
which writes them, pack/validate.ts, which checks them, and pack/dev.ts and the storybook middleware, which serve them.
*/
import path from 'path'
import fs from 'fs/promises'
import { execFileSync } from 'child_process'
//jsdom carries no types of its own, and the build needs no more of it than the parser below
//@ts-ignore
import { JSDOM } from 'jsdom'

import { characterSheetDocument } from '@mmr/site/src/samples/docs/rpg/character-sheet-document'
import { characterSheetContent } from '@mmr/site/src/samples/docs/rpg/character-sheet-content'
import { upgradeDocument } from '@mmr/site/src/samples/upgrade/upgrade-document'
import { defaultStyleSheets, mmrDir } from './mmr-paths.js'
import { buildSymbolLibrary, renderSheetSymbols } from '#pack/symbols'

/*`characterSheetContent` is written for the browser the sheets run in. Here it is handed a dom to parse the fragments with, and the NodeFilter the symbols walk them with.*/
const { window } = new JSDOM()
globalThis.DOMParser = window.DOMParser
globalThis.NodeFilter = window.NodeFilter

/*Where the site is published. A sheet is saved and opened anywhere, so it carries absolute URLs back to it.*/
export const siteBase = process.env.SITE_BASE ?? "https://magnulas.github.io/mmr/"
export const samplesPath = 'samples/docs/rpg/'
export const repoRoot = path.join(import.meta.dirname, '..')

/**
 * The jsDelivr base of `siteBase`'s repository at `commit`: a GitHub Pages site `https://<owner>.github.io/<repo>/`
 * is the repository `<owner>/<repo>`. Null for a site served from anywhere else.
 */
export function jsDelivrRelease(siteBase: string, commit: string): string | null {
    const url = new URL(siteBase)
    const owner = /^([^.]+)\.github\.io$/.exec(url.hostname)?.[1]
    const repo = url.pathname.split('/').filter(Boolean)[0] ?? `${owner}.github.io`
    return owner == null ? null : `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${commit}/`
}

/**
 * The release the latest tag reachable from HEAD names, pinned by its full commit hash rather than the tag, which
 * can be moved (see the README); null before the first release is tagged
 */
function taggedRelease(): string | null {
    const git = (...args: string[]) => execFileSync('git', ['-C', repoRoot, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    try {
        return jsDelivrRelease(siteBase, git('rev-list', '-n', '1', git('describe', '--tags', '--abbrev=0')))
    } catch {
        return null
    }
}

/*A release to pin saved copies to, see characterSheetDocument's pin: the base URL every siteBase URL of a saved copy is rewritten to. SITE_PIN names one by hand*/
export const sitePin = process.env.SITE_PIN ?? taggedRelease() ?? undefined
export const root = path.join(repoRoot, samplesPath)

export interface Sheet {
    /**The game's folder name within samples/docs/rpg/, ex "Eon-V"*/
    dir: string
    htmlFileNames: string[]
    cssFileNames: string[]
}

/*A game is a folder with an html/ folder of fragments; anything else in samples/docs/rpg/ is not one*/
export async function discoverSheets(samplesRoot = root): Promise<Sheet[]> {
    const sheets: Sheet[] = []
    for (const entry of await fs.readdir(samplesRoot, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue
        const dirPath = path.join(samplesRoot, entry.name)
        const htmlFileNames = await fileNames(path.join(dirPath, 'html'), '.html')
        if (htmlFileNames.length === 0) continue
        sheets.push({ dir: entry.name, htmlFileNames, cssFileNames: await fileNames(path.join(dirPath, 'assets/css'), '.css') })
    }
    return sheets
}

/*Sorted, since the order is the order of the cells and of the cascade, and readdir promises none*/
export async function fileNames(dirPath: string, extension: string): Promise<string[]> {
    const entries = await fs.readdir(dirPath, { withFileTypes: true }).catch(() => [])
    return entries.filter(e => e.isFile() && e.name.endsWith(extension)).map(e => e.name).sort()
}

/**The character-sheet.html of a game*/
export async function buildSheet({ dir, htmlFileNames, cssFileNames }: Sheet, samplesRoot = root): Promise<string> {
    const dirPath = path.join(samplesRoot, dir)
    const sheetUrl = `${siteBase}${samplesPath}${dir}/`
    const { symbolManifest, styleSheets = [], ...metadata } = JSON.parse(await fs.readFile(path.join(dirPath, 'sheet.json'), 'utf8'))
    const symbols = symbolManifest == null ? undefined : await buildSymbolLibrary(path.resolve(dirPath, symbolManifest))

    const content = characterSheetContent(await Promise.all(htmlFileNames.map(async name => ({
        name,
        html: await fs.readFile(path.join(dirPath, 'html', name), 'utf8'),
    }))), { baseUrl: sheetUrl })

    return characterSheetDocument({
        ...metadata,
        symbols,
        libRoot: `${siteBase}lib/`,
        samplesRoot: `${siteBase}samples/`,
        styleSheets: [
            ...styleSheets.map((href: string) => new URL(href, sheetUrl).href),
            ...cssFileNames.map(file => `${sheetUrl}assets/css/${file}`),
        ],
        content: symbols == null ? content : renderSheetSymbols(content, symbols),
        pin: sitePin == null ? undefined : { from: siteBase, to: sitePin },
    })
}

export const upgradePagePath = path.join(import.meta.dirname, '../samples/upgrade.html')

/**samples/upgrade.html, which moves saved sheets to the release sitePin names*/
export function buildUpgradePage(): string {
    return upgradeDocument(sitePin == null ? null : { siteBase, release: sitePin })
}

/**Where the site publishes its copy of the web components' stylesheets, beside rpg.css for the sheets to load*/
export const defaultStyleSheetPath = path.join(repoRoot, 'samples/assets/css/mmr.default.css')

/**That copy, the packages' own stylesheets one after the other in the lowest of the sheets' cascade layers, see rpg.css*/
export async function defaultStyleSheetCopy(): Promise<string> {
    const defaults = await Promise.all(defaultStyleSheets.map(sheet => fs.readFile(path.join(repoRoot, mmrDir, sheet), 'utf8')))
    return `@layer mmr-default {\n${defaults.join('\n')}\n}\n`
}

/**What lib/ was built from, which build-lib.ts writes beside it and validate checks: the submodule's commit, and whether its tree was clean*/
export const libBuildPath = path.join(repoRoot, 'lib/build.json')

export function submoduleState(): { readonly commit: string, readonly clean: boolean } {
    const git = (...args: string[]) => execFileSync('git', ['-C', path.join(repoRoot, mmrDir), ...args], { encoding: 'utf8' }).trim()
    return { commit: git('rev-parse', 'HEAD'), clean: git('status', '--porcelain') === '' }
}
