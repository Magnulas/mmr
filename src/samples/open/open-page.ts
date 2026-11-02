/**
 * The open page's script, built into lib/ as open.bundle.js: a saved sheet of this site chosen or dropped on the page
 * runs in a sandboxed frame. The file's markup goes only into that frame's `blob:` document, never into this page.
 */
import { NotASheetError, sheetSource } from '@mmr/site/src/samples/upgrade/upgrade-sheet'
import type { OpenSite } from '@mmr/site/src/samples/open/open-document'

const site = JSON.parse(document.getElementById('site')?.textContent ?? 'null') as OpenSite
const input = document.querySelector<HTMLInputElement>('#sheet')
const status = document.querySelector('#status')
const container = document.querySelector('#frame')
let shown: string | undefined

/*
Without allow-same-origin the frame's origin is opaque, though a blob: URL has this page's. Left off as well:
allow-top-navigation, allow-popups-to-escape-sandbox and allow-forms (dom-shared-page's SECURE-SANDBOX.md)
*/
function sandboxedFrame(src: string, title: string): HTMLIFrameElement {
    const frame = document.createElement('iframe')
    frame.sandbox.add('allow-scripts', 'allow-popups', 'allow-modals', 'allow-downloads')
    frame.allow = 'clipboard-read; clipboard-write'
    frame.title = title
    frame.src = src
    return frame
}

async function open(file: File) {
    if (status == null || container == null) return
    try {
        const html = await file.text()
        sheetSource(html, site)
        if (shown != null) URL.revokeObjectURL(shown)
        shown = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
        container.replaceChildren(sandboxedFrame(shown, file.name))
        status.textContent = `${file.name} is open below.`
    } catch (error) {
        status.textContent = error instanceof NotASheetError ? error.message : `${file.name} could not be read.`
    }
}

input?.addEventListener('change', () => {
    const file = input.files?.[0]
    if (file != null) void open(file)
})
document.addEventListener('dragover', event => event.preventDefault())
document.addEventListener('drop', event => {
    event.preventDefault()
    const file = event.dataTransfer?.files[0]
    if (file != null) void open(file)
})
