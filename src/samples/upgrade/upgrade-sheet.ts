/**
 * Moves a saved sheet to the latest release (ARCHITECTURE A1 step 5).
 *
 * The URLs a sheet loads its scripts, stylesheets and images from, and the pin it declares, go from the release it
 * was saved on, or from the site itself for a copy saved before pinning, to the latest release. A copy on another
 * release must not share with copies on the old one, since they run different scripts, so every synced element gets
 * a freshly minted room and password and loses its saved sync state. Everything else in the file is left byte for
 * byte, which is why this works on the text rather than on a parsed document.
 */
import { LEGACY_STATE_ELEMENT_ID, PASSWORD_ATTRIBUTE, ROOM_ATTRIBUTE, STATE_MIME_TYPE, mintRoom, type Room } from '@mmr/shared-page/file'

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

    return remintRooms(dropSyncState(html
        .replace(new RegExp(`(\\s(?:href|src)=")${escape(from)}`, 'g'), `$1${release}`)
        .replace(/("pin":\{"from":"[^"]*","to":")[^"]*"/, `$1${release}"`)))
}

/**A fresh room and password for each synced element: a save writes the two onto one element, so the n-th of each belong together*/
function remintRooms(html: string): string {
    const rooms: Room[] = []
    const roomAt = (index: number) => rooms[index] ??= mintRoom()
    const replace = (text: string, attribute: string, value: (index: number) => string) => {
        let index = 0
        return text.replace(new RegExp(`(\\s${attribute}=")[^"]*"`, 'g'), (_, start) => `${start}${value(index++)}"`)
    }
    return replace(replace(html, ROOM_ATTRIBUTE, index => roomAt(index).room), PASSWORD_ATTRIBUTE, index => roomAt(index).password)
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
