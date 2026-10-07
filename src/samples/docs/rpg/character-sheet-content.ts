/**
 * Each html file in a character sheet's `html/` folder is one cell of its grid:
 * `mmr-dynamic-grid` makes a cell per slot name, so every root element of a
 * file gets the file's slot name and several fragments share one cell.
 *
 * Fields are named by the labels and headings beside them, see nameFields, and the ones a formula fills in are
 * marked, see markDerived.
 *
 * Called by mmr.github.io's `pack/sheets.ts`, which the storybook builds its sheets through too.
 */
/*
data-formula's attribute names, written out rather than imported: pack/build.ts and the storybook's node middleware
load this file without the "source" condition the @mmr packages' TypeScript sources are behind.
*/
const EXPRESSION_PREFIX = "data-fx-expr-"
const USE_ATTRIBUTE = "data-fx-use"

export interface CharacterSheetFragmentFile {
    /**The file's name within `html/`, ex "003 attribut.html"*/
    name: string
    html: string
}

export interface CharacterSheetContentOptions {
    /**
     * The URL of the folder the sheet sits in. The fragments' relative `href`s and `src`s are
     * resolved against it, so a sheet saved and opened elsewhere still finds its assets. Left
     * out, they stay relative.
     */
    baseUrl?: string
}

/**
 * Markup for the inside of `<mmr-dynamic-grid id="character-sheet">`, in the
 * order the files were given.
 *
 * Parsed rather than concatenated: only the html parser can say which tags are
 * root elements, and the output is what the browser would build anyway. Parsed
 * as a template's content, so `<style>`, `<tr>` and the like stay where the
 * fragment put them rather than where a document would move them.
 */
export function characterSheetContent(files: readonly CharacterSheetFragmentFile[], { baseUrl }: CharacterSheetContentOptions = {}): string {
    const doc = new DOMParser().parseFromString("", "text/html")
    let labelCount = 0
    const nextLabelId = () => `rpg-label-${++labelCount}`

    //Parsed in full before anything is marked: the shared formula definition a field points at is in another fragment than the field
    const fragments = files.map(file => {
        const template = doc.createElement("template")
        template.innerHTML = file.html
        if (template.content.children.length === 0) throw new Error(`${file.name} holds no elements`)
        return template.content
    })
    const definitions = sharedDefinitions(fragments)

    return fragments.map((content, index) => {
        const roots = Array.from(content.children)
        nameFields(content, nextLabelId)
        markDerived(content, definitions)

        if (baseUrl != null) {
            for (const element of content.querySelectorAll("[href], [src]")) {
                for (const name of ["href", "src"]) {
                    const url = element.getAttribute(name)
                    if (url != null && !url.startsWith("#")) element.setAttribute(name, new URL(url, baseUrl).href)
                }
            }
        }

        const slotName = fragmentSlotName(index)
        return roots.map(root => {
            //A shared formula definition is inert markup the fields point at, not an item of the grid, so it gets no slot and no cell
            if (root.localName !== "template") root.slot = slotName
            return root.outerHTML
        }).join("\n")
    }).join("\n")
}

/**The targets each shared formula definition computes, by its id: a field pointing at one is derived too, see markDerived*/
function sharedDefinitions(fragments: readonly DocumentFragment[]): Map<string, Set<string>> {
    const targetsOf = (definition: Element) => Array.from(definition.attributes, ({ name }) => name)
        .filter(name => name.startsWith(EXPRESSION_PREFIX))
        .map(name => name.slice(EXPRESSION_PREFIX.length))
    return new Map(fragments.flatMap(content =>
        Array.from(content.querySelectorAll("template[id]"), definition => [definition.id, new Set(targetsOf(definition))] as const)))
}

/**
 * Numbered by the file's place in the folder rather than named after it, so a
 * file can be renamed without its cell losing its place: `DynamicGrid.order`
 * and `DynamicGrid.locked` store slot names.
 */
function fragmentSlotName(index: number): string {
    return `slot${index + 1}`
}

const fieldSelector = "input:not([type=hidden]), select, textarea, mmr-state-counter"

/*
A screen reader announces a field by its name, and the sheets write the name beside the field rather than
around it. So the names are set through aria-labelledby, as a sighted reader finds them:
- a field in a table with column headings is named by its row's first cell and its column's heading
- each label names the fields it stands beside: the next element, or the fields in it; the fields of the
  next cell, for a label alone in its cell; the element before it, for a label written after its field
- the first cell of a table row, when it is text the player can edit, names the fields of that row
- a field in a section's summary, and a section's only field, is named by the summary's heading, or the summary
- a counter is named by the heading of its section
A plain label also gets `for` its one field with an id, so clicking it focuses the field; an editable label
doesn't, since clicking it is how its text is edited.
*/
function nameFields(root: DocumentFragment, nextLabelId: () => string) {
    const unnamed = (elements: Iterable<Element>) => Array.from(elements).filter(e => e.closest("label") == null && !e.hasAttribute("aria-labelledby"))
    const fieldsAt = (element: Element | null) => element == null ? [] : unnamed(element.matches(fieldSelector) ? [element] : element.querySelectorAll(fieldSelector))

    const name = (labels: Element[], fields: Element[]) => {
        if (fields.length === 0 || labels.length === 0) return
        for (const label of labels) if (!label.id) label.id = nextLabelId()
        for (const field of fields) field.setAttribute("aria-labelledby", labels.map(label => label.id).join(" "))
        const [label] = labels
        if (labels.length === 1 && label.localName === "label" && !label.hasAttribute("contenteditable") && !label.hasAttribute("for") && fields.length === 1 && fields[0].id) {
            label.setAttribute("for", fields[0].id)
        }
    }

    for (const body of Array.from(root.querySelectorAll("table > tbody"))) {
        const headings = headingsOf(body)
        if (headings.length === 0) continue
        for (const row of Array.from(body.querySelectorAll(":scope > tr"))) {
            const cells = Array.from(row.children)
            //A cell spanning columns has no one column heading to be named after
            const columnOf = (cell: Element, index: number) => headings[index] == null || (cell as HTMLTableCellElement).colSpan > 1 ? [] : [headings[index]]
            cells.forEach((cell, index) => name([...(index > 0 ? [cells[0]] : []), ...columnOf(cell, index)], unnamed(cell.querySelectorAll(fieldSelector))))
        }
    }
    for (const label of Array.from(root.querySelectorAll("label"))) {
        if (label.hasAttribute("for") || label.querySelector(fieldSelector) != null) continue
        const cell = label.parentElement
        const fields = fieldsAt(label.nextElementSibling).length > 0 ? fieldsAt(label.nextElementSibling)
            : cell?.matches("td, th") && cell.children.length === 1 ? fieldsAt(cell.nextElementSibling)
            : fieldsAt(label.previousElementSibling)
        name([label], fields)
    }
    for (const cell of Array.from(root.querySelectorAll("tr > td:first-child[contenteditable]"))) {
        if (cell.children.length > 0 || cell.textContent!.trim() === "") continue
        name([cell], unnamed(Array.from(cell.parentElement!.children).slice(1).flatMap(c => Array.from(c.querySelectorAll(fieldSelector)))))
    }
    const summaryHeading = (summary: Element) => summary.querySelector(":is(h1, h2, h3, h4, label, [contenteditable])") ?? summary
    //Innermost first, so a section's only field is named by its own summary rather than an enclosing one's
    for (const details of Array.from(root.querySelectorAll("details")).reverse()) {
        const summary = details.querySelector(":scope > summary")
        if (summary == null) continue
        name([summaryHeading(summary)], unnamed(summary.querySelectorAll(fieldSelector)))
        const fields = Array.from(details.querySelectorAll(fieldSelector)).filter(field => !summary.contains(field))
        if (fields.length === 1) name([summaryHeading(summary)], unnamed(fields))
    }
    for (const counter of unnamed(root.querySelectorAll("mmr-state-counter"))) {
        const heading = counter.closest("details")?.querySelector(":scope > summary :is(h1, h2, h3, h4, label)")
        if (heading != null) name([heading], [counter])
    }
}

/*
A field a formula fills in is told apart from one the player fills in, by the rpg-derived class rpg.css styles.
A number stays editable: the formula keeps the player's edit as an offset to what it computes. A radio or
checkbox would have the player's click undone, so it is taken out of reach of the pointer and the keyboard.
An empty one shows a dash, so it reads as "not worked out yet" rather than as a field to fill in.
*/
function markDerived(root: DocumentFragment, definitions: ReadonlyMap<string, ReadonlySet<string>>) {
    //A field's expression is its own, or that of the shared definition its data-fx-use points at
    const computes = (field: Element, target: string) =>
        field.hasAttribute(EXPRESSION_PREFIX + target) || (definitions.get(field.getAttribute(USE_ATTRIBUTE) ?? "")?.has(target) ?? false)

    for (const field of Array.from(root.querySelectorAll("input"))) {
        const computesChecked = computes(field, "checked")
        if (!computesChecked && !computes(field, "value")) continue
        field.classList.add("rpg-derived")
        if (computesChecked) {
            field.setAttribute("aria-readonly", "true")
            field.setAttribute("tabindex", "-1")
        } else if (!field.hasAttribute("placeholder")) {
            field.setAttribute("placeholder", "—")
        }
    }
}

/*
The headings over a table body's columns: its own first row when that is all header cells, as a table has one <thead>
and a later section is headed so (Eon V's Beväpning), else the table's <thead>
*/
function headingsOf(body: Element): Element[] {
    const first = body.querySelector(":scope > tr")
    if (first != null && first.children.length > 0 && Array.from(first.children).every(cell => cell.localName === "th")) return Array.from(first.children)
    const head = body.parentElement?.querySelector(":scope > thead")
    return Array.from(head?.querySelectorAll(":scope > tr > th") ?? [])
}
