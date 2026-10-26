import fs from 'fs';
import { Module } from 'module';
import express from 'express';
import path from 'path'
import esbuild from 'esbuild'
import { entries, mmrDir } from '@mmr/site/pack/mmr-paths.js'

const __dirname = import.meta.dirname

/*
Whatever gives this process's plain `import()` the ability to load .ts files resolves them under
node's default package.json conditions, so a bare `@mmr/*` specifier (like the sheet route's import
of pack/sheets.ts, below) or an internal `#` import lands on its dist build rather than its TypeScript
source. Only the dev server needs this: the browser side already resolves @mmr/* to source via this
file's own esbuild and the vite config's `conditions`.
*/
Module.register(`data:text/javascript,${encodeURIComponent(`
export async function resolve(specifier, context, nextResolve) {
    if (!specifier.startsWith('@mmr/') && !specifier.startsWith('#')) return nextResolve(specifier, context)
    return nextResolve(specifier, { ...context, conditions: [...context.conditions, 'source'] })
}
`)}`, import.meta.url)

/*
The editor windows load their own scripts, so each needs a URL to load it from.
The published sheets point at the built lib/ bundle; storybook builds it here
instead, on request, so the window runs the same source the story does rather
than whatever was last written to lib/.
*/
const editorWindows = entries.filter(e => e.kind === 'window')

/*`import css from './editor.css?raw'` as vite reads it: the file's text*/
const rawText = {
    name: 'raw-text',
    setup(build) {
        build.onResolve({ filter: /\?raw$/ }, async (args) => {
            /*Through esbuild's own resolution, so a package specifier like @mmr/editor-window/editor-theme.css?raw is found as well as a relative path*/
            const { path: resolved, errors } = await build.resolve(args.path.slice(0, -'?raw'.length), { kind: args.kind, resolveDir: args.resolveDir })
            return errors.length ? { errors } : { path: resolved, namespace: 'raw-text' }
        })
        build.onLoad({ filter: /.*/, namespace: 'raw-text' }, (args) => ({
            contents: fs.readFileSync(args.path, 'utf8'),
            loader: 'text',
        }))
    },
}

const expressMiddleWare = router => {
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

    /*A sheet is built against the host of the first request, so opened from another hostname (localhost for 127.0.0.1)
    its fonts are cross-origin, and a browser refuses those without this header*/
    router.use('/samples', (req, res, next) => {
        res.setHeader('Access-Control-Allow-Origin', '*')
        next()
    });

    /*Written with the node response API rather than express's: the router storybook hands over is not an express one*/
    for (const editorWindow of editorWindows) router.get(`/lib/${editorWindow.name}.bundle.js`, async (req, res) => {
        let status = 200
        let body
        try {
            const built = await esbuild.build({
                entryPoints: [path.join(__dirname, '..', mmrDir, editorWindow.entry)],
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

    /*
    A game's character-sheet.html, assembled by pack/sheets.ts as pack/build.ts and pack/dev.ts assemble it, against
    this server: its links and image URLs point at the samples/ and lib/ that main.ts serves here.
    */
    router.get('/sheet/:dir.html', async (req, res) => {
        //Read by pack/sheets.ts when it is first imported
        process.env.SITE_BASE ??= `http://${req.headers.host}/`
        const { buildSheet, discoverSheets } = await import('@mmr/site/pack/sheets')
        const sheet = (await discoverSheets()).find(s => s.dir === req.params.dir)
        if (sheet == null) return res.writeHead(404).end()
        let status = 200
        let body
        try {
            body = await buildSheet(sheet)
        } catch (err) {
            console.error(err)
            status = 500
            body = String(err)
        }
        res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
        res.end(body)
    });

};

export default expressMiddleWare;