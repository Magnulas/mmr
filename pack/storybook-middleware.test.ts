// @vitest-environment node
/**
 * `storybook dev` builds each editor window's bundle from source, so every entry of kind 'window' needs its own
 * route; one without it is served from whatever lib/ was last built. Sheet routes also need source resolution
 * under Node's default conditions, without Vitest's resolver.
 */
import { expect, test } from "vitest"
import { execFile } from "node:child_process"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"
import { entries } from "./mmr-paths.js"
// @ts-expect-error JavaScript, loaded by storybook as is
import expressMiddleWare from "../.storybook/middleware.js"

test("serves a bundle route for every editor window entry", () => {
    const routes: string[] = []
    expressMiddleWare({ use: () => {}, get: (route: string) => routes.push(route) })

    const windows = entries.filter(e => e.kind === "window")
    expect(windows.length).toBeGreaterThan(1)
    expect(routes.filter(route => route.endsWith(".bundle.js")).sort())
        .toEqual(windows.map(w => `/lib/${w.name}.bundle.js`).sort())
})

test("builds sheet routes from source under Node's default conditions", async () => {
    await promisify(execFile)(process.execPath, ["--import", "tsx", "--input-type=module", "--eval", `
        import assert from 'node:assert/strict'
        const { default: middleware } = await import('./.storybook/middleware.js')
        const routes = new Map()
        middleware({ use() {}, get: (path, handler) => routes.set(path, handler) })
        const { discoverSheets } = await import('@mmr/site/pack/sheets')
        const sheets = await discoverSheets()
        assert.ok(sheets.length > 0)
        for (const sheet of sheets) {
            let status
            let body
            const response = {
                writeHead(code) { status = code; return this },
                end(html) { body = html },
            }
            await routes.get('/sheet/:dir.html')({ headers: { host: '127.0.0.1:6006' }, params: { dir: sheet.dir } }, response)
            assert.equal(status, 200, body)
            assert.match(body, /id="character-sheet"/)
        }
    `], { cwd: fileURLToPath(new URL("..", import.meta.url)), encoding: "utf8" })
}, 30_000)
