/**
 * The join page's script, built into lib/ as join.bundle.js: asks the room a sharing key or join link names for its
 * page (dom-shared-page's `requestPage`), and opens the sheet sent in a new tab. Any player
 * in the room may send it, so it is checked as an opened file is; the sheet then joins the room itself, as a saved
 * copy does. A link is read on load; a bare key is taken under the latest release, the scope of a sheet opened from
 * the site.
 */
import type { TransportStatus } from '@mmr/dom-shared-page/transport'
import { requestPage } from '@mmr/dom-shared-page/page-request'
import { readInvitation } from '@mmr/document/features/sharing/keys'
import type { OpenSite } from '@mmr/site/src/samples/open/open-document'
import { sheetTab } from '#src/samples/open/sheet-tab'
import { NotASheetError, sheetSource } from '@mmr/site/src/samples/upgrade/upgrade-sheet'

const site = JSON.parse(document.getElementById('site')?.textContent ?? 'null') as OpenSite
const form = document.querySelector<HTMLFormElement>('#join')
const key = document.querySelector<HTMLTextAreaElement>('#key')
const status = document.querySelector('#status')
let joining: AbortController | undefined

const WAITING: Partial<Record<TransportStatus, string>> = {
    connecting: "Looking for the sheet's room…",
    online: "In the room. Waiting for a player sharing the sheet to send it…",
    unreachable: "The sharing server could not be reached, so nobody can send the sheet here. Ask for the saved file instead, and open it on the open page.",
    offline: "This browser is offline. The sheet is asked for again once it is back online.",
}

async function join(text: string) {
    if (status == null) return
    const invitation = readInvitation(text, site.release ?? undefined)
    if (invitation == null) {
        status.textContent = "That is not a sharing key or a join link."
        return
    }
    joining?.abort()
    const control = joining = new AbortController()
    const tab = sheetTab()
    control.signal.addEventListener('abort', () => tab.close(), { once: true })
    try {
        const html = await requestPage({
            ...invitation.room,
            scope: invitation.scope,
            signal: control.signal,
            onStatus: next => status.textContent = WAITING[next] ?? status.textContent,
        })
        if (control.signal.aborted) return
        sheetSource(html, site)
        const link = tab.show(html)
        status.textContent = link == null
            ? "The sheet is open in a new tab, shared with the other players. Save it with Ctrl+S to keep a copy."
            : "The sheet is ready. "
        if (link != null) status.append(link)
    } catch (error) {
        tab.close()
        if (control.signal.aborted) return
        status.textContent = error instanceof NotASheetError ? `The page that was sent cannot be opened. ${error.message}` : "The sheet could not be received."
    } finally {
        if (joining === control) joining = undefined
    }
}

form?.addEventListener('submit', event => {
    event.preventDefault()
    if (key != null) void join(key.value)
})
if (location.hash.length > 1) void join(location.hash)
