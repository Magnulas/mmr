/**
 * Moves a saved sheet to the latest release.
 *
 * The URLs a sheet loads its scripts, stylesheets and images from, the pin it declares and the sources its
 * Content-Security-Policy names go from the release it was saved on, or from the site itself for a copy saved before
 * pinning, to the latest release. A copy saved before the policy gets the latest release's. A copy on another
 * release must not share with copies on the old one, since they run different scripts, so every synced element gets
 * a freshly minted room and password and loses its saved sync state. Everything else in the file is left byte for
 * byte, which is why this works on the text rather than on a parsed document.
 */
import { freshRooms, inStartTags, startTags } from '@mmr/document/features/sharing/fresh-rooms'
import { escapeAttribute, escapeRegExp } from '@mmr/common/markup'
import { CONFIG_SCRIPT_TYPE } from '@mmr/document/config'
import { componentsFile, loaderFile } from '@mmr/document/build/lib-entries.js'
import { sheetPolicy } from '@mmr/site/src/samples/content-security-policy'

export interface Release {
    /** Where the site is published, which a copy saved before pinning loads from. Ends in "/". */
    readonly siteBase: string
    /** The latest release's base URL, ex `https://cdn.jsdelivr.net/gh/<owner>/<repo>@<tag>/`. */
    readonly release: string
}

export class NotASheetError extends Error {}

/**
 * The base a saved sheet of this site loads its scripts from: `siteBase`, or a release of the same repository as
 * `release`. Throws `NotASheetError` for any other file, and for a sheet saved before the module loader.
 */
export function sheetSource(html: string, { siteBase, release }: { readonly siteBase: string, readonly release?: string | null }): string {
    const from = COMPONENTS.exec(html)?.[1]
    //A release's base differs from the latest one's only in its tag
    const releases = release?.slice(0, release.lastIndexOf('@') + 1) ?? ''
    if (from == null || (from !== siteBase && !(releases !== '' && from.startsWith(releases))))
        throw new NotASheetError("This file is not a character sheet saved from this site.")
    //Every sheet since the loader came loads it as a module; an older one carries its hooks inline, which no release runs
    const loader = startTags(html).find(tag => tag.startsWith('<script') && tag.includes(` src="${from}lib/${loaderFile}"`))
    if (loader == null || !/\stype="module"/.test(loader)) throw new NotASheetError("This sheet was saved with a version too old to upgrade or open.")
    return from
}

export function upgradeSheet(html: string, { siteBase, release }: Release): string {
    const from = sheetSource(html, { siteBase, release })
    if (from === release) return html

    const url = new RegExp(`(\\s(?:href|src)=")${escapeRegExp(from)}`, 'g')
    const moved = withPin(inStartTags(html, tag => isPolicy(tag) ? tag.replaceAll(from, release) : tag.replace(url, `$1${release}`)), siteBase, release)
    return freshRooms(startTags(html).some(isPolicy) ? moved : moved.replace('<meta charset="utf-8">', meta => `${meta}\n    ${policyMeta(release)}`))
}

const COMPONENTS = new RegExp(`<script\\b[^>]*\\ssrc="([^"]*)lib/${escapeRegExp(componentsFile)}"`)
const PIN = /("pin":\{"from":"[^"]*","to":")[^"]*"/
const CONFIG = new RegExp(`(<script type="${escapeRegExp(CONFIG_SCRIPT_TYPE)}">)([^<]*)`)

/**
 * The copy's declared pin moved to `release`, or one declared where the copy has none: a sheet saved from the site
 * before its first release declares none, and without one the upgraded copy has no ownUrls and no room scope. Only the
 * config script's text is searched, so pin-like text a player typed neither stands in for the pin nor is rewritten.
 */
function withPin(html: string, siteBase: string, release: string): string {
    return html.replace(CONFIG, (_, open: string, config: string) => {
        if (PIN.test(config)) return open + config.replace(PIN, `$1${release}"`)
        const pin = `"pin":${JSON.stringify({ from: siteBase, to: release })}`
        return open + config.replace(/^\{(\s*\})?/, (_, close?: string) => `{${pin}${close ?? ","}`)
    })
}

const isPolicy = (tag: string) => tag.startsWith('<meta') && tag.includes(' http-equiv="Content-Security-Policy"')

const policyMeta = (release: string) =>
    `<meta http-equiv="Content-Security-Policy" content="${escapeAttribute(sheetPolicy({ libRoots: [`${release}lib/`], samplesRoots: [`${release}samples/`] }))}">`
