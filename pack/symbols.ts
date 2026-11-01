import fs from 'node:fs/promises'
import path from 'node:path'
import { validateSymbolLibrary, canonicalizeSymbols, type ValidSymbolLibrary } from '@mmr/text-editor/symbols'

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
    root.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns', 'http://www.w3.org/2000/svg')
    return root.outerHTML
}

export async function buildSymbolLibrary(file: string): Promise<ValidSymbolLibrary> {
    const { symbols, ...manifest } = JSON.parse(await fs.readFile(file, 'utf8'))
    if (!Array.isArray(symbols)) throw new Error(`Invalid symbol manifest: ${file}`)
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
