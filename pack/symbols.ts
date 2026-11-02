import fs from 'node:fs/promises'
import path from 'node:path'
import { validateSymbolLibrary, canonicalizeSymbols, type ValidSymbolLibrary } from '@mmr/text-symbols'

/*
A traced bitmap's speck: a path whose points span at most this many square units, of a drawing about 250 units
across shown at 1em, draws nothing visible
*/
const speckArea = 2

/**The area of the box around a path's points, or undefined for a path of other commands than absolute M, L, C and Z*/
function pointsArea(d: string): number | undefined {
    if (/[^MLCZz\d\s.,e+-]/.test(d)) return undefined
    const numbers = (d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/g) ?? []).map(Number)
    const span = (values: number[]) => Math.max(...values) - Math.min(...values)
    return span(numbers.filter((_, i) => i % 2 == 0)) * span(numbers.filter((_, i) => i % 2 == 1))
}

/**Whether two paths differ in nothing but their outline, so one path of both outlines paints the same*/
const sameFill = (a: Element, b: Element) =>
    a.attributes.length == b.attributes.length && [...a.attributes].every(({ name, value }) => name == 'd' || b.getAttribute(name) == value)

/**A traced drawing's specks dropped, and each run of paths painted alike joined into one*/
function withoutSpecks(root: Element) {
    for (const path of [...root.querySelectorAll('path')]) {
        if ((pointsArea(path.getAttribute('d') ?? '') ?? Infinity) <= speckArea) path.remove()
    }
    for (const path of [...root.querySelectorAll('path')]) {
        const previous = path.previousElementSibling
        if (previous?.localName != 'path' || !sameFill(previous, path)) continue
        previous.setAttribute('d', `${previous.getAttribute('d')}${path.getAttribute('d')}`)
        path.remove()
    }
}

/** Remove authoring metadata while leaving drawing validation to the shared runtime validator. */
function drawingSvg(markup: string): string {
    let doc = new DOMParser().parseFromString(markup, 'image/svg+xml')
    if (doc.querySelector('parsererror') || doc.doctype || doc.documentElement.localName !== 'svg') throw new Error('Invalid symbol SVG source')
    if (doc.documentElement.namespaceURI == null)
        doc = new DOMParser().parseFromString(markup.replace(/<svg(?=[\s>])/, '<svg xmlns="http://www.w3.org/2000/svg"'), 'image/svg+xml')
    const root = doc.documentElement
    for (const element of [...root.querySelectorAll('*')]) {
        if (['metadata', 'namedview'].includes(element.localName) || element.localName === 'defs' && element.childElementCount === 0) element.remove()
    }
    for (const element of [root, ...root.querySelectorAll('*')]) {
        for (const attribute of [...element.attributes]) {
            if (attribute.name === 'id' || attribute.name.startsWith('xmlns:') || attribute.namespaceURI?.includes('inkscape') || attribute.namespaceURI?.includes('sodipodi')) element.removeAttributeNode(attribute)
        }
    }
    withoutSpecks(root)
    root.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns', 'http://www.w3.org/2000/svg')
    return root.outerHTML
}

/**A symbol manifest: its library's fields, and each symbol's definition with the `src` of its SVG relative to the manifest*/
export async function readSymbolManifest(file: string): Promise<{ symbols: Record<string, unknown>[], [field: string]: unknown }> {
    const { symbols, ...manifest } = JSON.parse(await fs.readFile(file, 'utf8'))
    if (!Array.isArray(symbols)) throw new Error(`Invalid symbol manifest: ${file}`)
    return { ...manifest, symbols }
}

export async function buildSymbolLibrary(file: string): Promise<ValidSymbolLibrary> {
    const { symbols, ...manifest } = await readSymbolManifest(file)
    return validateSymbolLibrary({ ...manifest, symbols: await Promise.all(symbols.map(async symbol => {
        if (typeof symbol.src !== 'string') throw new Error(`Missing symbol SVG source: ${file}`)
        const { src, ...definition } = symbol
        return { ...definition, svg: drawingSvg(await fs.readFile(path.resolve(path.dirname(file), src), 'utf8')) }
    })) })
}

export function renderSheetSymbols(markup: string, library?: ValidSymbolLibrary): string {
    const doc = new DOMParser().parseFromString('', 'text/html')
    const template = doc.createElement('template')
    template.innerHTML = markup
    canonicalizeSymbols(template.content, library)
    return template.innerHTML
}
