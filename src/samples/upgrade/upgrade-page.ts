/**
 * The upgrade page's script, built into lib/ as upgrade.bundle.js: a saved sheet chosen or dropped on the page is
 * upgraded and downloaded under its own name.
 */
import { downloadBlob } from '@mmr/document/features/persistence/download'
import { NotASheetError, upgradeSheet, type Release } from '@mmr/site/src/samples/upgrade/upgrade-sheet'

const release = JSON.parse(document.getElementById('release')?.textContent ?? 'null') as Release | null
const input = document.querySelector<HTMLInputElement>('#sheet')
const status = document.querySelector('#status')

async function upgrade(file: File) {
    if (release == null || status == null)
        return
    try {
        const html = await file.text()
        const upgraded = upgradeSheet(html, release)
        if (upgraded === html) {
            status.textContent = `${file.name} is already on the latest release.`
            return
        }
        downloadBlob(new Blob([upgraded], { type: 'text/html' }), file.name)
        status.textContent = `${file.name} is upgraded, and the new copy downloaded.`
    } catch (error) {
        status.textContent = error instanceof NotASheetError ? error.message : `${file.name} could not be read.`
    }
}

input?.addEventListener('change', () => {
    const file = input.files?.[0]
    if (file != null) void upgrade(file)
})
document.addEventListener('dragover', event => event.preventDefault())
document.addEventListener('drop', event => {
    event.preventDefault()
    const file = event.dataTransfer?.files[0]
    if (file != null) void upgrade(file)
})
