/*
The server of pack/dev.ts, which sets SITE_BASE to its own origin before importing this module, since pack/sheets.ts
reads it when it is first imported.
*/
import http from 'http'
import path from 'path'
import fs from 'fs/promises'

import { buildSheet, discoverSheets, samplesPath } from './sheets'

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

/**
 * Serves `repoRoot`, building a sheet from its fragments on each request. With `devBundles`, lib/ is served from
 * .cache/lib-dev where `npm run build-dev` has written a bundle newer than lib/'s.
 */
export function createDevServer({ repoRoot, devBundles }: { repoRoot: string, devBundles: boolean }): http.Server {
    const devLib = path.join(repoRoot, '.cache/lib-dev')

    async function respond(urlPath: string): Promise<Result> {
        const sheetDir = urlPath.match(new RegExp(`^/${samplesPath}([^/]+)/character-sheet\\.html$`))?.[1]
        const sheet = sheetDir == null ? undefined : (await discoverSheets()).find(s => s.dir === sheetDir)
        if (sheet != null) return { status: 200, type: contentTypes['.html'], body: await buildSheet(sheet) }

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
                //A fragment that does not build is shown in the page rather than only in the terminal
                result = { status: 500, type: 'text/plain; charset=utf-8', body: String(e) }
            }
        }
        //As GitHub Pages does for what a sheet saved and opened from disk loads from here, and no more: any page the
        //developer visits meanwhile could otherwise read the whole working tree, as it could without the Host check
        const shared = pathname != null && (pathname.startsWith('/lib/') || pathname.startsWith('/samples/'))
        res.writeHead(result.status, { 'Content-Type': result.type, 'Cache-Control': 'no-store', ...(shared ? { 'Access-Control-Allow-Origin': '*' } : {}) })
        res.end(result.body)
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
