// @vitest-environment node
/**
 * A sheet is whatever samples/docs/rpg/ holds a folder of fragments for, built in the folder's order
 * against the site's base URL.
 */
import { describe, expect, test } from "vitest"
import fs from "fs/promises"
import os from "os"
import path from "path"
import { buildSheet, discoverSheets, fileNames, siteBase } from "./sheets"

async function gameFolder(root: string, name: string, fragments: Record<string, string>, css: string[] = []) {
    const dir = path.join(root, name)
    await fs.mkdir(path.join(dir, "html"), { recursive: true })
    await fs.mkdir(path.join(dir, "assets/css"), { recursive: true })
    for (const [file, html] of Object.entries(fragments)) await fs.writeFile(path.join(dir, "html", file), html)
    for (const file of css) await fs.writeFile(path.join(dir, "assets/css", file), "")
    await fs.writeFile(path.join(dir, "sheet.json"), JSON.stringify({ lang: "sv", title: "Titel", description: "Beskrivning" }))
    return dir
}

describe("discoverSheets", () => {
    test("takes a folder with fragments and skips files and folders without them", async () => {
        const root = await fs.mkdtemp(path.join(os.tmpdir(), "sheets-"))
        await gameFolder(root, "Game", { "001 a.html": "<p></p>" })
        await fs.mkdir(path.join(root, "Empty"))
        await fs.writeFile(path.join(root, "notes.txt"), "")

        expect((await discoverSheets(root)).map(s => s.dir)).toEqual(["Game"])
    })
})

describe("fileNames", () => {
    test("takes only the files of the extension, sorted by code point", async () => {
        const dir = await fs.mkdtemp(path.join(os.tmpdir(), "names-"))
        for (const name of ["010 b.html", "009 a.html", "002 ä.html", "001 z.css", "003 c.html.bak"]) await fs.writeFile(path.join(dir, name), "")
        await fs.mkdir(path.join(dir, "004 d.html"))

        expect(await fileNames(dir, ".html")).toEqual(["002 ä.html", "009 a.html", "010 b.html"])
    })

    test("is empty for a folder that does not exist", async () => {
        expect(await fileNames("/nowhere/at/all", ".html")).toEqual([])
    })
})

describe("buildSheet", () => {
    test("makes the fragments' URLs absolute against the site's base and links the game's stylesheets", async () => {
        const root = await fs.mkdtemp(path.join(os.tmpdir(), "sheets-"))
        await gameFolder(root, "Game", { "001 a.html": '<img src="assets/images/frame.webp">' }, ["game.css"])
        const [sheet] = await discoverSheets(root)

        const html = await buildSheet(sheet, root)
        expect(html).toContain(`src="${siteBase}samples/docs/rpg/Game/assets/images/frame.webp"`)
        expect(html).toContain(`href="${siteBase}samples/docs/rpg/Game/assets/css/game.css"`)
        expect(html).toContain('<html lang="sv">')
    })
})
