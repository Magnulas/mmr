/*
Serves the site from the working tree, for editing a fragment or a stylesheet and reloading the real sheet.

A sheet is built from its fragments on each request, against this server rather than the published site,
so it loads this working copy's stylesheets and bundles. lib/ is served from .cache/lib-dev where
`npm run build-dev` has written a bundle newer than lib/'s, so running that alongside serves the library's source;
SITE_DEV_LIB=0 serves lib/ alone, as the sheets suite does.
*/
import path from 'path'

const port = Number(process.env.PORT ?? 8080)
const origin = `http://localhost:${port}/`
//Read by pack/sheets.ts when it is first imported
process.env.SITE_BASE = origin
const { createDevServer } = await import('./dev-server')

const devBundles = process.env.SITE_DEV_LIB !== '0'
createDevServer({ repoRoot: path.join(import.meta.dirname, '..'), devBundles })
    .listen(port, '127.0.0.1', () => console.log(`Serving the site at ${origin}${devBundles ? ', lib/ from .cache/lib-dev where a bundle there is newer' : ''}`))
