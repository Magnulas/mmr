/**
 * Moves a saved sheet to the latest release (ARCHITECTURE A1 step 5).
 *
 * The URLs a sheet loads its scripts, stylesheets and images from, and the pin it declares, go from the release it
 * was saved on, or from the site itself for a copy saved before pinning, to the latest release. A copy on another
 * release must not share with copies on the old one, since they run different scripts, so every synced element gets
 * a freshly minted room and password and loses its saved sync state. Everything else in the file is left byte for
 * byte, which is why this works on the text rather than on a parsed document.
 */
import { LEGACY_STATE_ELEMENT_ID, PASSWORD_ATTRIBUTE, ROOM_ATTRIBUTE, STATE_MIME_TYPE, mintRoom, type Room } from '@mmr/shared-page/file/format'

export interface Release {
    /** Where the site is published, which a copy saved before pinning loads from. Ends in "/". */
    readonly siteBase: string
    /** The latest release's base URL, ex `https://cdn.jsdelivr.net/gh/<owner>/<repo>@<tag>/`. */
    readonly release: string
}

export class NotASheetError extends Error {}

export function upgradeSheet(html: string, { siteBase, release }: Release): string {
    const from = /<script\b[^>]*\ssrc="([^"]*)lib\/mmr\.bundle\.js"/.exec(html)?.[1]
    if (from === release) return html
    //A release's base differs from the latest one's only in its tag
    const releases = release.slice(0, release.lastIndexOf('@') + 1)
    if (from == null || (from !== siteBase && !(releases !== '' && from.startsWith(releases))))
        throw new NotASheetError("This file is not a character sheet saved from this site, so there is nothing to upgrade.")
    //Every sheet since the loader came loads it as a module; an older one carries its hooks inline, which no release runs
    const loader = startTags(html).find(tag => tag.startsWith('<script') && tag.includes(` src="${from}lib/mmr.documents.js"`))
    if (loader == null || !/\stype="module"/.test(loader)) throw new NotASheetError("This sheet was saved with a version too old to upgrade.")

    const url = new RegExp(`(\\s(?:href|src)=")${escape(from)}`, 'g')
    return remintRooms(dropSyncState(inStartTags(html, tag => tag.replace(url, `$1${release}`))
        .replace(/("pin":\{"from":"[^"]*","to":")[^"]*"/, `$1${release}"`)))
}

/**
 * A start tag, its attribute values quoted as a save writes them, which may hold a ">". Only tags: a textarea's text
 * is saved with its "<" escaped, so nothing the player typed matches.
 */
const START_TAG = /<[a-zA-Z][^\s/>]*(?:\s+[^\s"'>/=]+(?:="[^"]*")?)*\s*\/?>/g

function startTags(html: string): string[] {
    return html.match(START_TAG) ?? []
}

function inStartTags(html: string, rewrite: (tag: string) => string): string {
    return html.replace(START_TAG, rewrite)
}

/**A fresh room and password for each synced element, both in the one start tag that carries its room*/
function remintRooms(html: string): string {
    const attributeOf = (name: string) => new RegExp(`(\\s${name}=")[^"]*"`)
    return inStartTags(html, tag => {
        if (!attributeOf(ROOM_ATTRIBUTE).test(tag)) return tag
        const { room, password }: Room = mintRoom()
        return tag
            .replace(attributeOf(ROOM_ATTRIBUTE), (_, start) => `${start}${room}"`)
            .replace(attributeOf(PASSWORD_ATTRIBUTE), (_, start) => `${start}${password}"`)
    })
}

/**The state blobs, base64 and so free of any "<"; and the one blob of files before format 4*/
function dropSyncState(html: string): string {
    return html
        .replace(new RegExp(`<script\\b[^>]*\\stype="${escape(STATE_MIME_TYPE)}"[^>]*>[^<]*</script>`, 'g'), '')
        .replace(new RegExp(`<script\\b[^>]*\\sid="${LEGACY_STATE_ELEMENT_ID}"[^>]*>[^<]*</script>`, 'g'), '')
}

function escape(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
