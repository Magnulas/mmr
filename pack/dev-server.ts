/*
The server of pack/dev.ts, and the page route and shared headers the storybook middleware mounts too, so a sheet and
the upgrade, open and join pages are served the same way by both.
*/
import http from 'http'
import path from 'path'
import fs from 'fs/promises'

import { buildJoinPage, buildOpenPage, buildSheet, buildUpgradePage, discoverSheets, samplesPath, type SiteConfig } from './sheets'

const contentTypes: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.wasm': 'application/wasm',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
}

type Result = { status: number, type: string, body: string | Buffer }

const refused: Result = { status: 403, type: 'text/plain', body: 'Forbidden' }

/**A discovered sheet built from its fragments against `config`, or undefined for any other path.*/
export async function sheetResponse(urlPath: string, config: SiteConfig): Promise<Result | undefined> {
    const match = urlPath.match(new RegExp(`^/${samplesPath}([^/]+)/([^/]+)-sheet\\.html$`))
    const sheet = match == null ? undefined : (await discoverSheets()).find(s => s.dir === match[1] && (s.variant ?? 'character') === match[2])
    if (sheet == null) return undefined
    try {
        return { status: 200, type: contentTypes['.html'], body: await buildSheet(sheet, config) }
    } catch (e) {
        console.error(e)
        //A fragment that does not build is shown in the page rather than only in the terminal
        return { status: 500, type: 'text/plain; charset=utf-8', body: String(e) }
    }
}

/*Each names the site it is built for, in its policy or its embedded site, so the committed copy would refuse or misname this server*/
const sitePages: Record<string, (config: SiteConfig) => string> = {
    '/samples/upgrade.html': buildUpgradePage,
    '/samples/open.html': buildOpenPage,
    '/samples/join.html': buildJoinPage,
}

/**A sheet as `sheetResponse` builds it, or the upgrade, open or join page, built against `config`; undefined for any other path*/
export async function pageResponse(urlPath: string, config: SiteConfig): Promise<Result | undefined> {
    const page = sitePages[urlPath]
    return page == null ? sheetResponse(urlPath, config) : { status: 200, type: contentTypes['.html'], body: page(config) }
}

/**
 * As GitHub Pages does for what a sheet saved and opened from disk loads from here, and no more: any page the
 * developer visits meanwhile could otherwise read the whole working tree
 */
export function sharedHeaders(pathname: string | null): Record<string, string> {
    return pathname != null && (pathname.startsWith('/lib/') || pathname.startsWith('/samples/')) ? { 'Access-Control-Allow-Origin': '*' } : {}
}

export function send(res: http.ServerResponse, { status, type, body }: Result) {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' })
    res.end(body)
}

/**
 * Serves `repoRoot`, building a sheet from its fragments against `config` on each request. With `devBundles`, lib/ is
 * served from .cache/lib-dev where `npm run build-dev` has written a bundle newer than lib/'s.
 */
export function createDevServer({ repoRoot, devBundles, config }: { repoRoot: string, devBundles: boolean, config: SiteConfig }): http.Server {
    const devLib = path.join(repoRoot, '.cache/lib-dev')

    async function respond(urlPath: string): Promise<Result> {
        const page = await pageResponse(urlPath, config)
        if (page != null) return page

        let file = path.join(repoRoot, urlPath)
        if (forbidden(repoRoot, file)) return refused
        if (devBundles && urlPath.startsWith('/lib/')) file = await devBundleFor(file, path.join(devLib, urlPath.slice('/lib/'.length)))
        if ((await fs.stat(file).catch(() => null))?.isDirectory()) file = path.join(file, 'index.html')
        const body = await fs.readFile(file).catch(() => null)
        if (body == null) return { status: 404, type: 'text/plain', body: 'Not found' }
        return { status: 200, type: contentTypes[path.extname(file)] ?? 'application/octet-stream', body }
    }

    return http.createServer(async (req, res) => {
        let pathname: string | null = null
        let result: Result
        const port = req.socket.localPort
        //A page whose DNS name was rebound to 127.0.0.1 is same-origin with this server, so CORS alone does not keep it out
        if (![`localhost:${port}`, `127.0.0.1:${port}`].includes(req.headers.host ?? '')) result = refused
        else try {
            pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost/').pathname)
            result = await respond(pathname)
        } catch (e) {
            if (pathname == null) {
                result = { status: 400, type: 'text/plain', body: 'Bad request' }
            } else {
                console.error(e)
                result = { status: 500, type: 'text/plain; charset=utf-8', body: String(e) }
            }
        }
        for (const [name, value] of Object.entries(sharedHeaders(pathname))) res.setHeader(name, value)
        send(res, result)
    })
}

/** Whether `file` is outside `repoRoot` or has a part that starts with a dot (.git, .cache), by `pathApi`'s separators */
export function forbidden(repoRoot: string, file: string, pathApi: typeof path = path): boolean {
    const relative = pathApi.relative(repoRoot, file)
    return relative.startsWith('..') || pathApi.isAbsolute(relative) || relative.split(pathApi.sep).some(part => part.startsWith('.'))
}

/*The development bundle, while it is newer than lib/'s: a later `npm run build` must not be hidden by what an earlier build-dev left in .cache/*/
async function devBundleFor(libFile: string, devFile: string): Promise<string> {
    const [lib, dev] = await Promise.all([libFile, devFile].map(file => fs.stat(file).catch(() => null)))
    return dev != null && (lib == null || dev.mtimeMs >= lib.mtimeMs) ? devFile : libFile
}
