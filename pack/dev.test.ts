// @vitest-environment node
/**
 * pack/dev.ts's server, on a free port over a temporary tree.
 */
import { afterEach, describe, expect, test } from "vitest"
import fs from "fs/promises"
import path from "path"
import type { AddressInfo } from "net"
import http, { type Server } from "http"
import { scriptJson } from "@mmr/common/markup"
import { createDevServer, forbidden, pageResponse } from "./dev-server"
import { tempFolder, writeFiles } from "./temp-files"

let server: Server | undefined

afterEach(() => new Promise<void>(resolve => server == null ? resolve() : server.close(() => resolve())))

async function serve(repoRoot: string, devBundles: boolean): Promise<string> {
    server = createDevServer({ repoRoot, devBundles, config: { siteBase: "http://localhost/" } })
    await new Promise<void>(resolve => server!.listen(0, "127.0.0.1", resolve))
    return `http://127.0.0.1:${(server.address() as AddressInfo).port}/`
}

/**The status of a GET for `url` sent with `host` as its Host header, which fetch does not let a caller set*/
function statusWithHost(url: string, host: string): Promise<number> {
    return new Promise((resolve, reject) => http.get(url, { headers: { host } }, res => { res.resume(); resolve(res.statusCode!) }).on("error", reject))
}

describe("createDevServer", () => {
    test("serves lib/'s bundle over a newer development bundle when development bundles are off", async () => {
        const repoRoot = await tempFolder("dev-", { "lib/x.js": "lib", ".cache/lib-dev/x.js": "dev" })
        const later = new Date(Date.now() + 60_000)
        await fs.utimes(path.join(repoRoot, ".cache/lib-dev/x.js"), later, later)

        const off = await serve(repoRoot, false)
        expect(await (await fetch(`${off}lib/x.js`)).text()).toBe("lib")
        await new Promise(resolve => server!.close(resolve))
        const on = await serve(repoRoot, true)
        expect(await (await fetch(`${on}lib/x.js`)).text()).toBe("dev")
    })

    test("answers a malformed percent-escape with 400 and keeps serving", async () => {
        const repoRoot = await tempFolder("dev-")
        await writeFiles(repoRoot, { "samples/index.html": "<p></p>" })
        const origin = await serve(repoRoot, false)

        expect((await fetch(`${origin}%E0%A4%A`)).status).toBe(400)
        expect((await fetch(`${origin}samples/`)).status).toBe(200)
    })

    test("refuses a request whose Host is not the loopback address it listens on", async () => {
        const repoRoot = await tempFolder("dev-", { "README.md": "notes" })
        const origin = await serve(repoRoot, false)
        const port = new URL(origin).port

        expect(await statusWithHost(`${origin}README.md`, `rebound.example:${port}`)).toBe(403)
        expect(await statusWithHost(`${origin}README.md`, `127.0.0.1:${port}`)).toBe(200)
        expect(await statusWithHost(`${origin}README.md`, `localhost:${port}`)).toBe(200)
    })
})

describe("forbidden", () => {
    const winRoot = "C:\\repo"

    test("refuses a dot entry reached through a backslash on Windows", () => {
        expect(forbidden(winRoot, path.win32.join(winRoot, "samples\\..\\.git\\config"), path.win32)).toBe(true)
    })

    test("refuses a path outside the root and allows one inside it", () => {
        expect(forbidden(winRoot, path.win32.join(winRoot, "..\\other\\file"), path.win32)).toBe(true)
        expect(forbidden(winRoot, path.win32.join(winRoot, "samples\\index.html"), path.win32)).toBe(false)
        expect(forbidden("/repo", path.posix.join("/repo", "/"), path.posix)).toBe(false)
    })
})

describe("pageResponse", () => {
    test("builds the upgrade, open and join pages against the host they are asked from, and nothing for another page", async () => {
        const config = { siteBase: "http://storybook.test/", sitePin: "https://cdn.test/gh/owner/repo@1/" }
        for (const page of ["upgrade", "open", "join"]) {
            const html = String((await pageResponse(`/samples/${page}.html`, config))!.body)
            expect(html).toContain(scriptJson({ siteBase: config.siteBase, release: config.sitePin }))
        }
        expect(await pageResponse("/samples/index.html", config)).toBeUndefined()
    })
})
