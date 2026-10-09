/*
Serves the site from the working tree, for editing a fragment or a stylesheet and reloading the real sheet.

A sheet is built from its fragments on each request, against this server rather than the published site,
so it loads this working copy's stylesheets and bundles. lib/ is served from .cache/lib-dev where
`npm run build-dev` has written a bundle newer than lib/'s, so running that alongside serves the library's source.
*/
import http from 'http'
import path from 'path'
import fs from 'fs/promises'

const port = Number(process.env.PORT ?? 8080)
const origin = `http://localhost:${port}/`
//Read by pack/sheets.ts when it is first imported
process.env.SITE_BASE = origin
const { buildSheet, discoverSheets, samplesPath } = await import('./sheets')

const repoRoot = path.join(import.meta.dirname, '..')
const devLib = path.join(repoRoot, '.cache/lib-dev')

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

async function respond(urlPath: string): Promise<{ status: number, type: string, body: string | Buffer }> {
    const sheetDir = urlPath.match(new RegExp(`^/${samplesPath}([^/]+)/character-sheet\\.html$`))?.[1]
    const sheet = sheetDir == null ? undefined : (await discoverSheets()).find(s => s.dir === sheetDir)
    if (sheet != null) return { status: 200, type: contentTypes['.html'], body: await buildSheet(sheet) }

    let file = path.join(repoRoot, urlPath)
    /*Only the working tree, and nothing in it that starts with a dot (.git, .cache)*/
    if (!file.startsWith(repoRoot + path.sep) || urlPath.split('/').some(segment => segment.startsWith('.'))) return { status: 403, type: 'text/plain', body: 'Forbidden' }
    if (urlPath.startsWith('/lib/')) file = await devBundleFor(file, path.join(devLib, urlPath.slice('/lib/'.length)))
    if ((await fs.stat(file).catch(() => null))?.isDirectory()) file = path.join(file, 'index.html')
    const body = await fs.readFile(file).catch(() => null)
    if (body == null) return { status: 404, type: 'text/plain', body: 'Not found' }
    return { status: 200, type: contentTypes[path.extname(file)] ?? 'application/octet-stream', body }
}

/*The development bundle, while it is newer than lib/'s: a later `npm run build` must not be hidden by what an earlier build-dev left in .cache/*/
async function devBundleFor(libFile: string, devFile: string): Promise<string> {
    const [lib, dev] = await Promise.all([libFile, devFile].map(file => fs.stat(file).catch(() => null)))
    return dev != null && (lib == null || dev.mtimeMs >= lib.mtimeMs) ? devFile : libFile
}

http.createServer(async (req, res) => {
    let result
    const pathname = decodeURIComponent(new URL(req.url ?? '/', origin).pathname)
    try {
        result = await respond(pathname)
    } catch (e) {
        console.error(e)
        //A fragment that does not build is shown in the page rather than only in the terminal
        result = { status: 500, type: 'text/plain; charset=utf-8', body: String(e) }
    }
    //As GitHub Pages does for what a sheet saved and opened from disk loads from here, and no more: any page the
    //developer visits meanwhile could otherwise read the whole working tree
    const shared = pathname.startsWith('/lib/') || pathname.startsWith('/samples/')
    res.writeHead(result.status, { 'Content-Type': result.type, 'Cache-Control': 'no-store', ...(shared ? { 'Access-Control-Allow-Origin': '*' } : {}) })
    res.end(result.body)
}).listen(port, '127.0.0.1', () => console.log(`Serving the site at ${origin}, lib/ from .cache/lib-dev where a bundle there is newer`))
