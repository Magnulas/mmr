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
            name: "012 stridsvärden.html",
            html: "<mmr-table id='a'></mmr-table>\n<mmr-table id='b'></mmr-table>",
        }])

        expect(slotsOf(content)).toEqual(["slot1", "slot1"])
    })

    test("numbers the slots by the files' order rather than their names", () => {
        const content = characterSheetContent([
            { name: "003 attribut.html", html: "<mmr-table id='a'></mmr-table>" },
            { name: "004 karaktärsdrag.html", html: "<mmr-table id='b'></mmr-table>" },
        ])

        expect(slotsOf(content)).toEqual(["slot1", "slot2"])
    })

    test("keeps the files in the order they were given", () => {
        const content = characterSheetContent([
            { name: "002 rollpersonen.html", html: "<mmr-table id='a'></mmr-table>" },
            { name: "001 header.html", html: "<mmr-table id='b'></mmr-table>" },
        ])

        const host = document.createElement("div")
        host.innerHTML = content
        expect(Array.from(host.children, child => child.id)).toEqual(["a", "b"])
    })

    /*A sheet is built from the folder listing, which carries no nesting of its own*/
    test("leaves the markup of a fragment otherwise alone", () => {
        const content = characterSheetContent([{
            name: "023 magi.html",
            html: '<mmr-resize-handle draggable="true"><label contenteditable>Magi</label></mmr-resize-handle>',
        }])

        expect(content).toBe('<mmr-resize-handle draggable="true" slot="slot1"><label contenteditable="">Magi</label></mmr-resize-handle>')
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
        expect(() => characterSheetContent([{ name: "012 smärta.html", html: "\n" }])).toThrow("012 smärta.html")
    })

    test("resolves relative asset URLs against the base URL", () => {
        const content = characterSheetContent([{
            name: "001 header.html",
            html: '<svg><image href="assets/images/frame.png"></image><a href="#top"></a></svg><img src="https://example.com/a.png">',
        }], { baseUrl: "https://site.example/samples/docs/rpg/Eon-V/" })

        expect(content).toContain('href="https://site.example/samples/docs/rpg/Eon-V/assets/images/frame.png"')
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
        const host = build('<label>Namn</label><input id="name">')
        const label = host.querySelector("label")!
        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe(label.id)
        expect(label.htmlFor).toBe("name")
    })

    test("leaves clicking an editable label to editing it", () => {
        const host = build('<label contenteditable>Folkslag</label><input id="folk">')
        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe(host.querySelector("label")!.id)
        expect(host.querySelector("label")!.hasAttribute("for")).toBe(false)
    })

    test("names the fields of the next cell after a label alone in its cell", () => {
        const host = build('<table><tr><td><label>STY</label></td><td><input></td></tr></table>')
        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe(host.querySelector("label")!.id)
    })

    test("names every field in the element after the label", () => {
        const host = build('<label>Hugg</label><span><input type="number">T6+<input type="number"></span>')
        const id = host.querySelector("label")!.id
        expect(Array.from(host.querySelectorAll("input"), i => i.getAttribute("aria-labelledby"))).toEqual([id, id])
    })

    test("names a row's fields after its editable first cell", () => {
        const host = build('<table><tr><td contenteditable>Charm</td><td><input type="number"></td><td><input></td></tr></table>')
        const id = host.querySelector("td")!.id
        expect(id).not.toBe("")
        expect(Array.from(host.querySelectorAll("input"), i => i.getAttribute("aria-labelledby"))).toEqual([id, id])
    })

    test("leaves a field inside a label of its own alone", () => {
        const host = build('<label>Vapenarm</label><div><label><input type="radio">Höger</label></div>')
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
        const field = build('<input type="number" data-formula-selector-value="#a" data-formula-expression-value="a.value">')
        expect(field.classList.contains("rpg-derived")).toBe(true)
        expect(field.placeholder).toBe("—")
        expect(field.readOnly).toBe(false)
    })

    test("takes a radio a formula checks out of the tab order", () => {
        const field = build('<input type="radio" data-formula-selector-checked="#a" data-formula-expression-checked="a.value > 1">')
        expect(field.classList.contains("rpg-derived")).toBe(true)
        expect(field.getAttribute("aria-readonly")).toBe("true")
        expect(field.tabIndex).toBe(-1)
    })

    test("leaves the fields the player fills in alone", () => {
        expect(build('<input type="number">').outerHTML).toBe('<input type="number">')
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
            name: "001 vapen.html",
            html: "<table><thead><tr><th>Vapen</th><th>Skada</th></tr></thead><tbody><tr><td contenteditable>Svärd</td><td><input type='number'></td></tr></tbody></table>",
        }]))

        expect(nameOf(host, host.querySelector("input")!)).toEqual(["Svärd", "Skada"])
    })

    test("names a field in the first cell by its column's heading alone", () => {
        const host = parse(characterSheetContent([{
            name: "001 vapen.html",
            html: "<table><thead><tr><th>Vapen</th><th>Skada</th></tr></thead><tbody><tr><td><input></td><td><input type='number'></td></tr></tbody></table>",
        }]))

        const [nameField, damageField] = Array.from(host.querySelectorAll("input"))
        expect(nameOf(host, nameField)).toEqual(["Vapen"])
        expect(nameOf(host, damageField)).toEqual(["", "Skada"])
    })

    test("names a field by the headings over its own section, in a table heading each section", () => {
        const host = parse(characterSheetContent([{
            name: "001 vapen.html",
            html: "<table><thead><tr><th>Närstrid</th><th>Hugg</th></tr></thead><tbody><tr><td contenteditable>Svärd</td><td><input type='number'></td></tr></tbody>"
                + "<thead><tr><th>Avstånd</th><th>Räckvidd</th></tr></thead><tbody><tr><td contenteditable>Båge</td><td><input type='number'></td></tr></tbody></table>",
        }]))

        const [melee, ranged] = Array.from(host.querySelectorAll("input"))
        expect(nameOf(host, melee)).toEqual(["Svärd", "Hugg"])
        expect(nameOf(host, ranged)).toEqual(["Båge", "Räckvidd"])
    })

        test("leaves a table without column headings to the row's editable first cell", () => {
        const host = parse(characterSheetContent([{
            name: "001 vapen.html",
            html: "<table><tbody><tr><td contenteditable>Svärd</td><td><input></td></tr></tbody></table>",
        }]))

        expect(nameOf(host, host.querySelector("input")!)).toEqual(["Svärd"])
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
            name: "001 vapen.html",
            html: "<table><thead><tr><th>Vapen</th></tr></thead><tbody><tr><td><input aria-labelledby='own'></td></tr></tbody></table><span id='own'>Own</span>",
        }]))

        expect(host.querySelector("input")!.getAttribute("aria-labelledby")).toBe("own")
    })
})

describe("reachClickable", () => {
    test("makes a heading with an onclick focusable and clicked by Enter and Space", () => {
        const host = document.createElement("div")
        host.innerHTML = characterSheetContent([{ name: "001 a.html", html: "<h3 onclick=\"this.closest('details').open = false\">Attribut</h3>" }])
        const heading = host.querySelector("h3")!

        expect(heading.getAttribute("tabindex")).toBe("0")
        expect(heading.getAttribute("onkeydown")).toContain("this.click()")
        expect(heading.localName).toBe("h3")
    })

    test("leaves an element that sets its own tabindex alone", () => {
        const host = document.createElement("div")
        host.innerHTML = characterSheetContent([{ name: "001 a.html", html: '<h3 onclick="x()" tabindex="-1">Attribut</h3>' }])

        expect(host.querySelector("h3")!.hasAttribute("onkeydown")).toBe(false)
    })
})
