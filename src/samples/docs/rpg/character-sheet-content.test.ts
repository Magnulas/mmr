/**
 * A sheet's cells come from its `html/` folder: one cell per file, however many
 * fragments the file holds. `mmr-dynamic-grid` reads that off the slot names of
 * its children, so the whole of it rests on which elements get which slot.
 */

import { describe, expect, test } from "vitest"
import { characterSheetContent } from "./character-sheet-content"

function slotsOf(content: string): (string | null)[] {
    const host = document.createElement("div")
    host.innerHTML = content
    return Array.from(host.children, child => child.getAttribute("slot"))
}

describe("characterSheetContent", () => {
    test("gives every root element of a file the same slot", () => {
        const content = characterSheetContent([{
            name: "001 a.html",
            html: "<mmr-table id='a'></mmr-table>\n<mmr-table id='b'></mmr-table>",
        }])

        expect(slotsOf(content)).toEqual(["slot1", "slot1"])
    })

    test("numbers the slots by the files' order rather than their names", () => {
        const content = characterSheetContent([
            { name: "003 c.html", html: "<mmr-table id='a'></mmr-table>" },
            { name: "004 d.html", html: "<mmr-table id='b'></mmr-table>" },
        ])

        expect(slotsOf(content)).toEqual(["slot1", "slot2"])
    })

    test("keeps the files in the order they were given", () => {
        const content = characterSheetContent([
            { name: "002 b.html", html: "<mmr-table id='a'></mmr-table>" },
            { name: "001 a.html", html: "<mmr-table id='b'></mmr-table>" },
        ])

        const host = document.createElement("div")
        host.innerHTML = content
        expect(Array.from(host.children, child => child.id)).toEqual(["a", "b"])
    })

    test("leaves the markup of a fragment otherwise alone", () => {
        const content = characterSheetContent([{
            name: "001 a.html",
            html: '<mmr-resize-handle draggable="true"><label contenteditable>Label</label></mmr-resize-handle>',
        }])

        expect(content).toBe('<mmr-resize-handle draggable="true" slot="slot1"><label contenteditable="">Label</label></mmr-resize-handle>')
    })

    /*A document would move these into <head>, or drop them outside a table*/
    test.each([
        ["style", "<style>p { color: red }</style>"],
        ["link", '<link rel="stylesheet" href="a.css">'],
        ["meta", '<meta name="a" content="b">'],
        ["script", "<script>1</script>"],
        ["template", "<template><p></p></template>"],
        ["tr", "<tr><td></td></tr>"],
        ["td", "<td></td>"],
    ])("keeps a root <%s>", (tag, html) => {
        const content = characterSheetContent([{ name: "001 a.html", html }])

        expect(content.startsWith(`<${tag}`)).toBe(true)
    })

    test("refuses a file with no elements", () => {
        expect(() => characterSheetContent([{ name: "001 a.html", html: "\n" }])).toThrow("001 a.html")
    })

    test("resolves relative asset URLs against the base URL", () => {
        const content = characterSheetContent([{
            name: "001 a.html",
            html: '<svg><image href="assets/images/image.png"></image><a href="#top"></a></svg><img src="https://example.com/a.png">',
        }], { baseUrl: "https://site.example/samples/docs/rpg/game/" })

        expect(content).toContain('href="https://site.example/samples/docs/rpg/game/assets/images/image.png"')
        expect(content).toContain('href="#top"')
        expect(content).toContain('src="https://example.com/a.png"')
    })
})

describe("characterSheetContent's field names", () => {
    function build(html: string) {
        const host = document.createElement("div")
        host.innerHTML = characterSheetContent([{ name: "001 a.html", html: `<div>${html}</div>` }])
        return host
    }

    test("names the field after a label by it", () => {
        const host = build('<label>Label</label><input id="name">')
        const label = host.querySelector("label")!
        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe(label.id)
        expect(label.htmlFor).toBe("name")
    })

    describe("in a section", () => {
        const nameOf = (host: HTMLElement, field: Element) => field.getAttribute("aria-labelledby")?.split(" ").map(id => host.querySelector(`#${id}`)!)

        test("names a field in its summary by the summary's heading", () => {
            const host = build("<details><summary><h3>Heading</h3><input></summary><input><input></details>")
            expect(nameOf(host, host.querySelector("summary input")!)).toEqual([host.querySelector("h3")])
        })

        test("names a field in a summary without a heading by the summary", () => {
            const host = build("<details><summary>Heading <input></summary></details>")
            expect(nameOf(host, host.querySelector("input")!)).toEqual([host.querySelector("summary")])
        })

        test("names the only field of a section by its summary", () => {
            const host = build("<details><summary>Outer</summary><details><summary>Inner</summary><mmr-textarea></mmr-textarea></details></details>")
            expect(nameOf(host, host.querySelector("mmr-textarea")!)).toEqual([host.querySelector("details details > summary")])
        })

        test("leaves the fields of a section with several to the other rules", () => {
            const host = build("<details><summary>Heading</summary><mmr-textarea></mmr-textarea><mmr-textarea></mmr-textarea></details>")
            expect(Array.from(host.querySelectorAll("mmr-textarea"), field => nameOf(host, field))).toEqual([undefined, undefined])
        })
    })

    test("leaves clicking an editable label to editing it", () => {
        const host = build('<label contenteditable>Label</label><input id="field">')
        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe(host.querySelector("label")!.id)
        expect(host.querySelector("label")!.hasAttribute("for")).toBe(false)
    })

    test("names the fields of the next cell after a label alone in its cell", () => {
        const host = build('<table><tr><td><label>Label</label></td><td><input></td></tr></table>')
        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe(host.querySelector("label")!.id)
    })

    test("names every field in the element after the label", () => {
        const host = build('<label>Label</label><span><input type="number">+<input type="number"></span>')
        const id = host.querySelector("label")!.id
        expect(Array.from(host.querySelectorAll("input"), i => i.getAttribute("aria-labelledby"))).toEqual([id, id])
    })

    test("names a row's fields after its editable first cell", () => {
        const host = build('<table><tr><td contenteditable>Row</td><td><input type="number"></td><td><input></td></tr></table>')
        const id = host.querySelector("td")!.id
        expect(id).not.toBe("")
        expect(Array.from(host.querySelectorAll("input"), i => i.getAttribute("aria-labelledby"))).toEqual([id, id])
    })

    test("leaves a field inside a label of its own alone", () => {
        const host = build('<label>Label</label><div><label><input type="radio">Option</label></div>')
        expect(host.querySelector("input")!.hasAttribute("aria-labelledby")).toBe(false)
    })

    test("gives every label an id of its own across files", () => {
        const host = document.createElement("div")
        host.innerHTML = characterSheetContent([
            { name: "001 a.html", html: "<div><label>A</label><input></div>" },
            { name: "002 b.html", html: "<div><label>B</label><input></div>" },
        ])
        const ids = Array.from(host.querySelectorAll("label"), l => l.id)
        expect(new Set(ids).size).toBe(2)
    })
})

describe("characterSheetContent's derived fields", () => {
    function build(html: string) {
        const host = document.createElement("div")
        host.innerHTML = characterSheetContent([{ name: "001 a.html", html: `<div>${html}</div>` }])
        return host.querySelector("input")!
    }

    test("marks a number a formula fills in, and leaves it editable", () => {
        const field = build('<input type="number" data-fx-sel-value="#a" data-fx-expr-value="a.value">')
        expect(field.classList.contains("rpg-derived")).toBe(true)
        expect(field.placeholder).toBe("—")
        expect(field.readOnly).toBe(false)
    })

    test("takes a radio a formula checks out of the tab order", () => {
        const field = build('<input type="radio" data-fx-sel-checked="#a" data-fx-expr-checked="a.value > 1">')
        expect(field.classList.contains("rpg-derived")).toBe(true)
        expect(field.getAttribute("aria-readonly")).toBe("true")
        expect(field.tabIndex).toBe(-1)
    })

    test("leaves the fields the player fills in alone", () => {
        expect(build('<input type="number">').outerHTML).toBe('<input type="number">')
    })

    test("marks a field whose formula comes from a shared definition in another fragment", () => {
        const host = document.createElement("div")
        host.innerHTML = characterSheetContent([
            { name: "000 formler.html", html: '<template id="shared" data-fx-sel-value="#a" data-fx-expr-value="a.value"></template>' },
            { name: "001 a.html", html: '<div><input type="number" data-fx-use="shared"></div>' },
        ])
        const field = host.querySelector("input")!
        expect(field.classList.contains("rpg-derived")).toBe(true)
        expect(field.placeholder).toBe("—")
    })

    test.each([
        ["an expression without a selector", '<input type="number" data-fx-expr-value="1">'],
        ["an empty expression", '<input type="number" data-fx-sel-value="#a" data-fx-expr-value="">'],
    ])("leaves a field with %s alone, as no formula runs for it", (_, html) => {
        expect(build(html).classList.contains("rpg-derived")).toBe(false)
    })

    test("marks a field only once its own selector completes a shared definition's expression", () => {
        const host = document.createElement("div")
        host.innerHTML = characterSheetContent([
            { name: "000 formler.html", html: '<template id="shared" data-fx-expr-value="a.value"></template>' },
            { name: "001 a.html", html: '<div><input id="incomplete" data-fx-use="shared"><input id="complete" data-fx-use="shared" data-fx-sel-value="#a"></div>' },
        ])
        expect(host.querySelector("#incomplete")!.classList.contains("rpg-derived")).toBe(false)
        expect(host.querySelector("#complete")!.classList.contains("rpg-derived")).toBe(true)
    })

    test("gives a shared definition no slot, so the grid makes it no cell of its own", () => {
        const content = characterSheetContent([
            { name: "000 formler.html", html: '<template id="shared" data-fx-expr-value="1"></template>' },
            { name: "001 a.html", html: "<div></div>" },
        ])
        const host = document.createElement("div")
        host.innerHTML = content
        expect(host.querySelector("template")!.hasAttribute("slot")).toBe(false)
        expect(host.querySelector("div")!.getAttribute("slot")).toBe("slot2")
    })
})

describe("nameFields in tables", () => {
    const parse = (content: string) => {
        const host = document.createElement("div")
        host.innerHTML = content
        return host
    }
    const nameOf = (host: HTMLElement, field: Element) => field.getAttribute("aria-labelledby")!.split(" ").map(id => host.querySelector(`#${id}`)!.textContent!.trim())

    test("names a field by its row's first cell and its column's heading", () => {
        const host = parse(characterSheetContent([{
            name: "001 a.html",
            html: "<table><thead><tr><th>Column</th><th>Second</th></tr></thead><tbody><tr><td contenteditable>Row</td><td><input type='number'></td></tr></tbody></table>",
        }]))

        expect(nameOf(host, host.querySelector("input")!)).toEqual(["Row", "Second"])
    })

    test("names a field in a cell spanning columns by its row alone", () => {
        const host = parse(characterSheetContent([{
            name: "001 a.html",
            html: "<table><thead><tr><th>Column</th><th>Second</th><th>Third</th></tr></thead><tbody><tr><th scope='row'>Row</th><td colspan='2'><mmr-textarea></mmr-textarea></td></tr></tbody></table>",
        }]))

        expect(nameOf(host, host.querySelector("mmr-textarea")!)).toEqual(["Row"])
    })

    test("names a field after a cell spanning columns by the heading of its own column", () => {
        const host = parse(characterSheetContent([{
            name: "001 a.html",
            html: "<table><thead><tr><th>Column</th><th>Second</th><th>Third</th><th>Fourth</th></tr></thead><tbody><tr><th scope='row'>Row</th><td colspan='2'><mmr-textarea></mmr-textarea></td><td><input type='number'></td></tr></tbody></table>",
        }]))

        expect(nameOf(host, host.querySelector("input")!)).toEqual(["Row", "Fourth"])
    })

    test("names a field in the first cell by its column's heading alone", () => {
        const host = parse(characterSheetContent([{
            name: "001 a.html",
            html: "<table><thead><tr><th>Column</th><th>Second</th></tr></thead><tbody><tr><td><input></td><td><input type='number'></td></tr></tbody></table>",
        }]))

        const [nameField, valueField] = Array.from(host.querySelectorAll("input"))
        expect(nameOf(host, nameField)).toEqual(["Column"])
        expect(nameOf(host, valueField)).toEqual(["", "Second"])
    })

    test("names a field by the headings over its own section, a later section headed by its first body row", () => {
        const host = parse(characterSheetContent([{
            name: "001 a.html",
            html: "<table><thead><tr><th>First</th><th>First column</th></tr></thead><tbody><tr><td contenteditable>Row</td><td><input type='number'></td></tr></tbody>"
                + "<tbody><tr><th>Second</th><th>Second column</th></tr><tr><td contenteditable>Second row</td><td><input type='number'></td></tr></tbody></table>",
        }]))

        const [first, second] = Array.from(host.querySelectorAll("input"))
        expect(nameOf(host, first)).toEqual(["Row", "First column"])
        expect(nameOf(host, second)).toEqual(["Second row", "Second column"])
    })

        test("leaves a table without column headings to the row's editable first cell", () => {
        const host = parse(characterSheetContent([{
            name: "001 a.html",
            html: "<table><tbody><tr><td contenteditable>Row</td><td><input></td></tr></tbody></table>",
        }]))

        expect(nameOf(host, host.querySelector("input")!)).toEqual(["Row"])
    })

    test("names a counter by the heading of its section", () => {
        const host = parse(characterSheetContent([{
            name: "001 skador.html",
            html: "<details><summary><h2>Skador</h2></summary><div><mmr-state-counter max='3'></mmr-state-counter></div></details>",
        }]))

        expect(nameOf(host, host.querySelector("mmr-state-counter")!)).toEqual(["Skador"])
    })

    test("keeps a name a fragment gives itself", () => {
        const host = parse(characterSheetContent([{
            name: "001 a.html",
            html: "<table><thead><tr><th>Column</th></tr></thead><tbody><tr><td><input aria-labelledby='own'></td></tr></tbody></table><span id='own'>Own</span>",
        }]))

        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe("own")
    })
})

