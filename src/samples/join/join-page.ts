/**
 * The join page's script, built into lib/ as join.bundle.js: asks the room a sharing key or join link names for its
 * page (dom-shared-page's `requestPage`), and runs the sheet sent in a sandboxed frame (`sheet-frame.ts`). Any player
 * in the room may send it, so it is checked as an opened file is; the sheet then joins the room itself, as a saved
 * copy does. A link is read on load; a bare key is taken under the latest release, the scope of a sheet opened from
 * the site.
 */
import type { TransportStatus } from '@mmr/dom-shared-page/transport'
import { requestPage } from '@mmr/dom-shared-page/page-request'
import { readInvitation } from '@mmr/document/features/sharing/keys'
import type { OpenSite } from '@mmr/site/src/samples/open/open-document'
import { sheetFrame } from '@mmr/site/src/samples/open/sheet-frame'
import { NotASheetError, sheetSource } from '@mmr/site/src/samples/upgrade/upgrade-sheet'

const site = JSON.parse(document.getElementById('site')?.textContent ?? 'null') as OpenSite
const form = document.querySelector<HTMLFormElement>('#join')
const key = document.querySelector<HTMLTextAreaElement>('#key')
const status = document.querySelector('#status')
const container = document.querySelector('#frame')
const show = container == null ? undefined : sheetFrame(container)
let joining: AbortController | undefined

const WAITING: Partial<Record<TransportStatus, string>> = {
    connecting: "Looking for the sheet's room…",
    online: "In the room. Waiting for a player sharing the sheet to send it…",
    unreachable: "The sharing server could not be reached, so nobody can send the sheet here. Ask for the saved file instead, and open it on the open page.",
    offline: "This browser is offline. The sheet is asked for again once it is back online.",
}

async function join(text: string) {
    if (status == null || show == null) return
    const invitation = readInvitation(text, site.release ?? undefined)
    if (invitation == null) {
        status.textContent = "That is not a sharing key or a join link."
        return
    }
    joining?.abort()
    const control = joining = new AbortController()
    try {
        const html = await requestPage({
            ...invitation.room,
            scope: invitation.scope,
            signal: control.signal,
            onStatus: next => status.textContent = WAITING[next] ?? status.textContent,
        })
        sheetSource(html, site)
        show(html, 'The shared sheet')
        status.textContent = "The sheet is open below, shared with the other players. Save it with Ctrl+S to keep a copy."
    } catch (error) {
        if (control.signal.aborted) return
        status.textContent = error instanceof NotASheetError ? `The page that was sent cannot be opened. ${error.message}` : "The sheet could not be received."
    }
}

form?.addEventListener('submit', event => {
    event.preventDefault()
    if (key != null) void join(key.value)
})
if (location.hash.length > 1) void join(location.hash)
