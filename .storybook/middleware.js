import fs from 'fs';
import express, { urlencoded } from 'express';
import path from 'path'
import esbuild from 'esbuild'
import { entries, mmrDir } from '@mmr/site/pack/mmr-paths.js'

const __dirname = import.meta.dirname

/*
The editor window loads its own script, so it needs a URL to load it from.
The published sheets point at the built lib/ bundle; storybook builds it here
instead, on request, so the window runs the same source the story does rather
than whatever was last written to lib/.
*/
const editorWindow = entries.find(e => e.kind === 'window')
const editorWindowEntry = path.join(__dirname, '..', mmrDir, editorWindow.entry)

/*`import css from './editor.css?raw'` as vite reads it: the file's text*/
const rawText = {
    name: 'raw-text',
    setup(build) {
        build.onResolve({ filter: /\?raw$/ }, (args) => ({
            path: path.resolve(args.resolveDir, args.path.slice(0, -'?raw'.length)),
            namespace: 'raw-text',
        }))
        build.onLoad({ filter: /.*/, namespace: 'raw-text' }, (args) => ({
            contents: fs.readFileSync(args.path, 'utf8'),
            loader: 'text',
        }))
    },
}

const expressMiddleWare = router => {
    router.use(express.json()); // Ensure request parsing

    /*
    A sheet saved out of a story is opened from the desktop, so it imports
    these hooks from a `file://` page -- a null origin, which the browser will
    not let reach across to this server unless the server says so. The
    published sheets are same-origin with the site's lib/ and need nothing.
    */
    router.use('/lib', (req, res, next) => {
        res.setHeader('Access-Control-Allow-Origin', '*')
        next()
    });

    /*Written with the node response API rather than express's: the router storybook hands over is not an express one*/
    router.get(`/lib/${editorWindow.name}.bundle.js`, async (req, res) => {
        let status = 200
        let body
        try {
            const built = await esbuild.build({
                entryPoints: [editorWindowEntry],
                bundle: true,
                /*A classic script, as the published bundle is: the entry of kind 'window' in pack/mmr-paths.js*/
                format: 'iife',
                target: 'es2022',
                /*Match the source condition vite resolves with, so this bundle can never
                come from a module's stale dist while the story it pairs with is built from src*/
                conditions: ['source', 'browser', 'module', 'import', 'default'],
                sourcemap: 'inline',
                write: false,
                plugins: [rawText],
            })
            body = built.outputFiles[0].text
        } catch (err) {
            console.error(err)
            status = 500
            //As a script, so the failure shows up in the editor window's console rather than as a blank page
            body = `console.error(${JSON.stringify(String(err))})`
        }
        res.writeHead(status, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' })
        res.end(body)
    });

    const samplesDir = path.resolve(__dirname, '../samples')
    router.get('/docs/*', (req, res, next) => {
        /*Resolved and contained: a path that escapes samples/ is not served, and a missing one is a 404*/
        let filePath = path.resolve(samplesDir, '.' + decodeURI(req.path))
        if (!filePath.startsWith(samplesDir + path.sep)) return res.status(403).end()
        let stats = fs.statSync(filePath, { throwIfNoEntry: false })
        if (stats == null) return res.status(404).end()
        if (stats.isDirectory()) {
            fs.readdir(filePath, (err, files) => {
                if (err) {
                    console.error(err)
                    res.status(500).json({ error: err.message });
                } else {
                    files.forEach(file => {
                        const p = path.join(filePath, file)
                        if (fs.lstatSync(p).isFile()) {
                            res.write(file)
                            res.write('\n')
                        }
                    });
                }
                res.end()
            });
        } else {
            if (filePath.endsWith(".css") || filePath.endsWith(".html")) {
                fs.readFile(filePath, 'utf8', (err, buffer) => {
                    if (err) {
                        console.error(err)
                        res.status(500).json({ error: err.message });
                    } else {
                        let body = buffer
                        if (filePath.endsWith(".html")) body = rootSheetRelativeUrls(body, req.path)
                        res.write(body)
                    }
                    res.end()
                })
            } else {
                next()
            }
        }
    });

};

/*
A sheet carries URLs relative to the folder its character-sheet.html sits in --
`html/`'s parent for one of the fragments that sheet is built from, the folder
itself for the sheet. A story injects that markup into /iframe.html instead, where
the browser resolves them against the server root, so root them at that folder here.
The samples stay standalone this way, with no absolute URL back to the published site.
*/
function rootSheetRelativeUrls(html, requestPath) {
    const dir = path.posix.dirname(requestPath)
    const sheetRoot = path.posix.basename(dir) === "html" ? path.posix.dirname(dir) : dir
    /*Absolute URLs, root-relative paths and fragments already resolve on their own, so they are left alone*/
    return html.replace(/(\s)(href|src)="(?![a-z][a-z0-9+.-]*:|[\/#])/gi, `$1$2="${sheetRoot}/`)
}

export default expressMiddleWare;