// @vitest-environment node
/**
 * The checks guard the published sheets against the mistakes the parser and the browser recover from in
 * silence, so each one is shown to catch its mistake and to let the valid form pass.
 */
import { describe, expect, test } from "vitest"
import fs from "fs/promises"
import path from "path"
import { tempFolder } from "./temp-files"
import { checkAssets, checkFormulas, checkPinnable, checkStylesheet, checkTags, checkWasmReferences, cssUrls, markupUrls, noProductionOrigin, parseSheet } from "./checks"
import { entries, libFileOf } from "./mmr-paths.js"

const messages = (findings: { message: string }[]) => findings.map(f => f.message)

describe("checkTags", () => {
    test.each([
        ["an end tag for an element that is not open", "<table><tr><td>a</div></tr></table>", "</div> closes nothing"],
        ["a stray end tag", "<div>a</label></div>", "</label> closes nothing"],
        ["an element left open", "<div><span>a</div>", "<span> is not closed before </div>"],
        ["an element never closed", "<div><p>a", "<div> is never closed"],
        ["a self-closed non-void element outside svg", "<div><span/>a</div>", "<span/> is not a void element"],
        ["a cell outside a row", "<table><thead><th>a</th></thead></table>", "<th> is in <thead> rather than in a <tr>"],
        ["a self-closed non-void element after a self-closed svg", "<div><svg/><span/></div>", "<span/> is not a void element"],
        ["a self-closed non-void element after a self-closed math", "<div><math/><span/></div>", "<span/> is not a void element"],
    ])("reports %s", (_, html, expected) => {
        expect(messages(checkTags("f.html", html)).join("\n")).toContain(expected)
    })

    test.each([
        ["an end tag implied by the parent closing", "<ul><li>a<li>b</ul>"],
        ["a self-closed element inside svg", "<svg><path d='M0 0'/></svg>"],
        ["a tag inside a textarea", "<textarea><b></textarea>"],
        ["cells in rows", "<table><thead><tr><th>a</th></tr></thead><tfoot><tr><td>b</td></tr></tfoot></table>"],
    ])("lets %s pass", (_, html) => {
        expect(checkTags("f.html", html)).toEqual([])
    })

    test("names the file and the line", () => {
        expect(messages(checkTags("x/y.html", "\n\n<div>"))).toEqual(["x/y.html:3 <div> is never closed"])
    })
})

describe("checkFormulas", () => {
    const sheet = (body: string) => `<!DOCTYPE html><html><body>${body}</body></html>`

    test("reports a selector without its expression", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><input data-fx-sel-value="#a">'))
        expect(messages(findings)).toEqual(['game: <input> value: has data-fx-sel-value but no data-fx-expr-value, so the formula never runs'])
    })

    test("reports an id no element has", () => {
        const findings = checkFormulas("game", sheet('<input id="out" data-fx-sel-value="#missing" data-fx-expr-value="missing.value">'))
        expect(messages(findings).join("\n")).toContain("names #missing, which no element of the sheet has")
    })

    test("reports an id on two elements", () => {
        const findings = checkFormulas("game", sheet('<input id="twice"><input id="twice">'))
        expect(messages(findings)).toEqual(['game: the id "twice" is on 2 elements, a formula reading it sees only the first'])
    })

    test("finds the ids inside :is(...), closest(...) and before an alias", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><input id="b"><input data-fx-sel-value=":is(#a, #b) -> both, closest(#c) input -> c, #a -> alias" data-fx-expr-value="Sum(both.value)">'))
        expect(messages(findings).filter(m => m.includes("names #"))).toEqual(['game: data-fx-sel-value=":is(#a, #b) -> both, closest(#c) input -> c, #a -> alias" names #c, which no element of the sheet has'])
    })

    test("reports a name the expression reads that no selector binds", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><input data-fx-sel-value="#a" data-fx-expr-value="a.value + b.value">'))
        expect(findings.map(f => f.level)).toEqual(["warning"])
        expect(messages(findings)[0]).toContain("'b' is not defined")
    })

    test("reports a selector the engine cannot parse", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><input data-fx-sel-value="#a >>> b" data-fx-expr-value="a.value">'))
        expect(findings.some(f => f.level === "error")).toBe(true)
    })

    test("lets a sound formula pass", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><tr><td><select></select></td><td><input data-fx-sel-value="#a, closest(tr) select! -> kind" data-fx-expr-value=\'If(kind.value = "x", a.value, 0)\'></td></tr>'))
        expect(findings).toEqual([])
    })

    test("lets each expression the README's formula style prescribes pass", async () => {
        const readme = await fs.readFile(path.join(import.meta.dirname, "../README.md"), "utf8")
        const style = /### Formula style\n([\s\S]*?)\n#/.exec(readme)![1]
        const expressions = Array.from(style.matchAll(/`([^`]*\.value[^`]*)`/g), match => match[1])
        expect(expressions.length).toBeGreaterThan(1)
        for (const expression of expressions) {
            const formula = `<input id="a"><input id="b"><select id="rng"></select><input data-fx-sel-value="#a, #b, #rng" data-fx-expr-value="${expression.replaceAll('"', "&quot;")}">`
            expect(checkFormulas("game", sheet(formula)).filter(f => f.level === "error"), expression).toEqual([])
        }
    })

    test("checks a field's formula where the definition it names supplies it", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><template id="shared" data-fx-sel-value="#a" data-fx-expr-value="a.value + b.value"></template><input data-fx-use="shared">'))
        expect(messages(findings)[0]).toContain("'b' is not defined")
    })

    test("reports a half pair the definition does not complete", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><template id="shared" data-fx-sel-value="#a"></template><input data-fx-use="shared">'))
        expect(messages(findings)).toEqual(['game: <input> value: has data-fx-sel-value but no data-fx-expr-value, so the formula never runs'])
    })

    test("reports a reference that names no definition, and one that names several", () => {
        const findings = checkFormulas("game", sheet('<p id="elsewhere"></p><input data-fx-use="gone"><input data-fx-use="elsewhere"><input data-fx-use="a b">'))
        expect(messages(findings).filter(m => m.includes("no <template>"))).toHaveLength(2)
        expect(messages(findings).join("\n")).toContain("names more than one definition")
    })

    test("reports an offset on a definition, which is one field's own adjustment", () => {
        const findings = checkFormulas("game", sheet('<template id="shared" data-fx-offset-value="2"></template><input data-fx-use="shared">'))
        expect(messages(findings).join("\n")).toContain("cannot be shared")
    })

    test("lists a definition no field reads", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><template id="shared" data-fx-sel-value="#a" data-fx-expr-value="a.value"></template>'))
        expect(findings).toEqual([{ level: "warning", message: 'game: <template id="shared"> defines formulas no field reads with data-fx-use' }])
    })

    test("lets a field reading a sound definition pass", () => {
        const findings = checkFormulas("game", sheet('<input id="a"><template id="shared" data-fx-sel-value="#a" data-fx-expr-value="a.value"></template><input data-fx-use="shared">'))
        expect(findings).toEqual([])
    })

    test("warns about a table with two heads", () => {
        const findings = checkFormulas("game", sheet('<table id="t"><thead></thead><tbody></tbody><thead></thead></table>'))
        expect(findings).toEqual([{ level: "warning", message: 'game: a <table id="t"> has 2 <thead>s, where html allows one' }])
    })
})

describe("checkAssets", () => {
    let dir: string
    const setup = async () => {
        dir = await tempFolder("assets-", { "assets/frame.png": "", "assets/a b.svg": "", "assets/fonts/unused.ttf": "" })
    }

    test("reports a relative file that does not exist", async () => {
        await setup()
        const findings = await checkAssets([{ file: "f.html", base: dir, urls: ["assets/missing.png"] }], [])
        expect(messages(findings)).toEqual(["f.html: assets/missing.png does not exist"])
    })

    test("ignores a query and a fragment, and decodes a percent-encoded name", async () => {
        await setup()
        const findings = await checkAssets([{ file: "f.html", base: dir, urls: ["assets/frame.png?v=1#x", "assets/a%20b.svg"] }], [])
        expect(findings).toEqual([])
    })

    test("lists an asset nothing references as a warning", async () => {
        await setup()
        const findings = await checkAssets([{ file: "f.html", base: dir, urls: ["assets/frame.png", "assets/a b.svg"] }], [path.join(dir, "assets")], { repoRoot: dir })
        expect(findings).toEqual([{ level: "warning", message: "assets/fonts/unused.ttf is not referenced by any sheet" }])
    })

    test("reads a URL under the site's base as a path in the repo", async () => {
        await setup()
        const findings = await checkAssets([{ file: "f.html", base: dir, urls: ["https://example.org/site/assets/frame.png", "https://example.org/site/assets/gone.png", "https://other.example/x.png"] }], [], { siteBase: "https://example.org/site/", repoRoot: dir })
        expect(messages(findings)).toEqual(["f.html: https://example.org/site/assets/gone.png does not exist"])
    })
})

describe("noProductionOrigin", () => {
    test("flags the origin in a source", () => {
        expect(noProductionOrigin("f.css", "url(https://magnulas.github.io/mmr/x.png)")).toHaveLength(1)
    })

    test("passes a source without it", () => {
        expect(noProductionOrigin("f.css", "url(../x.png)")).toEqual([])
    })
})

describe("checkStylesheet", () => {
    const sheets = [parseSheet('<!DOCTYPE html><html><body><div class="a"><input></div></body></html>')]

    test("warns about a selector that matches nothing", () => {
        expect(checkStylesheet("s.css", ".a { color: red } .b, .a > p { color: red }", sheets)).toEqual([
            { level: "warning", message: 's.css: ".b" matches nothing in the sheets' },
            { level: "warning", message: 's.css: ".a > p" matches nothing in the sheets' },
        ])
    })

    test("splits a list only at the commas outside parentheses", () => {
        expect(checkStylesheet("s.css", ":is(.a, .b) input { color: red }", sheets)).toEqual([])
    })

    test("ignores user-action states, pseudo-elements, :root and @-rules", () => {
        expect(checkStylesheet("s.css", "input:focus-visible, input:hover { x: y } ::part(cell) { x: y } :root { --t: 1 } @media (max-width: 600px) { .a { x: y } } @font-face { font-family: F }", sheets)).toEqual([])
    })

    test("checks a rule after a statement at-rule, and a rule inside a layer block", () => {
        expect(checkStylesheet("s.css", "@layer a, b;\n.missing { x: y }", sheets)).toEqual([{ level: "warning", message: 's.css: ".missing" matches nothing in the sheets' }])
        expect(checkStylesheet("s.css", "@import url(x.css);\n.missing { x: y }", sheets)).toHaveLength(1)
        expect(checkStylesheet("s.css", "@layer a { .missing { x: y } .a { x: y } }", sheets)).toEqual([{ level: "warning", message: 's.css: ".missing" matches nothing in the sheets' }])
    })

    test("checks a shared stylesheet against every sheet", () => {
        const other = parseSheet('<!DOCTYPE html><html><body><p></p></body></html>')
        expect(checkStylesheet("s.css", "p { x: y }", [...sheets, other])).toEqual([])
    })
})

describe("checkPinnable", () => {
    const base = "https://example.org/site/"

    test("passes URLs under the base and fragment links", () => {
        expect(checkPinnable("game", `<a href="${base}x.html"><img src="${base}a.png"><a href="#top">`, base)).toEqual([])
    })

    test("reports a URL a pin would miss", () => {
        expect(messages(checkPinnable("game", '<img src="https://other.example/a.png">', base))).toEqual(['game: <img src="https://other.example/a.png"> is not under https://example.org/site/, so a saved copy\'s pin would miss it'])
    })
})

describe("checkWasmReferences", () => {
    test("passes the one chunk referencing the wasm", async () => {
        const dir = await tempFolder("lib-", { "engine-abc.js": 'import "./formula_wasm_bg-abc.wasm"', "plain.bundle.js": "export {}" })
        expect(messages(await checkWasmReferences(dir))).toEqual([])
    })

    test("reports two scripts referencing the wasm, each of which would instantiate an engine", async () => {
        const dir = await tempFolder("lib-", { "engine.bundle.js": 'import "./formula_wasm_bg-abc.wasm"', "other.bundle.js": 'import "./formula_wasm_bg-abc.wasm"' })
        expect(messages(await checkWasmReferences(dir))).toEqual(["the formula engine's wasm is referenced by lib/engine.bundle.js and lib/other.bundle.js in lib/, rather than by the one chunk its entries share"])
    })

    test("reports a lib/ where no script references the wasm, as a build that dropped the engine", async () => {
        const dir = await tempFolder("lib-", { "plain.bundle.js": "export {}" })
        expect(messages(await checkWasmReferences(dir))).toEqual(["the formula engine's wasm is referenced by no script in lib/, rather than by the one chunk its entries share"])
    })

    test("leaves out the e-book's script, which carries its own engine", async () => {
        const book = entries.find(entry => entry.kind === "book")!
        const dir = await tempFolder("lib-", { "engine-abc.js": 'import "./formula_wasm_bg-abc.wasm"', [libFileOf(book)]: 'fetch("formula_wasm_bg-abc.wasm")' })
        expect(messages(await checkWasmReferences(dir))).toEqual([])
    })
})

describe("markupUrls", () => {
    test("reads href and src values double-quoted, single-quoted and unquoted", () => {
        expect(markupUrls(`<img src='a.png'><img src=b.png><a href="c.html"><img alt="x" src = "d.png">`)).toEqual(["a.png", "b.png", "c.html", "d.png"])
    })

    test("skips attributes that only end in href or src", () => {
        expect(markupUrls('<img data-src="a.png"><use xlink:href="#b">')).toEqual([])
    })
})

describe("cssUrls", () => {
    test("reads url() unquoted, quoted and padded with spaces", () => {
        expect(cssUrls(`a { background: url(a.png) } b { src: url('b.woff2') } c { mask: url( "c.svg" ) }`)).toEqual(["a.png", "b.woff2", "c.svg"])
    })
})
