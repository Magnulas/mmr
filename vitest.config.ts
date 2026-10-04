import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import { defaultClientConditions, defaultServerConditions } from 'vite'

export default defineConfig({
    resolve: {
        /*Resolve the @mmr/* modules to their TypeScript source rather than their built dist*/
        conditions: ['source', ...defaultClientConditions],
        alias: [
            {
                /*As in the library's tests: the bundler build of the wasm needs a bundler, so tests load the
                same crate built for Node (`npm run build:wasm:node -w @mmr/data-formula`)*/
                find: /^.*\/wasm\/pkg\/formula_wasm$/,
                replacement: fileURLToPath(new URL('./mmr/packages/data-formula/wasm/pkg-node/formula_wasm.js', import.meta.url)),
            },
        ],
    },
    /*The pack/ tests run in the node environment, which resolves with these conditions instead*/
    ssr: {
        resolve: { conditions: ['source', ...defaultServerConditions] },
    },
    test: {
        environment: 'jsdom',
        include: ['src/**/*.test.ts', 'pack/**/*.test.ts'],
    },
})
