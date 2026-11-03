/**
 * The shell every sheet is written in: what it declares comes from the options, escaped, and the
 * resources it loads come from the roots it is given.
 */
import { describe, expect, test } from "vitest"
import { CURRENT_SCHEMA } from "@mmr/document/migrations"
import { characterSheetDocument, type CharacterSheetDocumentOptions } from "./character-sheet-document"

const options: CharacterSheetDocumentOptions = {
    lang: "sv",
    title: "Titel",
    description: "Beskrivning",
    libRoot: "https://example.org/site/lib/",
    samplesRoot: "https://example.org/site/samples/",
    styleSheets: ["https://example.org/site/samples/docs/rpg/Game/assets/css/a.css", "https://example.org/site/samples/docs/rpg/Game/assets/css/b.css"],
    content: "<p>content</p>",
}

const parse = (html: string) => new DOMParser().parseFromString(html, "text/html")

describe("characterSheetDocument", () => {
    test("writes the language, title and description", () => {
        const doc = parse(characterSheetDocument(options))

        expect(doc.documentElement.lang).toBe("sv")
        expect(doc.title).toBe("Titel")
        expect(doc.querySelector('meta[name="description"]')?.getAttribute("content")).toBe("Beskrivning")
    })

    test("escapes the title and the description", () => {
        const html = characterSheetDocument({ ...options, title: "A <b> & co", description: 'Say "hi" <now>' })
        const doc = parse(html)

        expect(doc.title).toBe("A <b> & co")
        expect(doc.querySelector('meta[name="description"]')?.getAttribute("content")).toBe('Say "hi" <now>')
        expect(doc.querySelector("title b")).toBeNull()
    })

    test("titles the sheet after the character, keeping the static title while there is no name", async () => {
        const { compileDataFormula } = await import("@mmr/data-formula")
        const parsed = parse(characterSheetDocument({ ...options, title: 'A sheet\'s "quoted" \\ title', content: `<input id="name">` }))
        document.body.replaceChildren(...[...parsed.body.childNodes].map(node => document.importNode(node, true)))
        const title = parsed.querySelector("title")!
        const formula = compileDataFormula(title.getAttribute("data-fx-sel-text")!, title.getAttribute("data-fx-expr-text")!)

        expect(formula.evaluate(document.body)).toBe('A sheet\'s "quoted" \\ title')
        document.querySelector<HTMLInputElement>("#name")!.value = "a character"
        expect(formula.evaluate(document.body)).toBe("a character")
        formula.free()
        document.body.replaceChildren()
    })

    test("links the stylesheets in order, after rpg.css and before print.css", () => {
        const hrefs = Array.from(parse(characterSheetDocument(options)).querySelectorAll('link[rel="stylesheet"]'), link => link.getAttribute("href")!)

        const names = hrefs.map(href => href.split("/").pop())
        expect(names).toEqual(["mmr.default.css", "fonts.css", "rpg.css", "a.css", "b.css", "print.css"])
    })

    test("loads the two module scripts from the lib root", () => {
        const scripts = Array.from(parse(characterSheetDocument(options)).querySelectorAll("script[src]"), script => script.getAttribute("src"))

        expect(scripts).toEqual(["https://example.org/site/lib/mmr.bundle.js", "https://example.org/site/lib/mmr.documents.js"])
    })

    test("puts the module scripts before the config, so their download does not wait for its bytes", () => {
        const order = Array.from(parse(characterSheetDocument(options)).head.querySelectorAll("script"), script => script.getAttribute("src") ?? script.type)
        expect(order).toEqual(["https://example.org/site/lib/mmr.bundle.js", "https://example.org/site/lib/mmr.documents.js", "application/mmr+json"])
    })

    test("preloads the lib root's chunks as modules and its wasm as the engine fetches it, before the config", () => {
        const head = parse(characterSheetDocument({ ...options, preloads: ["trigger-abc.js", "formula_wasm_bg-abc.wasm"] })).head
        const links = Array.from(head.querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"], link[rel="preload"]'), link => [link.rel, link.getAttribute("href"), link.getAttribute("as"), link.getAttribute("crossorigin")])

        expect(links).toEqual([
            ["modulepreload", "https://example.org/site/lib/trigger-abc.js", null, null],
            ["preload", "https://example.org/site/lib/formula_wasm_bg-abc.wasm", "fetch", ""],
        ])
        expect(head.querySelector('link[rel="preload"] ~ script[type="application/mmr+json"]')).not.toBeNull()
    })

    test("declares the sheet as the one shared element, the schema it is built at, and the pin and join page when given them", () => {
        const pin = { from: "https://example.org/site/", to: "https://cdn.example/site@v1.0.0/" }
        const configOf = (html: string) => JSON.parse(parse(html).head.querySelector('script[type="application/mmr+json"]')!.textContent!)
        const share = [{ root: "#character-sheet" }]
        expect(configOf(characterSheetDocument({ ...options, pin }))).toEqual({ share, pin, schema: CURRENT_SCHEMA })
        expect(configOf(characterSheetDocument(options))).toEqual({ share, schema: CURRENT_SCHEMA })
        const joinPage = "https://example.org/site/samples/join.html"
        expect(configOf(characterSheetDocument({ ...options, joinPage }))).toEqual({ share, joinPage, schema: CURRENT_SCHEMA })
    })

    test("declares a Content-Security-Policy before any script, running scripts from the lib root and the pin's", () => {
        const pin = { from: "https://example.org/site/", to: "https://cdn.example/site@v1.0.0/" }
        const first = parse(characterSheetDocument({ ...options, pin })).querySelector('meta[http-equiv="Content-Security-Policy"], script')
        const scriptSrc = first?.getAttribute("content")?.split("; ").find(directive => directive.startsWith("script-src "))

        expect(scriptSrc).toBe("script-src https://example.org/site/lib/ https://cdn.example/site@v1.0.0/lib/ 'wasm-unsafe-eval'")
    })

    test("keeps an end tag in the pin's URLs from ending the script", () => {
        const html = characterSheetDocument({ ...options, pin: { from: "https://example.org/</script>/", to: "x" } })
        expect(parse(html).querySelectorAll("script")).toHaveLength(3)
    })
})
