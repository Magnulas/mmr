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

import { characterSheetDocument, type CharacterSheetDocumentOptions } from '@mmr/site/src/samples/docs/rpg/character-sheet-document'
import { characterSheetContent } from '@mmr/site/src/samples/docs/rpg/character-sheet-content'
import { upgradeDocument } from '@mmr/site/src/samples/upgrade/upgrade-document'
import { openDocument } from '@mmr/site/src/samples/open/open-document'
import { joinDocument } from '@mmr/site/src/samples/join/join-document'
import { componentsFile, defaultStyleSheets, loaderFile, mmrDir } from './mmr-paths.js'
import { buildSymbolLibrary, renderSheetSymbols } from '#pack/symbols'

/*`characterSheetContent` is written for the browser the sheets run in. Here it is handed a dom to parse the fragments with, and the NodeFilter the symbols walk them with: the module's only side effect*/
const { window } = new JSDOM()
globalThis.DOMParser = window.DOMParser
globalThis.NodeFilter = window.NodeFilter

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

function git(dir: string, args: string[], { quiet = false } = {}): string {
    return execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', ...(quiet ? { stdio: ['ignore', 'pipe', 'ignore'] } : {}) }).trim()
}

/**
 * The release the latest tag reachable from HEAD names, pinned by its full commit hash rather than the tag, which
 * can be moved (see the README); null before the first release is tagged
 */
function taggedRelease(siteBase: string): string | null {
    try {
        return jsDelivrRelease(siteBase, git(repoRoot, ['rev-list', '-n', '1', git(repoRoot, ['describe', '--tags', '--abbrev=0'], { quiet: true })], { quiet: true }))
    } catch {
        return null
    }
}

export interface SiteConfig {
    /**Where the site is published. A sheet is saved and opened anywhere, so it carries absolute URLs back to it*/
    readonly siteBase: string
    /**A release to pin saved copies to, see characterSheetDocument's pin: the base URL every siteBase URL of a saved copy is rewritten to*/
    readonly sitePin?: string
}

/**The published site, or the one `SITE_BASE` names; pinned to `SITE_PIN`, else to the latest tagged release*/
export function siteConfig(env: NodeJS.ProcessEnv = process.env): SiteConfig {
    const siteBase = env.SITE_BASE ?? "https://magnulas.github.io/mmr/"
    return { siteBase, sitePin: env.SITE_PIN ?? taggedRelease(siteBase) ?? undefined }
}

export const root = path.join(repoRoot, samplesPath)

export interface Sheet {
    /**The game's folder name within samples/docs/rpg/, ex "Eon-V"*/
    dir: string
    /**An additional sheet, with <variant>-sheet.json and fragments in html/<variant>/.*/
    variant?: string
    htmlFileNames: string[]
    cssFileNames: string[]
}

/*Additional sheets share the game's assets, with their own manifest and fragment subfolder.*/
export async function discoverSheets(samplesRoot = root): Promise<Sheet[]> {
    const sheets: Sheet[] = []
    for (const entry of await fs.readdir(samplesRoot, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue
        const dirPath = path.join(samplesRoot, entry.name)
        const variants = (await fileNames(dirPath, '-sheet.json')).map(file => file.slice(0, -'-sheet.json'.length))
        const cssFileNames = await fileNames(path.join(dirPath, 'assets/css'), '.css')
        for (const variant of [undefined, ...variants]) {
            const htmlFileNames = await fileNames(path.join(dirPath, 'html', variant ?? ''), '.html')
            if (htmlFileNames.length === 0) continue
            sheets.push({ dir: entry.name, ...(variant == null ? {} : { variant }), htmlFileNames, cssFileNames })
        }
    }
    return sheets
}

/*Sorted, since the order is the order of the cells and of the cascade, and readdir promises none*/
export async function fileNames(dirPath: string, extension: string): Promise<string[]> {
    const entries = await fs.readdir(dirPath, { withFileTypes: true }).catch(() => [])
    return entries.filter(e => e.isFile() && e.name.endsWith(extension)).map(e => e.name).sort()
}

/**A sheet's metadata, its symbol manifest's path resolved against the game's folder.*/
export async function readSheetConfig(dirPath: string, variant?: string): Promise<{ metadata: Pick<CharacterSheetDocumentOptions, 'lang' | 'title' | 'description'> & { styleSheets?: string[] }, symbolManifest?: string }> {
    const { symbolManifest, ...metadata } = JSON.parse(await fs.readFile(path.join(dirPath, variant == null ? 'sheet.json' : `${variant}-sheet.json`), 'utf8'))
    return { metadata, symbolManifest: symbolManifest == null ? undefined : path.resolve(dirPath, symbolManifest) }
}

export const libDir = path.join(repoRoot, 'lib')

/**
 * The files in `dir` the sheet's two scripts load only after others: every chunk they import statically, however
 * deep, and the wasm a chunk of those fetches, see characterSheetDocument's preloads
 */
export async function libPreloads(dir = libDir): Promise<string[]> {
    const chunks = new Set<string>()
    const wasm = new Set<string>()
    const visit = async (file: string) => {
        const code = await fs.readFile(path.join(dir, file), 'utf8')
        for (const found of code.match(/[\w-]+\.wasm/g) ?? []) wasm.add(found)
        const imported = Array.from(code.matchAll(/\b(?:from|import)\s*["'`]\.\/([^"'`]+\.js)["'`]/g), ([, chunk]) => chunk!).filter(chunk => !chunks.has(chunk))
        imported.forEach(chunk => chunks.add(chunk))
        await Promise.all(imported.map(visit))
    }
    await Promise.all([componentsFile, loaderFile].map(visit))
    return [...[...chunks].sort(), ...wasm]
}

/**A complete sheet document, sharing the game's styles and runtime.*/
export async function buildSheet({ dir, variant, htmlFileNames, cssFileNames }: Sheet, { siteBase, sitePin }: SiteConfig, samplesRoot = root): Promise<string> {
    const dirPath = path.join(samplesRoot, dir)
    const sheetUrl = `${siteBase}${samplesPath}${dir}/`
    const { metadata: { styleSheets = [], ...metadata }, symbolManifest } = await readSheetConfig(dirPath, variant)
    const symbols = symbolManifest == null ? undefined : await buildSymbolLibrary(symbolManifest)

    const content = characterSheetContent(await Promise.all(htmlFileNames.map(async name => ({
        name,
        html: await fs.readFile(path.join(dirPath, 'html', variant ?? '', name), 'utf8'),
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
        joinPage: `${siteBase}samples/join.html`,
        preloads: await libPreloads(),
    })
}

export const upgradePagePath = path.join(repoRoot, 'samples/upgrade.html')

/**samples/upgrade.html, which moves saved sheets to the release sitePin names*/
export function buildUpgradePage({ siteBase, sitePin }: SiteConfig): string {
    return upgradeDocument(sitePin == null ? null : { siteBase, release: sitePin })
}

export const openPagePath = path.join(repoRoot, 'samples/open.html')

/**samples/open.html, which opens a saved sheet of `siteBase` or of a release of sitePin's repository in a new tab*/
export function buildOpenPage({ siteBase, sitePin }: SiteConfig): string {
    return openDocument({ siteBase, release: sitePin ?? null })
}

export const joinPagePath = path.join(repoRoot, 'samples/join.html')

/**samples/join.html, which asks a shared sheet's room for the sheet and opens it in a new tab as the open page does*/
export function buildJoinPage({ siteBase, sitePin }: SiteConfig): string {
    return joinDocument({ siteBase, release: sitePin ?? null })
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
    const mmr = path.join(repoRoot, mmrDir)
    return { commit: git(mmr, ['rev-parse', 'HEAD']), clean: git(mmr, ['status', '--porcelain']) === '' }
}
