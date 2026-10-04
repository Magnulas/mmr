/*
Checks the sheets' sources and the sheets built from them, for the mistakes the html parser and the
browser otherwise recover from in silence. Exits non-zero on an error; warnings are only listed.
*/
import path from 'path'
import fs from 'fs/promises'
import { Tokenizer, TokenizerMode, type Token } from 'parse5'
//@ts-ignore
import { JSDOM } from 'jsdom'

import { buildSheet, discoverSheets, fileNames, root, siteBase } from './sheets'

const repoRoot = path.join(import.meta.dirname, '..')
const productionOrigin = 'magnulas.github.io'

const errors: string[] = []
const warnings: string[] = []
const relative = (file: string) => path.relative(repoRoot, file)

const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
/*Closed by the parser when their parent closes, so leaving out their end tag is valid*/
const impliedEndTags = new Set(['p', 'li', 'dt', 'dd', 'option', 'optgroup', 'tr', 'td', 'th', 'thead', 'tbody', 'tfoot', 'colgroup', 'caption'])
const rawTextModes: Record<string, (typeof TokenizerMode)[keyof typeof TokenizerMode]> = {
    textarea: TokenizerMode.RCDATA,
    title: TokenizerMode.RCDATA,
    style: TokenizerMode.RAWTEXT,
    script: TokenizerMode.SCRIPT_DATA,
}

/*End tags that close nothing, and elements that are left open: the parser recovers from both by guessing*/
function checkTags(file: string, html: string) {
    const open: { tagName: string, line: number }[] = []
    let foreignDepth = 0
    const report = (line: number, message: string) => errors.push(`${relative(file)}:${line} ${message}`)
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
}

/*Every formula's selector and expression come in pairs, every #id a selector names is in the sheet, and no id is in it twice*/
function checkFormulas(dir: string, sheet: string) {
    const document = new JSDOM(sheet).window.document
    const ids = new Map<string, number>()
    for (const element of document.querySelectorAll('[id]')) ids.set(element.id, (ids.get(element.id) ?? 0) + 1)
    for (const [id, count] of ids) {
        if (count > 1) errors.push(`${dir}: the id "${id}" is on ${count} elements, a formula reading it sees only the first`)
    }

    for (const element of document.querySelectorAll('*')) {
        for (const { name, value } of Array.from(element.attributes as NamedNodeMap)) {
            const [, kind, target] = name.match(/^data-formula-(selector|expression)-(.+)$/) ?? []
            if (kind == null) continue
            const other = `data-formula-${kind === 'selector' ? 'expression' : 'selector'}-${target}`
            if (!element.hasAttribute(other)) errors.push(`${dir}: <${element.localName}${element.id ? ` id="${element.id}"` : ''}> has ${name} but no ${other}`)
            if (kind !== 'selector') continue
            for (const [, id] of value.matchAll(/#([^\s,()>+~:\[\].#'"!?@]+)/g)) {
                if (!ids.has(id)) errors.push(`${dir}: ${name}="${value}" names #${id}, which no element of the sheet has`)
            }
        }
    }

    for (const table of document.querySelectorAll('table')) {
        const heads = Array.from(table.children as HTMLCollection).filter(child => child.localName === 'thead').length
        if (heads > 1) warnings.push(`${dir}: a <table>${table.id ? ` id="${table.id}"` : ''} has ${heads} <thead>s, where html allows one`)
    }
}

/*Relative URLs in markup and stylesheets point at files that exist; the assets nothing points at are listed*/
async function checkAssets(sources: { file: string, base: string, urls: string[] }[], assetDirs: string[]) {
    const referenced = new Set<string>()
    for (const { file, base, urls } of sources) {
        for (const url of urls) {
            if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(url)) continue
            const target = path.join(base, decodeURI(url.split(/[?#]/)[0]))
            referenced.add(target)
            if (await fs.stat(target).catch(() => null) == null) errors.push(`${relative(file)}: ${url} does not exist`)
        }
    }
    for (const dir of assetDirs) {
        for (const file of await fs.readdir(dir, { recursive: true, withFileTypes: true }).catch(() => [])) {
            const filePath = path.join(file.parentPath, file.name)
            if (file.isFile() && /\.(png|jpe?g|svg|webp|avif|gif|ttf|otf|woff2?)$/i.test(file.name) && !referenced.has(filePath)) {
                warnings.push(`${relative(filePath)} is not referenced by any sheet`)
            }
        }
    }
}

function noProductionOrigin(file: string, text: string) {
    if (text.includes(productionOrigin)) errors.push(`${relative(file)}: names ${productionOrigin}, which pack/build.ts adds from SITE_BASE`)
}

async function readSources(dir: string, extension: string) {
    return Promise.all((await fileNames(dir, extension)).map(async name => {
        const file = path.join(dir, name)
        return { file, text: await fs.readFile(file, 'utf8') }
    }))
}

const cssUrls = (css: string) => Array.from(css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g), m => m[1])
const markupUrls = (html: string) => Array.from(html.matchAll(/\s(?:href|src)="([^"]*)"/g), m => m[1])

async function run() {
    const urlSources: { file: string, base: string, urls: string[] }[] = []
    const sharedCssDir = path.join(repoRoot, 'samples/assets/css')
    for (const { file, text } of await readSources(sharedCssDir, '.css')) {
        if (path.basename(file) !== 'mmr.default.css') noProductionOrigin(file, text)
        urlSources.push({ file, base: path.dirname(file), urls: cssUrls(text) })
    }

    const assetDirs = [path.join(repoRoot, 'samples/assets/fonts')]
    for (const sheet of await discoverSheets()) {
        const dirPath = path.join(root, sheet.dir)
        for (const { file, text } of await readSources(path.join(dirPath, 'html'), '.html')) {
            checkTags(file, text)
            noProductionOrigin(file, text)
            //Fragments are written relative to the sheet's folder, see characterSheetContent's baseUrl
            urlSources.push({ file, base: dirPath, urls: markupUrls(text) })
        }
        for (const { file, text } of await readSources(path.join(dirPath, 'assets/css'), '.css')) {
            noProductionOrigin(file, text)
            urlSources.push({ file, base: path.dirname(file), urls: cssUrls(text) })
        }
        assetDirs.push(path.join(dirPath, 'assets'))

        let built: string
        try {
            built = await buildSheet(sheet)
        } catch (e) {
            errors.push(`${sheet.dir}: ${(e as Error).message}`)
            continue
        }
        checkFormulas(sheet.dir, built)
        /*The published site serves the committed sheet, so it has to be what its sources build today*/
        if (process.env.SITE_BASE == null) {
            const committedPath = path.join(dirPath, 'character-sheet.html')
            const committed = await fs.readFile(committedPath, 'utf8').catch(() => null)
            if (committed !== built) errors.push(`${relative(committedPath)} is not what its sources build, run npm run build-samples`)
        }
    }
    await checkAssets(urlSources, assetDirs)

    for (const warning of warnings) console.warn(`warning: ${warning}`)
    for (const error of errors) console.error(`error: ${error}`)
    console.log(`${errors.length} errors, ${warnings.length} warnings (${siteBase})`)
    if (errors.length > 0) process.exitCode = 1
}

await run()
