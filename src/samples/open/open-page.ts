/**
 * The open page's script, built into lib/ as open.bundle.js: a saved sheet of this site chosen or dropped on the page
 * opens in a new tab.
 */
import { NotASheetError, sheetSource } from '@mmr/site/src/samples/upgrade/upgrade-sheet'
import type { OpenSite } from '@mmr/site/src/samples/open/open-document'
import { sheetTab } from '#src/samples/open/sheet-tab'

const site = JSON.parse(document.getElementById('site')?.textContent ?? 'null') as OpenSite
const input = document.querySelector<HTMLInputElement>('#sheet')
const status = document.querySelector('#status')

async function open(file: File) {
    if (status == null) return
    const tab = sheetTab()
    try {
        const html = await file.text()
        sheetSource(html, site)
        const link = tab.show(html)
        status.textContent = link == null ? `${file.name} is open in a new tab.` : `${file.name} is ready. `
        if (link != null) status.append(link)
    } catch (error) {
        tab.close()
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
