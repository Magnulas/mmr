import { defineConfig } from 'vitest/config'
import { defaultClientConditions, defaultServerConditions } from 'vite'
import { formulaWasmAlias } from '@mmr/data-formula/vitest-alias'

export default defineConfig({
    resolve: {
        /*Resolve the @mmr/* modules to their TypeScript source rather than their built dist*/
        conditions: ['source', ...defaultClientConditions],
        alias: [formulaWasmAlias],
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
