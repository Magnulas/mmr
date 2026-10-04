/*
The built sheets in Chromium and Firefox (TEST-COVERAGE T5), through Playwright against pack/dev.ts, which serves them
from the working tree: `npm run test:sheets`, which needs `npx playwright install chromium firefox`. Kept out of
`npm test`, since it starts a server and two browsers.
*/
import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        environment: 'node',
        include: ['test/sheets/**/*.test.ts'],
        testTimeout: 60_000,
        hookTimeout: 60_000,
    },
})
