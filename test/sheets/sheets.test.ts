/**
 * Each built sheet as a player meets it (TEST-COVERAGE T5): it starts with no console error and every feature ok, a
 * typed value reaches the field computed from it, and Ctrl+S saves a file. Runs through vitest.sheets.config.ts.
 */

import { spawn, type ChildProcess } from "node:child_process"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { afterAll, beforeAll, describe, expect, test } from "vitest"
import { chromium, firefox, type Browser, type Page } from "playwright"

import { upgradeDocument } from "@mmr/site/src/samples/upgrade/upgrade-document"

const port = 8000 + Math.floor(Math.random() * 900)
const origin = `http://localhost:${port}/`
let server: ChildProcess

/*The upgrade page, built with a release of the test's own beside the real one*/
const repoRoot = path.join(import.meta.dirname, "../..")
const upgradeRelease = { siteBase: "https://magnulas.github.io/mmr/", release: "https://cdn.example/gh/owner/repo@v2.0.0/" }
const upgradePage = path.join(repoRoot, "samples/upgrade-test.html")

beforeAll(async () => {
    await fs.writeFile(upgradePage, upgradeDocument(upgradeRelease))
    server = spawn("npx", ["tsx", "pack/dev.ts"], { env: { ...process.env, PORT: String(port) }, stdio: "ignore" })
    for (let tries = 0; tries < 120; tries++) {
        if (await fetch(origin).then(() => true, () => false)) return
        await new Promise(resolve => setTimeout(resolve, 250))
    }
    throw new Error("pack/dev.ts did not start")
})

afterAll(async () => {
    server?.kill()
    await fs.rm(upgradePage, { force: true })
})

/**
 * A computed field of the sheet, its sources and what they are given: `mark` tags the field `derived` and each source
 * `source-{i}` in the page, `inputs` is typed into a source, or ticks it when it's `true`
 */
type Derived = { mark: () => void, inputs: readonly (string | true)[], expected: string }

/*Eon III: FÖR = floor((RÖR + TÅL + 10) / 4). Eon V: the load of the armour ticked as worn. MC: a skill's value, its attribute plus its expertise*/
const sheets: Record<string, Derived> = {
    "Eon-III": {
        mark: () => {
            document.getElementById("FÖR")!.setAttribute("data-test", "derived")
            ;["RÖR", "TÅL"].forEach((id, i) => document.getElementById(id)!.setAttribute("data-test", `source-${i}`))
        },
        inputs: ["10", "10"],
        expected: "7",
    },
    "Eon-V": {
        mark: () => {
            const derived = document.querySelector('input[data-formula-selector-value*=".rustning"]')!
            const row = derived.closest("mmr-dynamic-grid > *")!.querySelector(".rustning tbody tr")!
            derived.setAttribute("data-test", "derived")
            row.querySelector("td:first-of-type input")!.setAttribute("data-test", "source-0")
            row.querySelector("td:nth-of-type(5) > input")!.setAttribute("data-test", "source-1")
        },
        inputs: [true, "4"],
        expected: "4",
    },
    "Mutant-Chronicles-III": {
        mark: () => {
            const derived = document.querySelector('input[data-formula-selector-value^="closest(details) h3.attribute input!"]')!
            derived.setAttribute("data-test", "derived")
            derived.closest("details")!.querySelector("h3.attribute input")!.setAttribute("data-test", "source-0")
            derived.closest("tr")!.querySelector("td:nth-of-type(3) input")!.setAttribute("data-test", "source-1")
        },
        inputs: ["3", "2"],
        expected: "5",
    },
}

for (const [engine, launcher] of [["chromium", chromium], ["firefox", firefox]] as const) describe(engine, () => {
    let browser: Browser

    beforeAll(async () => {
        browser = await launcher.launch()
    })

    afterAll(async () => {
        await browser?.close()
    })

    async function open(game: string): Promise<{ page: Page, errors: string[] }> {
        const page = await browser.newPage({ acceptDownloads: true })
        const errors: string[] = []
        page.on("console", message => { if (message.type() == "error") errors.push(message.text()) })
        page.on("pageerror", error => errors.push(String(error)))
        //A test cannot answer a save picker, so Ctrl+S takes the download path every browser has
        await page.addInitScript(() => delete (window as { showSaveFilePicker?: unknown }).showSaveFilePicker)
        await page.goto(`${origin}samples/docs/rpg/${game}/character-sheet.html`)
        await page.waitForFunction(() => (document as { mmr?: { statuses?: unknown } }).mmr?.statuses != null)
        return { page, errors }
    }

    for (const [game, derived] of Object.entries(sheets)) test(`${game} starts, computes and saves`, async () => {
        const { page, errors } = await open(game)

        const statuses = await page.evaluate(() => (document as unknown as { mmr: { statuses: { name: string, ok: boolean }[] } }).mmr.statuses)
        expect(statuses.filter(status => !status.ok)).toEqual([])

        await page.evaluate(derived.mark)
        //Shown, so they can be typed into: a closed details hides its fields
        await page.evaluate(() => document.querySelectorAll("details:has([data-test])").forEach(details => (details as HTMLDetailsElement).open = true))
        for (const [i, input] of derived.inputs.entries()) {
            const source = page.locator(`[data-test="source-${i}"]`)
            if (input === true) await source.check()
            else await source.fill(input)
        }
        await expect.poll(() => page.locator('[data-test="derived"]').inputValue()).toBe(derived.expected)

        const download = page.waitForEvent("download")
        await page.locator('[data-test="derived"]').press("Control+s")
        expect((await download).suggestedFilename()).toMatch(/\.html$/)

        expect(errors).toEqual([])

        //Sharing's main path: the saved file, sent and opened from disk, starts and still computes from what was typed
        const saved = path.join(await fs.mkdtemp(path.join(os.tmpdir(), "mmr-saved-")), "saved.html")
        await (await download).saveAs(saved)
        const reopened = await browser.newPage()
        await reopened.goto(pathToFileURL(saved).href)
        await reopened.waitForFunction(() => (document as { mmr?: { statuses?: unknown } }).mmr?.statuses != null)
        const reopenedStatuses = await reopened.evaluate(() => (document as unknown as { mmr: { statuses: { name: string, ok: boolean }[] } }).mmr.statuses)
        expect(reopenedStatuses.filter(status => !status.ok)).toEqual([])
        await expect.poll(() => reopened.locator('[data-test="derived"]').inputValue()).toBe(derived.expected)
        await reopened.close()
        await page.close()
        await fs.rm(path.dirname(saved), { recursive: true })
    })

    for (const game of Object.keys(sheets)) test(`${game}: a field typed into and cleared leaves nothing to restore (A3)`, async () => {
        const { page } = await open(game)
        //The start settles (sharing joined or failed, a frame) before the page is taken as its file, see bootDocument
        await page.waitForTimeout(1500)
        const field = page.locator('mmr-dynamic-grid input[type="text"]:visible, mmr-dynamic-grid input:not([type]):visible').first()
        await field.fill("typed")
        await field.fill("")
        //Past the autosave delay (3 s)
        await page.waitForTimeout(3500)

        await page.reload()
        await page.waitForFunction(() => (document as { mmr?: { statuses?: unknown } }).mmr?.statuses != null)
        expect(await page.evaluate(() => document.body.innerText)).not.toMatch(/unsaved changes/i)
        await page.close()
    })

    for (const game of ["Eon-III", "Mutant-Chronicles-III"]) test(`${game} tints a locked cell, its panel colour notwithstanding`, async () => {
        const { page } = await open(game)
        const [locked, unlocked] = await page.evaluate(() => {
            const cells = [...document.querySelector("mmr-dynamic-grid")!.shadowRoot!.querySelectorAll("mmr-dynamic-grid-cell")] as (HTMLElement & { locked: boolean })[]
            cells[0]!.locked = true
            return cells.slice(0, 2).map(cell => getComputedStyle(cell).backgroundColor)
        })
        expect(locked).not.toBe(unlocked)
        await page.close()
    })

    test("the upgrade page moves a saved sheet to its release, with a fresh room, and refuses a page that is no sheet", async () => {
        const page = await browser.newPage({ acceptDownloads: true })
        await page.goto(`${origin}samples/upgrade-test.html`)
        const saved = (await fs.readFile(path.join(repoRoot, "samples/docs/rpg/Eon-V/character-sheet.html"), "utf8"))
            .replace('id="character-sheet"', 'id="character-sheet" data-room="shared-page/old" data-password="old"')

        const download = page.waitForEvent("download")
        await page.setInputFiles("#sheet", { name: "saved.html", mimeType: "text/html", buffer: Buffer.from(saved) })
        const upgraded = await fs.readFile(await (await download).path(), "utf8")
        expect(upgraded).toContain(`src="${upgradeRelease.release}lib/mmr.bundle.js"`)
        expect(upgraded).not.toContain("shared-page/old")

        await page.setInputFiles("#sheet", { name: "note.html", mimeType: "text/html", buffer: Buffer.from("<p>a page</p>") })
        await expect.poll(() => page.textContent("#status")).toContain("not a character sheet")
        await page.close()
    })

    test("a copied Eon III item computes from its own fields, not the original's (S1)", async () => {
        const { page } = await open("Eon-III")
        const item = page.locator("mmr-dynamic-grid > *").filter({ has: page.locator('input[name="FÖR"]') })

        await item.hover()
        await page.locator('mmr-draggable-control-panel [part~="copy"]').click()
        const copies = page.locator("mmr-dynamic-grid > *").filter({ has: page.locator('input[name="FÖR"]') })
        await expect.poll(() => copies.count()).toBe(2)

        const leap = (index: number) => copies.nth(index).locator('input[data-formula-expression-value="FÖR.value*2"]')
        await page.evaluate(() => document.querySelectorAll("mmr-dynamic-grid > * details").forEach(details => (details as HTMLDetailsElement).open = true))
        await copies.nth(1).locator('input[name="FÖR"]').fill("20")
        await expect.poll(() => leap(1).inputValue()).toBe("40")
        expect(await leap(0).inputValue()).not.toBe("40")
        await page.close()
    })
})
