/**
 * Each built sheet as a player meets it: it starts with no console error and every feature ok, a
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

/*The upgrade page, built with a release of the test's own beside the real one, and served by the test, never written into the published tree*/
const repoRoot = path.join(import.meta.dirname, "../..")
const upgradeRelease = { siteBase: "https://magnulas.github.io/mmr/", release: "https://cdn.example/gh/owner/repo@v2.0.0/" }

beforeAll(async () => {
    //As npm run dev starts it: the sheets import @mmr/document's source, which has no dist until a build. Node itself, so that
    //killing it stops the server; lib/ alone, the bundles the site publishes
    server = spawn(process.execPath, ["--import", "tsx", "--conditions=source", "pack/dev.ts"], { env: { ...process.env, PORT: String(port), SITE_DEV_LIB: "0" }, stdio: ["ignore", "ignore", "pipe"] })
    let stderr = ""
    server.stderr?.on("data", chunk => stderr += chunk)
    for (let tries = 0; tries < 120; tries++) {
        if (await fetch(origin).then(() => true, () => false)) return
        await new Promise(resolve => setTimeout(resolve, 250))
    }
    throw new Error(`pack/dev.ts did not start${stderr === "" ? "" : `:\n${stderr}`}`)
})

afterAll(async () => {
    if (server == null) return
    const exited = new Promise(resolve => server.once("exit", resolve))
    server.kill()
    await exited
    //expect.poll is for tests only
    let open = true
    for (let tries = 0; open && tries < 20; tries++) {
        open = await fetch(origin).then(() => true, () => false)
        if (open) await new Promise(resolve => setTimeout(resolve, 250))
    }
    expect(open, `pack/dev.ts still answers at ${origin}`).toBe(false)
})

test("the server serves lib/'s bundles, not those a development build left in .cache/", async () => {
    const served = Buffer.from(await (await fetch(`${origin}lib/mmr.bundle.js`)).arrayBuffer())
    expect(served.equals(await fs.readFile(path.join(repoRoot, "lib/mmr.bundle.js")))).toBe(true)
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
            const derived = document.querySelector('input[data-fx-sel-value*=".rustning"]')!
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
            const derived = document.querySelector('input[data-fx-sel-value^="closest(details) h3.attribute input!"]')!
            derived.setAttribute("data-test", "derived")
            derived.closest("details")!.querySelector("h3.attribute input")!.setAttribute("data-test", "source-0")
            derived.closest("tr")!.querySelector("td:nth-of-type(3) input")!.setAttribute("data-test", "source-1")
        },
        inputs: ["3", "2"],
        expected: "5",
    },
}

/*A load or a script the Content-Security-Policy refuses is a console error in every engine, so the tests that expect none cover the policy too*/
const reportViolations = () => document.addEventListener("securitypolicyviolation", event => console.error(`CSP: ${event.effectiveDirective} refused ${event.blockedURI}`))

/*
What markup can slip in, each recording into `ran` when it runs: an inline script, an event handler, a javascript: URL
and a string compiled as code. Playwright exempts the code it evaluates from the eval check, so a string timer, which
the page compiles itself, stands in for eval.
*/
async function injectScripts(followLink: boolean): Promise<string[]> {
    const ran: string[] = []
    Object.assign(window, { ran })
    document.body.insertAdjacentHTML("beforeend", `<img src="data:," onerror="ran.push('handler')"><a id="injected-link" href="javascript:void ran.push('url')">link</a>`)
    document.body.append(Object.assign(document.createElement("script"), { textContent: "ran.push('script')" }))
    setTimeout("ran.push('eval')" as unknown as () => void)
    if (followLink) document.getElementById("injected-link")!.click()
    await new Promise(resolve => setTimeout(resolve, 500))
    return [...new Set(ran)].sort()
}

for (const [engine, launcher] of [["chromium", chromium], ["firefox", firefox]] as const) describe(engine, () => {
    let browser: Browser

    beforeAll(async () => {
        browser = await launcher.launch()
    })

    afterAll(async () => {
        await browser?.close()
    })

    async function open(game: string, sheet = "character"): Promise<{ page: Page, errors: string[] }> {
        const page = await browser.newPage({ acceptDownloads: true })
        const errors: string[] = []
        page.on("console", message => { if (message.type() == "error") errors.push(message.text()) })
        page.on("pageerror", error => errors.push(String(error)))
        await page.addInitScript(reportViolations)
        //A test cannot answer a save picker, so Ctrl+S takes the download path every browser has
        await page.addInitScript(() => delete (window as { showSaveFilePicker?: unknown }).showSaveFilePicker)
        await page.goto(`${origin}samples/docs/rpg/${game}/${sheet}-sheet.html`)
        await page.waitForFunction(() => (document as { mmr?: { statuses?: unknown } }).mmr?.statuses != null)
        return { page, errors }
    }

    test("Traveller carried mass follows equipment, row inclusion and added rows", async () => {
        const { page, errors } = await open("Mongoose-Traveller-2nd-edition")
        const total = page.locator("#total-carried-mass")
        const equipment = page.locator(".equipment .mass-kg")
        const armour = page.locator(".armour .mass-kg").first()
        const weapon = page.locator(".weapons .mass-kg").first()
        const armourCarried = page.locator(".armour input.carried").first()
        const weaponCarried = page.locator(".weapons input.carried").first()

        await expect.poll(() => total.inputValue()).toBe("0")
        await equipment.nth(0).fill("2.5")
        await equipment.nth(1).fill("1.25")
        await armour.fill("6")
        await weapon.fill("3")
        await expect.poll(() => total.inputValue()).toBe("12.75")

        const equipmentCarried = page.locator(".equipment input.carried").first()
        await equipmentCarried.uncheck()
        await expect.poll(() => total.inputValue()).toBe("10.25")
        await equipment.nth(0).fill("4")
        await expect.poll(() => total.inputValue()).toBe("10.25")
        await equipmentCarried.check()
        await expect.poll(() => total.inputValue()).toBe("14.25")
        await equipment.nth(0).fill("2.5")
        await expect.poll(() => total.inputValue()).toBe("12.75")

        await armourCarried.uncheck()
        await expect.poll(() => total.inputValue()).toBe("6.75")
        await weaponCarried.uncheck()
        await expect.poll(() => total.inputValue()).toBe("3.75")
        await armour.fill("12")
        await expect.poll(() => total.inputValue()).toBe("3.75")
        await armourCarried.check()
        await expect.poll(() => total.inputValue()).toBe("15.75")
        await weapon.fill("1.5")
        await weaponCarried.check()
        await expect.poll(() => total.inputValue()).toBe("17.25")
        await equipment.nth(0).fill("")
        await expect.poll(() => total.inputValue()).toBe("14.75")

        await page.locator(".equipment tbody").evaluate(body => {
            const row = body.querySelector("tr")!.cloneNode(true) as HTMLTableRowElement
            row.querySelector<HTMLInputElement>(".mass-kg")!.value = "4.5"
            body.append(row)
        })
        await expect.poll(() => total.inputValue()).toBe("19.25")
        await page.locator(".equipment input.carried").last().uncheck()
        await expect.poll(() => total.inputValue()).toBe("14.75")
        await page.locator(".equipment input.carried").last().check()
        await expect.poll(() => total.inputValue()).toBe("19.25")
        await page.locator(".equipment tbody tr").last().evaluate(row => row.remove())
        await expect.poll(() => total.inputValue()).toBe("14.75")
        expect(errors).toEqual([])
        await page.close()
    })

    test("Traveller relationships expand to add portraits without losing their names or notes", async () => {
        const { page, errors } = await open("Mongoose-Traveller-2nd-edition")
        for (const title of ["Allies", "Contacts", "Rivals", "Enemies"]) {
            const name = page.locator(`input[aria-label="${title} 1: Name"]`)
            const person = page.locator("details.relationship-person").filter({ has: name })
            await name.fill("Test person")
            const notes = page.locator(`mmr-textarea[aria-label="${title} 1: Notes"]`)
            await notes.fill("First line")
            await notes.press("End")
            await notes.press("Enter")
            await notes.pressSequentially("Second line")
            await notes.press("Enter")
            await notes.pressSequentially("Third line")
            expect(await person.getAttribute("open")).toBeNull()
            await person.locator(":scope > summary").click({ position: { x: 5, y: 14 } })
            await person.locator("mmr-embed").waitFor({ state: "visible" })
            const chooser = page.waitForEvent("filechooser")
            await person.locator("mmr-embed").getByRole("button").click()
            await (await chooser).setFiles({
                name: "portrait.svg",
                mimeType: "image/svg+xml",
                buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="60"><rect width="40" height="60" fill="#526d7d"/></svg>'),
            })
            await person.locator("mmr-embed img").waitFor()
            await expect.poll(() => person.locator("mmr-embed img").evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
            await person.locator(":scope > summary").click({ position: { x: 5, y: 14 } })
            expect(await person.getAttribute("open")).toBeNull()
            expect(await name.inputValue()).toBe("Test person")
            expect(await notes.innerText()).toMatch(/^First line\n+Second line\n+Third line$/)
        }
        await page.setViewportSize({ width: 390, height: 844 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
        const download = page.waitForEvent("download")
        await page.locator('mmr-textarea[aria-label="Enemies 1: Notes"]').press("Control+s")
        await page.getByRole("button", { name: /web page/i }).click()
        const folder = await fs.mkdtemp(path.join(os.tmpdir(), "mmr-notes-"))
        const saved = path.join(folder, "saved.html")
        await (await download).saveAs(saved)
        const reopened = await browser.newPage()
        await reopened.goto(pathToFileURL(saved).href)
        await reopened.waitForFunction(() => (document as { mmr?: { statuses?: unknown } }).mmr?.statuses != null)
        for (const title of ["Allies", "Contacts", "Rivals", "Enemies"]) {
            expect(await reopened.locator(`mmr-textarea[aria-label="${title} 1: Notes"]`).innerText()).toMatch(/^First line\n+Second line\n+Third line$/)
        }
        expect(errors).toEqual([])
        await reopened.close()
        await page.close()
        await fs.rm(folder, { recursive: true })
    })

    for (const sheet of ["character", "fleet", "ship", "vehicle"]) test(`Traveller ${sheet} sections follow their fields' content widths`, async () => {
        const { page, errors } = await open("Mongoose-Traveller-2nd-edition", sheet)
        await page.setViewportSize({ width: 1600, height: 1000 })
        expect(await page.locator("mmr-dynamic-grid-cell").evaluateAll(cells => cells.every(cell => {
            const style = getComputedStyle(cell)
            return style.flexGrow === "0" && style.flexBasis === "auto"
        }))).toBe(true)

        for (const selector of ["#name", 'mmr-table input:not([type]), mmr-table input[type="text"]']) {
            const field = page.locator(selector).first()
            const section = field.locator('xpath=ancestor::details[parent::mmr-dynamic-grid]')
            const originalWidth = await section.evaluate(item => item.getBoundingClientRect().width)
            expect(await field.evaluate(input => input.getBoundingClientRect().width / parseFloat(getComputedStyle(input).fontSize))).toBeGreaterThan(6)
            await field.fill("Independent expeditionary fleet replenishment and logistics support vessel")
            await expect.poll(() => section.evaluate(item => item.getBoundingClientRect().width)).toBeGreaterThan(originalWidth + 20)
            expect(await field.evaluate(input => input.scrollWidth <= input.clientWidth + 1)).toBe(true)
            await field.fill("")
            await expect.poll(() => section.evaluate(item => item.getBoundingClientRect().width)).toBeLessThanOrEqual(originalWidth + 1)
        }

        await page.setViewportSize({ width: 390, height: 844 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
        expect(errors).toEqual([])
        await page.close()
    })

    test("Traveller fleet groups start in readable columns and remain movable", async () => {
        const { page, errors } = await open("Mongoose-Traveller-2nd-edition", "fleet")
        await page.setViewportSize({ width: 1600, height: 1000 })
        await expect.poll(() => page.evaluate(() => {
            const grid = document.querySelector("#character-sheet")!
            const sections = Array.from(grid.querySelectorAll<HTMLDetailsElement>(":scope > details"))
            const slots = [...new Set(sections.map(section => section.slot))]
            return slots.length > 0 && slots.every(slot => {
                const items = sections.filter(section => section.slot === slot)
                const bounds = items.map(item => item.getBoundingClientRect())
                const cell = grid.shadowRoot!.querySelector(`slot[name="${slot}"]`)!.parentElement!
                const frame = cell.getBoundingClientRect()
                const columns = new Set(bounds.map(box => Math.round(box.x))).size
                const overlap = bounds.some((a, i) => bounds.slice(i + 1).some(b =>
                    Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1
                    && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1))
                return columns >= 2 && !overlap
                    && bounds.every(box => box.width > 0 && box.right <= frame.left + cell.scrollWidth + 1)
            })
        })).toBe(true)

        expect(await page.locator(".fleet-grid-item").evaluateAll(items =>
            items.every(item => (item as HTMLElement).style.width === ""))).toBe(true)
        const squadron = page.locator(".squadron-section").first()
        const originalWidth = await squadron.evaluate(item => item.getBoundingClientRect().width)
        const shipName = squadron.locator("tbody input").first()
        await shipName.fill("Independent expeditionary fleet replenishment and logistics support vessel")
        await expect.poll(() => squadron.evaluate(item => item.getBoundingClientRect().width)).toBeGreaterThan(originalWidth)
        await shipName.fill("")
        await expect.poll(() => squadron.evaluate(item => item.getBoundingClientRect().width)).toBeLessThanOrEqual(originalWidth + 1)

        const order = await page.locator("#character-sheet").getAttribute("order")
        await page.locator(".squadron-section").first().evaluate(section => {
            const grid = document.querySelector("#character-sheet") as HTMLElement & { focusCell(item: Element): void }
            grid.focusCell(section)
        })
        await page.keyboard.press("Alt+ArrowRight")
        await expect.poll(() => page.locator("#character-sheet").getAttribute("order")).not.toBe(order)
        await page.setViewportSize({ width: 390, height: 844 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
        expect(errors).toEqual([])
        await page.close()
    })

    for (const sheet of ["fleet", "ship"]) test(`Traveller ${sheet} state counters respond to clicks and keys and survive saving`, async () => {
        const { page, errors } = await open("Mongoose-Traveller-2nd-edition", sheet)
        const counters = page.locator(sheet === "fleet" ? ".fighter-counter" : ".critical-counter")
        expect(await counters.count()).toBe(sheet === "fleet" ? 4 : 11)
        const counter = counters.first()
        expect(await counter.locator("[data-state]").count()).toBe(sheet === "fleet" ? 60 : 6)
        expect(await page.locator('input[type="checkbox"]').count()).toBe(0)
        expect(await counter.locator('[data-state="1"]').count()).toBe(0)

        const third = counter.locator('[data-value="3"]')
        await third.click()
        await expect.poll(() => counter.getAttribute("value")).toBe("3")
        expect(await counter.locator('[data-state="1"]').count()).toBe(3)
        await third.click()
        await expect.poll(() => counter.getAttribute("value")).toBe("2")
        await third.press("Space")
        await expect.poll(() => counter.getAttribute("value")).toBe("3")
        await page.setViewportSize({ width: 390, height: 844 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)

        const download = page.waitForEvent("download")
        await third.press("Control+s")
        await page.getByRole("button", { name: /web page/i }).click()
        const folder = await fs.mkdtemp(path.join(os.tmpdir(), "mmr-counter-"))
        const saved = path.join(folder, "saved.html")
        await (await download).saveAs(saved)
        const reopened = await browser.newPage()
        await reopened.goto(pathToFileURL(saved).href)
        await reopened.waitForFunction(() => (document as { mmr?: { statuses?: unknown } }).mmr?.statuses != null)
        const restored = reopened.locator(sheet === "fleet" ? ".fighter-counter" : ".critical-counter").first()
        await expect.poll(() => restored.getAttribute("value")).toBe("3")
        expect(await restored.locator('[data-state="1"]').count()).toBe(3)
        expect(errors).toEqual([])
        await reopened.close()
        await page.close()
        await fs.rm(folder, { recursive: true })
    })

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

        expect(await page.locator("textarea").count()).toBe(0)
        const notes = page.locator("mmr-textarea").first()
        await notes.evaluate(field => {
            for (let parent = field.parentElement; parent; parent = parent.parentElement)
                if (parent instanceof HTMLDetailsElement) parent.open = true
        })
        await notes.fill("First line\nSecond line")
        expect(await notes.innerText()).toMatch(/^First line\n+Second line$/)
        expect(await notes.evaluate(field => getComputedStyle(field).whiteSpace)).toBe("pre-wrap")
        expect(await notes.getAttribute("aria-labelledby")).toBeTruthy()

        const popup = page.waitForEvent("popup")
        await notes.press("F2")
        const editor = await popup
        await editor.waitForSelector(".ProseMirror")
        await editor.close()

        //Without a save picker, Ctrl+S asks for the format first
        const download = page.waitForEvent("download")
        await page.locator('[data-test="derived"]').press("Control+s")
        await page.getByRole("button", { name: /web page/i }).click()
        expect((await download).suggestedFilename()).toMatch(/\.html$/)

        expect(errors).toEqual([])

        //Sharing's main path: the saved file, sent and opened from disk, starts and still computes from what was typed
        const saved = path.join(await fs.mkdtemp(path.join(os.tmpdir(), "mmr-saved-")), "saved.html")
        await (await download).saveAs(saved)
        const reopened = await browser.newPage()
        const violations: string[] = []
        reopened.on("console", message => { if (message.text().startsWith("CSP:")) violations.push(message.text()) })
        await reopened.addInitScript(reportViolations)
        await reopened.goto(pathToFileURL(saved).href)
        await reopened.waitForFunction(() => (document as { mmr?: { statuses?: unknown } }).mmr?.statuses != null)
        const reopenedStatuses = await reopened.evaluate(() => (document as unknown as { mmr: { statuses: { name: string, ok: boolean }[] } }).mmr.statuses)
        expect(reopenedStatuses.filter(status => !status.ok)).toEqual([])
        const reopenedNotes = reopened.locator("mmr-textarea").first()
        await reopenedNotes.evaluate(field => {
            for (let parent = field.parentElement; parent; parent = parent.parentElement)
                if (parent instanceof HTMLDetailsElement) parent.open = true
        })
        expect(await reopenedNotes.innerText()).toMatch(/^First line\n+Second line$/)
        await expect.poll(() => reopened.locator('[data-test="derived"]').inputValue()).toBe(derived.expected)
        expect(violations).toEqual([])
        await reopened.close()
        await page.close()
        await fs.rm(path.dirname(saved), { recursive: true })
    })

    for (const game of ["Eon-III", "Eon-V"]) test(`${game} inserts its symbol shortcodes in the F2 editor and applies their SVG to the sheet`, async () => {
        const { page, errors } = await open(game)
        const field = page.locator("mmr-textarea").first()
        await field.evaluate(field => {
            for (let parent = field.parentElement; parent; parent = parent.parentElement)
                if (parent instanceof HTMLDetailsElement) parent.open = true
        })
        const popup = page.waitForEvent("popup")
        await field.press("F2")
        const editor = await popup
        const content = editor.locator(".ProseMirror")
        await content.waitFor()
        await content.pressSequentially(":astro:")
        await expect.poll(() => content.locator('[data-mmr-symbol="astro"] > svg').count()).toBe(1)
        await editor.getByRole("button", { name: "Apply", exact: true }).click()
        await expect.poll(() => field.locator('[data-mmr-symbol="astro"] > svg').count()).toBe(1)
        expect(await field.locator('[data-mmr-symbol="astro"]').getAttribute("data-mmr-symbol-library")).toBe("eon-aspects")
        expect(errors).toEqual([])
        await editor.close()
        await page.close()
    })

    test("Ctrl+S offers the e-book too, which is saved as a .epub", async () => {
        const { page, errors } = await open("Eon-V")
        const download = page.waitForEvent("download")
        await page.keyboard.press("Control+s")
        await page.getByRole("button", { name: /e-book/i }).click()
        //The e-book's options, as they start
        await page.getByRole("button", { name: /^save$/i }).click()
        expect((await download).suggestedFilename()).toMatch(/\.epub$/)
        expect(errors).toEqual([])
        await page.close()
    })

    for (const game of Object.keys(sheets)) test(`${game}: a field typed into and cleared leaves nothing to restore`, async () => {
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

    test("the Content-Security-Policy refuses the scripts markup slips in, which run without it", async () => {
        const { page } = await open("Eon-V")
        expect(await page.evaluate(injectScripts, true)).toEqual([])
        await page.close()

        const unprotected = await browser.newContext({ bypassCSP: true })
        const control = await unprotected.newPage()
        await control.goto(`${origin}samples/docs/rpg/Eon-V/character-sheet.html`)
        //Firefox crashes following a javascript: URL in a page Playwright lifts the policy from
        const followLink = engine != "firefox"
        expect(await control.evaluate(injectScripts, followLink)).toEqual(followLink ? ["eval", "handler", "script", "url"] : ["eval", "handler", "script"])
        await unprotected.close()
    })

    test("the upgrade page moves a saved sheet to its release, with a fresh room, and refuses a page that is no sheet", async () => {
        const page = await browser.newPage({ acceptDownloads: true })
        await page.route(`${origin}samples/upgrade-test.html`, route => route.fulfill({ contentType: "text/html", body: upgradeDocument(upgradeRelease) }))
        await page.goto(`${origin}samples/upgrade-test.html`)
        const saved = (await fs.readFile(path.join(repoRoot, "samples/docs/rpg/Eon-V/character-sheet.html"), "utf8"))
            .replace('id="character-sheet"', 'id="character-sheet" data-room="dom-shared-page/old" data-password="old"')

        const download = page.waitForEvent("download")
        await page.setInputFiles("#sheet", { name: "saved.html", mimeType: "text/html", buffer: Buffer.from(saved) })
        const upgraded = await fs.readFile(await (await download).path(), "utf8")
        expect(upgraded).toContain(`src="${upgradeRelease.release}lib/mmr.bundle.js"`)
        expect(upgraded).not.toContain("dom-shared-page/old")

        await page.setInputFiles("#sheet", { name: "note.html", mimeType: "text/html", buffer: Buffer.from("<p>a page</p>") })
        await expect.poll(() => page.textContent("#status")).toContain("not a character sheet")
        await page.close()
    })

    test("the upgrade page downloads nothing for a sheet already on its release, and says so of a file it cannot read", async () => {
        const page = await browser.newPage({ acceptDownloads: true })
        await page.route(`${origin}samples/upgrade-test.html`, route => route.fulfill({ contentType: "text/html", body: upgradeDocument(upgradeRelease) }))
        await page.goto(`${origin}samples/upgrade-test.html`)
        const downloads: unknown[] = []
        page.on("download", download => downloads.push(download))
        const latest = (await fs.readFile(path.join(repoRoot, "samples/docs/rpg/Eon-V/character-sheet.html"), "utf8"))
            .replaceAll(upgradeRelease.siteBase, upgradeRelease.release)

        await page.setInputFiles("#sheet", { name: "latest.html", mimeType: "text/html", buffer: Buffer.from(latest) })
        await expect.poll(() => page.textContent("#status")).toBe("latest.html is already on the latest release.")

        //A file the browser fails to read, as one deleted or locked after it was chosen
        await page.evaluate(() => {
            const file = new File([""], "unreadable.html", { type: "text/html" })
            Blob.prototype.text = () => Promise.reject(new DOMException("The file could not be read.", "NotReadableError"))
            const transfer = new DataTransfer()
            transfer.items.add(file)
            document.dispatchEvent(new DragEvent("drop", { dataTransfer: transfer, cancelable: true }))
        })
        await expect.poll(() => page.textContent("#status")).toBe("unreadable.html could not be read.")
        expect(downloads).toEqual([])
        await page.close()
    })

    test("Eon III dice fields add the Grundskada and carry flat points over into dice", async () => {
        const { page } = await open("Eon-III")
        await page.evaluate(() => document.querySelectorAll("details").forEach(details => (details as HTMLDetailsElement).open = true))
        //A damage cell's dice and flat fields, by the table (or Grundskada) it is in, its row, and its column
        const fields = (scope: string, column: number) => page.locator(`${scope} .ob-dice`).nth(column).locator("input[type=number]")
        const weapon = (type: number) => fields("#narstridsvapen tbody tr:first-child", type)
        const base = (type: number) => fields("#grundskada", type)
        const shown = async (cell: ReturnType<typeof weapon>) => [await cell.nth(0).inputValue(), await cell.nth(1).inputValue()]
        const [melee, shield] = [0, 0]

        await base(melee).nth(1).fill("3")
        await expect.poll(() => shown(weapon(melee))).toEqual(["0", "3"])

        await base(melee).nth(1).fill("4")
        await expect.poll(() => shown(base(melee))).toEqual(["1", "0"])
        expect(await shown(weapon(melee))).toEqual(["1", "0"])

        await weapon(melee).nth(0).fill("3")
        await expect.poll(() => shown(weapon(melee))).toEqual(["3", "0"])
        expect(await shown(base(melee))).toEqual(["1", "0"])

        await weapon(melee).nth(1).fill("5")
        await expect.poll(() => shown(weapon(melee))).toEqual(["4", "1"])

        await base(1).nth(1).fill("2")
        await expect.poll(() => shown(fields("#skoldar tbody tr:first-child", shield))).toEqual(["0", "2"])
        await page.close()
    })

    test("Eon V adds its Grundskada to the melee weapons only, and carries over in every dice field", async () => {
        const { page } = await open("Eon-V")
        await page.evaluate(() => document.querySelectorAll("details").forEach(details => (details as HTMLDetailsElement).open = true))
        const cell = (scope: string, index: number) => page.locator(`${scope} .ob-dice`).nth(index).locator("input[type=number]")
        const shown = async (field: ReturnType<typeof cell>) => [await field.nth(0).inputValue(), await field.nth(1).inputValue()]
        const base = page.locator("#grundskada input[type=number]")
        const [skill, firstDamage, lastDamage] = [0, 1, 3]
        const melee = (index: number) => cell("tbody.narstrid tr:first-child", index)
        const ranged = (index: number) => cell("tbody.avstand tr:nth-child(2)", index)

        await base.nth(1).fill("5")
        await expect.poll(() => shown(base)).toEqual(["1", "1"])
        await expect.poll(() => shown(melee(firstDamage))).toEqual(["1", "1"])
        expect(await shown(melee(lastDamage))).toEqual(["1", "1"])
        expect(await shown(melee(skill))).toEqual(["0", "0"])
        expect(await shown(ranged(skill))).toEqual(["0", "0"])
        expect(await shown(ranged(1))).toEqual(["0", "0"])

        await melee(skill).nth(1).fill("6")
        await expect.poll(() => shown(melee(skill))).toEqual(["1", "2"])
        await melee(firstDamage).nth(0).fill("0")
        await expect.poll(() => shown(melee(firstDamage))).toEqual(["0", "1"])
        await page.close()
    })

    test("a copied Eon III item computes from its own fields, not the original's", async () => {
        const { page } = await open("Eon-III")
        const item = page.locator("mmr-dynamic-grid > *").filter({ has: page.locator('input[name="FÖR"]') })

        expect(await item.count()).toBe(1)
        await item.focus()
        await page.keyboard.press("Shift+F10")
        const duplicate = page.getByRole("menuitem", { name: /duplicate/i })
        await expect.poll(() => duplicate.count(), { timeout: 5000 }).toBe(1)
        await duplicate.click()
        const copies = page.locator("mmr-dynamic-grid > *").filter({ has: page.locator('input[name="FÖR"]') })
        await expect.poll(() => copies.count()).toBe(2)

        const leap = (index: number) => copies.nth(index).locator('input[data-fx-expr-value="FÖR.value*2"]')
        await page.evaluate(() => document.querySelectorAll("mmr-dynamic-grid > * details").forEach(details => (details as HTMLDetailsElement).open = true))
        await copies.nth(1).locator('input[name="FÖR"]').fill("20")
        await expect.poll(() => leap(1).inputValue()).toBe("40")
        expect(await leap(0).inputValue()).not.toBe("40")
        await page.close()
    })
})
