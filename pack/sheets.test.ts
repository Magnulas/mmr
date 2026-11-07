// @vitest-environment node
/**
 * A sheet is whatever samples/docs/rpg/ holds a folder of fragments for, built in the folder's order
 * against the site's base URL.
 */
import { describe, expect, test } from "vitest"
import fs from "fs/promises"
import path from "path"
import { buildJoinPage, buildOpenPage, buildSheet, buildUpgradePage, discoverSheets, fileNames, joinPagePath, jsDelivrRelease, libPreloads, repoRoot, root, openPagePath, siteConfig, upgradePagePath } from "./sheets"
import { checkAssets, markupUrls } from "./checks"
import { tempFolder, writeFiles } from "./temp-files"

const site = siteConfig()
const { siteBase } = site

async function gameFolder(root: string, name: string, fragments: Record<string, string>, css: string[] = []) {
    const dir = path.join(root, name)
    await writeFiles(dir, {
        ...Object.fromEntries(Object.entries(fragments).map(([file, html]) => [`html/${file}`, html])),
        ...Object.fromEntries(css.map(file => [`assets/css/${file}`, ""])),
        "sheet.json": JSON.stringify({ lang: "sv", title: "Titel", description: "Beskrivning" }),
    })
    return dir
}

describe("discoverSheets", () => {
    test("takes a folder with fragments and skips files and folders without them", async () => {
        const root = await tempFolder("sheets-", { "notes.txt": "" })
        await gameFolder(root, "Game", { "001 a.html": "<p></p>" })
        await fs.mkdir(path.join(root, "Empty"))

        expect((await discoverSheets(root)).map(s => s.dir)).toEqual(["Game"])
    })
})

describe("additional sheets", () => {
    test("discovers separate fragments and metadata while sharing the game's assets", async () => {
        const root = await tempFolder("sheets-")
        const dir = await gameFolder(root, "Game", { "001 a.html": '<p>Primary record</p>' }, ["game.css"])
        await writeFiles(dir, {
            "asset-sheet.json": JSON.stringify({ lang: "en", title: "Asset record", description: "An independent sheet" }),
            "html/asset/001 a.html": '<label>Name<input id="name"></label><img src="assets/icon.svg"><p>Asset details</p>',
            "assets/icon.svg": '<svg xmlns="http://www.w3.org/2000/svg"/>',
        })

        const sheets = await discoverSheets(root)
        expect(sheets.map(sheet => sheet.variant ?? "character")).toEqual(["character", "asset"])
        const primary = await buildSheet(sheets[0]!, site, root)
        const asset = await buildSheet(sheets[1]!, site, root)
        expect(primary).toContain("Primary record")
        expect(primary).not.toContain("Asset details")
        expect(asset).toContain("Asset record</title>")
        expect(asset).toContain("Asset details")
        expect(asset).not.toContain("Primary record")
        expect(asset).toContain(`href="${siteBase}samples/docs/rpg/Game/assets/css/game.css"`)
        expect(asset).toContain(`src="${siteBase}samples/docs/rpg/Game/assets/icon.svg"`)
    })
})

describe("fileNames", () => {
    test("takes only the files of the extension, sorted by code point", async () => {
        const dir = await tempFolder("names-", Object.fromEntries(["010 b.html", "009 a.html", "002 ä.html", "001 z.css", "003 c.html.bak"].map(name => [name, ""])))
        await fs.mkdir(path.join(dir, "004 d.html"))

        expect(await fileNames(dir, ".html")).toEqual(["002 ä.html", "009 a.html", "010 b.html"])
    })

    test("is empty for a folder that does not exist", async () => {
        expect(await fileNames("/nowhere/at/all", ".html")).toEqual([])
    })
})

describe("buildSheet", () => {
    test("embeds a document's library and renders static symbols without fetching at runtime", async () => {
        const root = await tempFolder("sheets-")
        const dir = await gameFolder(root, "Game", { "001 a.html": '<p><span data-mmr-symbol-library="test-symbols" data-mmr-symbol="spark" data-mmr-symbol-shortcode="spark">:spark:</span></p>' })
        await writeFiles(dir, {
            "sheet.json": JSON.stringify({ lang: "en", title: "Sheet", description: "", symbolManifest: "symbols.json" }),
            "symbols.json": JSON.stringify({ version: 1, library: "test-symbols", symbols: [{ id: "spark", label: "Spark", shortcodes: ["spark"], src: "assets/spark.svg" }] }),
            "assets/spark.svg": '<svg width="12" height="12"><path d="M0 0h12v12z"/></svg>',
        })
        const html = await buildSheet((await discoverSheets(root))[0]!, site, root)
        expect(html).toContain('<svg')
        expect(html).toContain('aria-label="Spark"')
        const config = JSON.parse(/<script type="application\/mmr\+json">(.*?)<\/script>/s.exec(html)![1]!)
        expect(config.symbols.library).toBe("test-symbols")
        expect(config.symbols.symbols[0].svg).toContain('viewBox="0 0 12 12"')
        expect(config).not.toHaveProperty("symbolManifest")
    })

    test("makes the fragments' URLs absolute against the site's base and links the game's stylesheets", async () => {
        const root = await tempFolder("sheets-")
        await gameFolder(root, "Game", { "001 a.html": '<img src="assets/images/frame.webp">' }, ["game.css"])
        const [sheet] = await discoverSheets(root)

        const html = await buildSheet(sheet, site, root)
        expect(html).toContain(`src="${siteBase}samples/docs/rpg/Game/assets/images/frame.webp"`)
        expect(html).toContain(`href="${siteBase}samples/docs/rpg/Game/assets/css/game.css"`)
        expect(html).toContain('<html lang="sv">')
    })

    test("builds against the site and pin it is given, rather than the process's", async () => {
        const root = await tempFolder("sheets-")
        await gameFolder(root, "Game", { "001 a.html": "<p></p>" })
        const given = { siteBase: "https://example.org/site/", sitePin: "https://cdn.jsdelivr.net/gh/o/r@0123456789012345678901234567890123456789/" }

        const html = await buildSheet((await discoverSheets(root))[0]!, given, root)
        expect(html).toContain('src="https://example.org/site/lib/mmr.documents.js"')
        expect(html).toContain(`"pin":${JSON.stringify({ from: given.siteBase, to: given.sitePin })}`)
    })

    test("keeps the symbol library the Eon sheets embed within its budget", async () => {
        const eon = (await discoverSheets()).find(sheet => sheet.dir === "Eon-III")!
        const config = /<script type="application\/mmr\+json">(.*?)<\/script>/s.exec(await buildSheet(eon, site))![1]!
        expect(config.length).toBeLessThan(400_000)
    }, 30_000)

    test("preloads the formula engine's wasm and the chunk that fetches it, from lib/", async () => {
        const lib = path.join(repoRoot, "lib")
        const wasm = (await fs.readdir(lib)).find(file => file.startsWith("formula_wasm_bg") && file.endsWith(".wasm"))!
        const preloads = await libPreloads()
        const fetching = await Promise.all(preloads.filter(file => file.endsWith(".js")).map(async file => (await fs.readFile(path.join(lib, file), "utf8")).includes(wasm) ? file : []))
        const [chunk] = fetching.flat()

        expect(preloads).toContain(wasm)
        expect(chunk).toBeDefined()
        const html = await buildSheet((await discoverSheets())[0]!, site)
        expect(html).toContain(`<link rel="preload" href="${siteBase}lib/${wasm}" as="fetch" type="application/wasm" crossorigin>`)
        expect(html).toContain(`<link rel="modulepreload" href="${siteBase}lib/${chunk}">`)
    }, 30_000)

    test("links only files that exist from each built sheet's shell", async () => {
        for (const sheet of await discoverSheets()) {
            const html = await buildSheet(sheet, site)
            expect(await checkAssets([{ file: sheet.dir, base: path.join(root, sheet.dir), urls: markupUrls(html) }], [], { siteBase, repoRoot })).toEqual([])
        }
    }, 30_000)
})

describe("buildUpgradePage", () => {
    test("links only files that exist", async () => {
        const source = { file: "samples/upgrade.html", base: path.dirname(upgradePagePath), urls: markupUrls(buildUpgradePage(site)) }
        expect(await checkAssets([source], [], { siteBase, repoRoot })).toEqual([])
    })
})

describe("buildOpenPage", () => {
    test("links only files that exist", async () => {
        const source = { file: "samples/open.html", base: path.dirname(openPagePath), urls: markupUrls(buildOpenPage(site)) }
        expect(await checkAssets([source], [], { siteBase, repoRoot })).toEqual([])
    })
})

describe("buildJoinPage", () => {
    test("links only files that exist", async () => {
        const source = { file: "samples/join.html", base: path.dirname(joinPagePath), urls: markupUrls(buildJoinPage(site)) }
        expect(await checkAssets([source], [], { siteBase, repoRoot })).toEqual([])
    })
})

describe("jsDelivrRelease", () => {
    test("names a GitHub Pages site's repository at a commit, and nothing for another host", () => {
        const commit = "0123456789abcdef0123456789abcdef01234567"
        expect(jsDelivrRelease("https://owner.github.io/repo/", commit)).toBe(`https://cdn.jsdelivr.net/gh/owner/repo@${commit}/`)
        expect(jsDelivrRelease("https://owner.github.io/", commit)).toBe(`https://cdn.jsdelivr.net/gh/owner/owner.github.io@${commit}/`)
        expect(jsDelivrRelease("https://example.org/sheets/", commit)).toBeNull()
    })
})
