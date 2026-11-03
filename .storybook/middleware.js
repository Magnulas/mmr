import { Module } from 'module';
import express from 'express';
import path from 'path'
import { serveWindow } from '@mmr/story-tools/window-bundle'
import { entries, mmrDir } from '@mmr/site/pack/mmr-paths.js'

const __dirname = import.meta.dirname

/*
Whatever gives this process's plain `import()` the ability to load .ts files resolves them under
node's default package.json conditions, so a bare `@mmr/*` specifier (like the sheet route's import
of pack/dev-server.ts, below) or an internal `#` import lands on its dist build rather than its TypeScript
source. Only the dev server needs this: the browser side already resolves @mmr/* to source via
serveWindow's vite build and the vite config's `conditions`.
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

/*Loaded on the first request, once the resolve hook above is in place*/
const devServer = () => import('@mmr/site/pack/dev-server')

const expressMiddleWare = router => {
    /*
    The headers pack/dev.ts sends: a sheet saved out of a story is opened from the desktop, so it imports the hooks
    in lib/ and loads the fonts in samples/ from a `file://` page -- a null origin, which the browser will not let
    reach across to this server unless the server says so.
    */
    router.use(async (req, res, next) => {
        const { sharedHeaders } = await devServer()
        for (const [name, value] of Object.entries(sharedHeaders(new URL(req.url ?? '/', 'http://localhost/').pathname))) res.setHeader(name, value)
        next()
    });

    for (const editorWindow of editorWindows)
        serveWindow(router, editorWindow.name, path.join(__dirname, '..', mmrDir, editorWindow.entry))

    /*
    A game's character-sheet.html, and the upgrade, open and join pages, at the paths pack/dev.ts serves them at, built
    on each request against the host they were asked from: their links, policies and image URLs point at the samples/
    and lib/ that main.ts serves here, which would otherwise serve the committed pages built for the published site.
    */
    router.use(async (req, res, next) => {
        const { pageResponse, send } = await devServer()
        //A tagged release pins only a GitHub Pages site, never this host, so the pin is SITE_PIN's alone as in siteConfig
        const config = { siteBase: `http://${req.headers.host}/`, sitePin: process.env.SITE_PIN }
        const result = await pageResponse(new URL(req.url ?? '/', 'http://localhost/').pathname, config)
        if (result == null) return next()
        send(res, result)
    });

};

export default expressMiddleWare;