/*
The checks pack/validate.ts runs over the sheets' sources and the sheets built from them, for the mistakes the
html parser and the browser otherwise recover from in silence. Functions of strings and folders that return
their findings, so each can be tested on its own; validate.ts gathers the sources and reports.
*/
import path from 'path'
import fs from 'fs/promises'
import { Tokenizer, TokenizerMode, type Token } from 'parse5'
//@ts-ignore
import { JSDOM } from 'jsdom'
import { checkFormula } from '@mmr/data-formula'
import { expressionPrefix, formulaAttribute, formulaDefinition, formulaTargets, isFormulaAttribute, offsetPrefix, referenceProblem, selectorPrefix, useAttribute } from '@mmr/data-formula/attributes'
import { libFileOf } from '@mmr/document/build/lib-entries.js'

import { entries } from './mmr-paths.js'

export interface Finding {
    level: 'error' | 'warning'
    message: string
}

export const error = (message: string): Finding => ({ level: 'error', message })
export const warning = (message: string): Finding => ({ level: 'warning', message })

const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
/*Closed by the parser when their parent closes, so leaving out their end tag is valid*/
const impliedEndTags = new Set(['p', 'li', 'dt', 'dd', 'option', 'optgroup', 'tr', 'td', 'th', 'thead', 'tbody', 'tfoot', 'colgroup', 'caption'])
const rawTextModes: Record<string, (typeof TokenizerMode)[keyof typeof TokenizerMode]> = {
    textarea: TokenizerMode.RCDATA,
    title: TokenizerMode.RCDATA,
    style: TokenizerMode.RAWTEXT,
    script: TokenizerMode.SCRIPT_DATA,
}

/**End tags that close nothing, elements left open, and cells outside a row: the parser recovers from each by guessing. `file` names the source in the findings.*/
export function checkTags(file: string, html: string): Finding[] {
    const findings: Finding[] = []
    const open: { tagName: string, line: number }[] = []
    let foreignDepth = 0
    const report = (line: number, message: string) => findings.push(error(`${file}:${line} ${message}`))
    const tokenizer: Tokenizer = new Tokenizer({ sourceCodeLocationInfo: true }, {
        onStartTag(token: Token.TagToken) {
            const line = token.location!.startLine
            if (token.tagName === 'svg' || token.tagName === 'math') foreignDepth++
            if (voidElements.has(token.tagName)) return
            if ((token.tagName === 'td' || token.tagName === 'th') && foreignDepth === 0) {
                const parent = open.findLast(e => e.tagName !== 'td' && e.tagName !== 'th')
                if (parent != null && parent.tagName !== 'tr') report(line, `<${token.tagName}> is in <${parent.tagName}> rather than in a <tr>, which the parser adds`)
            }
            if (token.selfClosing) {
                if (foreignDepth === 0) report(line, `<${token.tagName}/> is not a void element, so the / is ignored and it stays open`)
                //A self-closed <svg/> or <math/> has no end tag to leave foreign content by
                if (token.tagName === 'svg' || token.tagName === 'math') foreignDepth--
                return
            }
            open.push({ tagName: token.tagName, line })
            const mode = foreignDepth === 0 ? rawTextModes[token.tagName] : undefined
            if (mode != null) tokenizer.state = mode
        },
        onEndTag(token: Token.TagToken) {
            const line = token.location!.startLine
            const index = open.findLastIndex(e => e.tagName === token.tagName)
            if (index < 0) {
                report(line, `</${token.tagName}> closes nothing`)
                return
            }
            for (const unclosed of open.splice(index).slice(1)) {
                if (!impliedEndTags.has(unclosed.tagName)) report(unclosed.line, `<${unclosed.tagName}> is not closed before </${token.tagName}> on line ${line}`)
            }
            if (token.tagName === 'svg' || token.tagName === 'math') foreignDepth--
        },
        onEof() {
            for (const unclosed of open) {
                if (!impliedEndTags.has(unclosed.tagName)) report(unclosed.line, `<${unclosed.tagName}> is never closed`)
            }
        },
        onParseError(error) {
            report(error.startLine, error.code)
        },
        onComment() { },
        onDoctype() { },
        onCharacter() { },
        onNullCharacter() { },
        onWhitespaceCharacter() { },
    })
    tokenizer.write(html, true)
    return findings
}

export const parseSheet = (sheet: string): Document => new JSDOM(sheet).window.document

const hasFormulaAttributes = (element: Element): boolean =>
    element.getAttributeNames().some(isFormulaAttribute)

/**
 * Every formula's selector and expression come in pairs, every #id a selector names is in the sheet, no id is in it
 * twice, no table has two heads, and the engine accepts each formula: the selector parses, its CSS is valid, and
 * every name the expression reads is bound by the selector. A field's attributes are read as the engine reads them,
 * so the parts it shares through `data-fx-use` are checked where they are used.
 */
export function checkFormulas(dir: string, sheet: string): Finding[] {
    const findings: Finding[] = []
    const document = parseSheet(sheet)
    const ids = new Map<string, number>()
    for (const element of document.querySelectorAll('[id]')) ids.set(element.id, (ids.get(element.id) ?? 0) + 1)
    for (const [id, count] of ids) {
        if (count > 1) findings.push(error(`${dir}: the id "${id}" is on ${count} elements, a formula reading it sees only the first`))
    }

    /*The definitions some field reads, so the ones no field reads can be listed*/
    const used = new Set(Array.from(document.querySelectorAll(`[${useAttribute}]`), field => formulaDefinition(field)).filter(definition => definition != null))

    for (const element of document.querySelectorAll('*')) {
        const describe = () => `<${element.localName}${element.id ? ` id="${element.id}"` : ''}>`
        /*A <template> defines formulas for other fields and is never one itself, so it is checked as a definition*/
        if (element.localName === 'template') {
            if (!hasFormulaAttributes(element)) continue
            for (const { name } of Array.from(element.attributes as NamedNodeMap)) {
                if (name.startsWith(offsetPrefix)) findings.push(error(`${dir}: ${describe()} has ${name}, which is one field's own adjustment and cannot be shared`))
            }
            if (!used.has(element)) findings.push(warning(`${dir}: ${describe()} defines formulas no field reads with ${useAttribute}`))
            continue
        }

        const problem = referenceProblem(element)
        if (problem != null) findings.push(error(`${dir}: ${describe()} ${problem}`))

        for (const target of new Set([...formulaTargets(element, selectorPrefix), ...formulaTargets(element, expressionPrefix)])) {
            const selector = formulaAttribute(element, selectorPrefix + target)
            const expression = formulaAttribute(element, expressionPrefix + target)
            if (selector == null || expression == null) {
                const [has, missing] = selector == null ? [expressionPrefix, selectorPrefix] : [selectorPrefix, expressionPrefix]
                findings.push(error(`${dir}: ${describe()} has ${has}${target} but no ${missing}${target}`))
                continue
            }
            for (const [, id] of selector.matchAll(/#([^\s,()>+~:\[\].#'"!?@]+)/g)) {
                if (!ids.has(id)) findings.push(error(`${dir}: ${selectorPrefix}${target}="${selector}" names #${id}, which no element of the sheet has`))
            }
            for (const problem of withDocument(document, () => checkFormula(selector, expression))) {
                findings.push((problem.severity === 'error' ? error : warning)(`${dir}: ${describe()} ${target}: ${problem.message}`))
            }
        }
    }

    for (const table of document.querySelectorAll('table')) {
        const heads = Array.from(table.children as HTMLCollection).filter(child => child.localName === 'thead').length
        if (heads > 1) findings.push(warning(`${dir}: a <table${table.id ? ` id="${table.id}"` : ''}> has ${heads} <thead>s, where html allows one`))
    }
    return findings
}

/*The engine checks a selector's CSS against the page's document*/
function withDocument<T>(document: Document, body: () => T): T {
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'document')
    Object.defineProperty(globalThis, 'document', { value: document, configurable: true, writable: true })
    try {
        return body()
    } finally {
        if (previous == null) delete (globalThis as { document?: Document }).document
        else Object.defineProperty(globalThis, 'document', previous)
    }
}

export interface UrlSource {
    /**The source's name in the findings*/
    file: string
    /**The folder its relative URLs are resolved against*/
    base: string
    urls: string[]
}

/**
 * Relative URLs in markup and stylesheets point at files that exist, and the assets nothing points at are listed.
 * A URL under `siteBase` is read as a path under `repoRoot`, as a saved page's absolute URLs are.
 */
export async function checkAssets(sources: UrlSource[], assetDirs: string[], { siteBase, repoRoot }: { siteBase?: string, repoRoot?: string } = {}): Promise<Finding[]> {
    const findings: Finding[] = []
    const referenced = new Set<string>()
    const relative = (file: string) => repoRoot == null ? file : path.relative(repoRoot, file)
    for (const { file, base, urls } of sources) {
        for (const url of urls) {
            const underSite = siteBase != null && repoRoot != null && url.startsWith(siteBase)
            if (!underSite && /^([a-z][a-z0-9+.-]*:|#|\/)/i.test(url)) continue
            const pathPart = decodeURI(url.split(/[?#]/)[0])
            const target = underSite ? path.join(repoRoot, pathPart.slice(siteBase.length)) : path.resolve(base, pathPart)
            referenced.add(target)
            if (await fs.stat(target).catch(() => null) == null) findings.push(error(`${file}: ${url} does not exist`))
        }
    }
    for (const dir of assetDirs) {
        for (const file of await fs.readdir(dir, { recursive: true, withFileTypes: true }).catch(() => [])) {
            const filePath = path.join(file.parentPath, file.name)
            if (file.isFile() && /\.(png|jpe?g|svg|webp|avif|gif|ttf|otf|woff2?)$/i.test(file.name) && !referenced.has(filePath)) {
                findings.push(warning(`${relative(filePath)} is not referenced by any sheet`))
            }
        }
    }
    return findings
}

export const productionOrigin = 'magnulas.github.io'

/**Sources write relative URLs: the build makes a fragment's absolute against SITE_BASE, and a stylesheet's stay relative to it*/
export function noProductionOrigin(file: string, text: string): Finding[] {
    return text.includes(productionOrigin) ? [error(`${file}: names ${productionOrigin}; write the URL relative, a fragment's is made absolute against SITE_BASE by the build`)] : []
}

/**
 * The selectors of a stylesheet that match nothing in any of the sheets that load it. A warning, since a rule can
 * be for markup a player adds at runtime, such as a picture dropped into an mmr-embed.
 */
export function checkStylesheet(file: string, css: string, sheets: Document[]): Finding[] {
    const findings: Finding[] = []
    for (const selector of selectorsOf(css)) {
        if (selector.includes('::') || selector === ':root' || selector === '*') continue
        const matchable = selector.replace(/:(hover|focus-visible|focus-within|focus|active|checked|disabled)\b/g, '')
        const hits = sheets.map(sheet => {
            try { return sheet.querySelector(matchable) != null } catch { return true }
        })
        if (!hits.some(Boolean)) findings.push(warning(`${file}: "${selector}" matches nothing in the sheets`))
    }
    return findings
}

/*
The selectors of every rule, @-rule preludes left out; a list is split at the commas outside parentheses. Statement
at-rules (`@layer a, b;`, `@import …;`) go first, or the rule after one would be read as part of its prelude.
*/
function selectorsOf(css: string): string[] {
    const selectors: string[] = []
    for (const [, head] of css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@[a-z-]+[^;{}]*;/gi, '').matchAll(/([^{}]+)\{[^{}]*\}/g)) {
        const list = head.trim()
        if (list.startsWith('@')) continue
        let depth = 0, start = 0
        for (let i = 0; i <= list.length; i++) {
            if (i === list.length || (list[i] === ',' && depth === 0)) {
                selectors.push(list.slice(start, i).trim())
                start = i + 1
            } else if (list[i] === '(') depth++
            else if (list[i] === ')') depth--
        }
    }
    return selectors
}

/**Every href and src of a built sheet is under `siteBase` or a fragment link, so a saved copy's pin rewrites them all*/
export function checkPinnable(dir: string, sheet: string, siteBase: string): Finding[] {
    const findings: Finding[] = []
    for (const element of parseSheet(sheet).querySelectorAll('[href], [src]')) {
        for (const name of ['href', 'src']) {
            const url = element.getAttribute(name)
            if (url != null && !url.startsWith(siteBase) && !url.startsWith('#')) findings.push(error(`${dir}: <${element.localName} ${name}="${url}"> is not under ${siteBase}, so a saved copy's pin would miss it`))
        }
    }
    return findings
}

/**
 * One script references the formula engine's wasm, the chunk the engine's entries share; another would instantiate a
 * second engine. Not the e-book's script, which carries its own engine and is never loaded beside them.
 */
export async function checkWasmReferences(libDir: string): Promise<Finding[]> {
    const standalone = new Set(entries.filter(entry => entry.kind === 'book').map(libFileOf))
    const referencing: string[] = []
    for (const file of await fs.readdir(libDir)) {
        if (file.endsWith('.js') && !standalone.has(file) && (await fs.readFile(path.join(libDir, file), 'utf8')).includes('formula_wasm_bg')) referencing.push(file)
    }
    return referencing.length == 1 ? [] : [error(`the formula engine's wasm is referenced by ${referencing.length == 0 ? 'no script' : referencing.map(file => `lib/${file}`).join(' and ')} in lib/, rather than by the one chunk its entries share`)]
}

export const cssUrls = (css: string) => Array.from(css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g), m => m[1])
export const markupUrls = (html: string) => Array.from(html.matchAll(/\s(?:href|src)="([^"]*)"/g), m => m[1])
