// @vitest-environment node
/**
 * A symbol manifest is built into the library a sheet embeds: each drawing stripped of what its editor left in it,
 * and a manifest or drawing that is not one refused by name.
 */
import { describe, expect, test } from "vitest"
import path from "path"
//Installs the DOMParser the drawings are parsed with
import "./sheets"
import { buildSymbolLibrary } from "./symbols"
import { tempFolder } from "./temp-files"

/**A manifest of one symbol drawn by `svg`, with `fields` in place of its definition's*/
async function manifest(svg: string, fields: Record<string, unknown> = { src: "drawing.svg" }, symbols?: unknown): Promise<string> {
    const dir = await tempFolder("symbols-", {
        "drawing.svg": svg,
        "symbols.json": JSON.stringify({ version: 1, library: "test-symbols", symbols: symbols ?? [{ id: "mark", label: "Mark", shortcodes: ["mark"], ...fields }] }),
    })
    return path.join(dir, "symbols.json")
}

const editorSvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
    xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" id="svg1" viewBox="0 0 12 12" inkscape:version="1.3" sodipodi:docname="mark.svg">
    <metadata><rdf>authored</rdf></metadata>
    <sodipodi:namedview id="view1" pagecolor="#ffffff"/>
    <defs/>
    <path id="path1" inkscape:label="stroke" d="M0 0h12v12z"/>
</svg>`

describe("buildSymbolLibrary", () => {
    test("strips the editor's metadata, view, empty defs, ids and namespaces from a drawing", async () => {
        const [symbol] = (await buildSymbolLibrary(await manifest(editorSvg))).symbols
        expect(symbol!.svg).toContain('d="M0 0h12v12z"')
        expect(symbol!.svg).not.toMatch(/metadata|namedview|<defs|\sid=|xmlns:|inkscape|sodipodi/)
    })

    test("drops a traced drawing's specks and joins each run of paths painted alike, keeping the paint order", async () => {
        const traced = `<svg width="252" height="252">
<path style="fill:#000000; stroke:none;" d="M0 0L100 0L100 100z"/>
<path style="fill:#000000; stroke:none;" d="M100 100L200 100L200 200z"/>
<path style="fill:#5c5c5c; stroke:none;" d="M131.667 5.33333L132.333 5.66667L131.667 5.33333z"/>
<path style="fill:#ffffff; stroke:none;" d="M10 10L20 10L20 20z"/>
<path style="fill:#000000; stroke:none;" d="M30 30L40 30L40 40z"/>
</svg>`
        const [symbol] = (await buildSymbolLibrary(await manifest(traced))).symbols
        expect(Array.from(symbol!.svg.matchAll(/<path d="([^"]*)" fill="([^"]*)"/g), ([, d, fill]) => [fill, d])).toEqual([
            ["#000000", "M0 0L100 0L100 100zM100 100L200 100L200 200z"],
            ["#ffffff", "M10 10L20 10L20 20z"],
            ["#000000", "M30 30L40 30L40 40z"],
        ])
    })

    test("gives a drawing without a namespace the SVG one", async () => {
        const [symbol] = (await buildSymbolLibrary(await manifest('<svg width="12" height="12"><path d="M0 0h12v12z"/></svg>'))).symbols
        expect(symbol!.svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)
    })

    test.each([
        ["a drawing whose root is not svg", "<html/>", "Invalid symbol SVG source"],
        ["a drawing that does not parse", "<svg><path></svg>", "Invalid symbol SVG source"],
    ])("refuses %s", async (_, svg, message) => {
        await expect(buildSymbolLibrary(await manifest(svg))).rejects.toThrow(message)
    })

    test("refuses a symbol without the src of its drawing", async () => {
        await expect(buildSymbolLibrary(await manifest(editorSvg, {}))).rejects.toThrow("Missing symbol SVG source")
    })

    test("refuses a manifest whose symbols are not a list", async () => {
        await expect(buildSymbolLibrary(await manifest(editorSvg, {}, { mark: "drawing.svg" }))).rejects.toThrow("Invalid symbol manifest")
    })
})
