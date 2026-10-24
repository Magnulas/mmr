// @vitest-environment node
/**
 * `storybook dev` builds each editor window's bundle from source, so every entry of kind 'window' needs its own
 * route; one without it is served from whatever lib/ was last built.
 */
import { expect, test } from "vitest"
import { entries } from "./mmr-paths.js"
// @ts-expect-error JavaScript, loaded by storybook as is
import expressMiddleWare from "../.storybook/middleware.js"

test("serves a bundle route for every editor window entry", () => {
    const routes: string[] = []
    expressMiddleWare({ use: () => {}, get: (route: string) => routes.push(route) })

    const windows = entries.filter(e => e.kind === "window")
    expect(windows.length).toBeGreaterThan(1)
    expect(routes.filter(route => route.endsWith(".bundle.js")).sort())
        .toEqual(windows.map(w => `/lib/${w.name}.bundle.js`).sort())
})
