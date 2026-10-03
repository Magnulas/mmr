/*
Builds the bundles the published sheets load from lib/, out of the mmr submodule's source.

One vite build per entry: vite's CLI takes a single config, and building the
entries together would hoist the code they share into chunks lib/ would then
also have to carry, so the entries are driven through the JS API instead.

Not vite's library mode, which inlines every asset into the bundle -- that
would base64 a copy of the 360kB wasm into each entry that reaches the formula
engine, instead of emitting it once beside them.
*/
import path from 'path'
import fs from 'fs/promises'
import { build, defaultClientConditions, normalizePath, type InlineConfig, type Plugin } from 'vite'
import wasm from 'vite-plugin-wasm'

import { entries, mmrDir } from './mmr-paths.js'

const __dirname = import.meta.dirname
/*The entries below are paths within mmr, which vite builds as its own root*/
const root = path.resolve(__dirname, '..', mmrDir)

const watch = process.argv.includes('--watch')
const mode = process.argv.includes('--mode=development') ? 'development' : 'production'
/*lib/ is committed and published as is, so unminified development bundles go elsewhere*/
const outDir = path.resolve(__dirname, mode === 'development' ? '../.cache/lib-dev' : '../lib')
const only = process.argv.find(a => a.startsWith('--only='))?.slice('--only='.length)

if (only != null && !entries.some(e => e.name === only)) {
    throw new Error(`--only=${only} names no entry, the entries are ${entries.map(e => e.name).join(', ')}`)
}

const bundleEntries = entries.filter(e => e.kind !== 'loader')
/*The script a sheet loads its hooks through. Not a bundle: it imports the entries above from lib/ at runtime,
so a sheet saved before a hook changed still picks up the change*/
const documentEntry = entries.find(e => e.kind === 'loader')!
const documentFileName = 'mmr.documents.js'

/*Leaves an import of an entry's source as an import of that entry's bundle beside the importer*/
function entryBundlesExternal(): Plugin {
    const bundles = new Map(bundleEntries.map(({ name, entry }) => [normalizePath(path.resolve(root, entry)), `./${name}.bundle.js`]))
    return {
        name: 'entry-bundles-external',
        enforce: 'pre',
        async resolveId(source, importer, options) {
            /*The build's own entry is built, not left external*/
            if (importer == null) return null
            const resolved = await this.resolve(source, importer, { ...options, skipSelf: true })
            const bundle = resolved && bundles.get(normalizePath(resolved.id))
            return bundle ? { id: bundle, external: true } : null
        },
    }
}

function configFor(name: string, entry: string, fileName = `${name}.bundle.js`, plugins: Plugin[] = []): InlineConfig {
    return {
        root,
        configFile: false,
        mode,
        /*A sheet loads lib/ from wherever it was published, so the wasm beside the bundle
        is referenced relative to the bundle rather than from the server root*/
        base: './',
        resolve: {
            /*Resolve the @mmr/* modules to their TypeScript source rather than their built dist, so the
            shipped bundle is esbuild's output of src and never depends on dist being fresh. Setting
            conditions replaces vite's defaults, so they are spread back in.*/
            conditions: ['source', ...defaultClientConditions],
        },
        /*wasm-pack's bundler target imports the .wasm as a module, which vite cannot resolve on its own*/
        plugins: [...plugins, wasm()],
        build: {
            outDir,
            /*lib/ holds the other entries' bundles, so no build may clear it*/
            emptyOutDir: false,
            target: 'es2022',
            minify: mode === 'production' ? 'esbuild' : false,
            copyPublicDir: false,
            /*The sheets load these from lib/ itself, not from a lib/assets subdirectory*/
            assetsDir: '',
            watch: watch ? {} : null,
            rollupOptions: {
                input: path.resolve(root, entry),
                /*The sheets import these entries; without this an app build tree-shakes away exports
                it can see no consumer for and leaves an empty bundle behind*/
                preserveEntrySignatures: 'strict',
                output: {
                    /*The editor window's script is loaded with a classic <script> by the document the editor host
                    writes, since a module script from a file:// page is refused, so it is built as one*/
                    format: entries.find(e => e.name === name)?.kind === 'window' ? 'iife' : 'es',
                    entryFileNames: fileName,
                    assetFileNames: '[name]-[hash][extname]',
                    /*Keeps each entry a single self-contained file under its own name*/
                    inlineDynamicImports: true,
                },
            },
        },
    }
}

for (const { name, entry } of bundleEntries.filter(e => !only || e.name === only)) {
    await build(configFor(name, entry))
}
if (!only || only === documentEntry.name) {
    await build(configFor(documentEntry.name, documentEntry.entry, documentFileName, [entryBundlesExternal()]))
}

/*Asset names carry a content hash, so a rebuild leaves the previous asset behind: drop every file in
lib/ that is neither a bundle built above nor referenced by one. Only after a full build, since a
partial one cannot tell which assets the bundles it skipped reference.*/
if (!only && !watch) {
    const bundleFiles = [...bundleEntries.map(({ name }) => `${name}.bundle.js`), documentFileName]
    const bundles = await Promise.all(bundleFiles.map(file => fs.readFile(path.join(outDir, file), 'utf8')))
    for (const file of await fs.readdir(outDir)) {
        if (!bundleFiles.includes(file) && !bundles.some(bundle => bundle.includes(file))) {
            await fs.rm(path.join(outDir, file))
        }
    }
}
