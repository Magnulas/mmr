/**
 * The open page's script, built into lib/ as open.bundle.js: a saved sheet of this site chosen or dropped on the page
 * runs in a sandboxed frame (`sheet-frame.ts`).
 */
import { NotASheetError, sheetSource } from '@mmr/site/src/samples/upgrade/upgrade-sheet'
import type { OpenSite } from '@mmr/site/src/samples/open/open-document'
import { sheetFrame } from '@mmr/site/src/samples/open/sheet-frame'

const site = JSON.parse(document.getElementById('site')?.textContent ?? 'null') as OpenSite
const input = document.querySelector<HTMLInputElement>('#sheet')
const status = document.querySelector('#status')
const container = document.querySelector('#frame')
const show = container == null ? undefined : sheetFrame(container)

async function open(file: File) {
    if (status == null || show == null) return
    try {
        const html = await file.text()
        sheetSource(html, site)
        show(html, file.name)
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
