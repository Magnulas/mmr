// @vitest-environment node
/**
 * `storybook dev` builds each editor window's bundle from source, so every entry of kind 'window' needs its own
 * route; one without it is served from whatever lib/ was last built. A sheet is served at pack/dev.ts's path, which
 * also needs source resolution under Node's default conditions, without Vitest's resolver.
 */
import { expect, test } from "vitest"
import { execFile } from "node:child_process"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"
import { entries } from "./mmr-paths.js"
import expressMiddleWare from "../.storybook/middleware.js"

test("serves a bundle route for every editor window entry", () => {
    const routes: string[] = []
    expressMiddleWare({ use: () => {}, get: (route: string) => routes.push(route) })

    const windows = entries.filter(e => e.kind === "window")
    expect(windows.length).toBeGreaterThan(1)
    expect(routes.filter(route => route.endsWith(".bundle.js")).sort())
        .toEqual(windows.map(w => `/lib/${w.name}.bundle.js`).sort())
})

test("builds each sheet at the dev server's path, against the host asked, under Node's default conditions", async () => {
    await promisify(execFile)(process.execPath, ["--import", "tsx", "--input-type=module", "--eval", `
        import assert from 'node:assert/strict'
        const { default: middleware } = await import('./.storybook/middleware.js')
        const handlers = []
        middleware({ use: handler => handlers.push(handler), get() {} })
        const { discoverSheets } = await import('@mmr/site/pack/sheets')
        const sheets = await discoverSheets()
        assert.ok(sheets.length > 0)
        for (const sheet of sheets) {
            let status
            let body
            const headers = {}
            const response = {
                setHeader(name, value) { headers[name] = value },
                writeHead(code) { status = code; return this },
                end(html) { body = html },
            }
            const request = { url: '/samples/docs/rpg/' + encodeURIComponent(sheet.dir) + '/' + (sheet.variant ?? 'character') + '-sheet.html', headers: { host: '127.0.0.1:6006' } }
            let passed = false
            for (const handler of handlers) {
                passed = false
                await handler(request, response, () => { passed = true })
                if (!passed) break
            }
            assert.equal(status, 200, body)
            assert.equal(headers['Access-Control-Allow-Origin'], '*')
            assert.match(body, /id="character-sheet"/)
            assert.ok(body.includes('src="http://127.0.0.1:6006/lib/mmr.documents.js"'), 'built against the host asked')
        }
    `], { cwd: fileURLToPath(new URL("..", import.meta.url)), encoding: "utf8" })
}, 30_000)
