/** Reserve the tab during the user gesture, before reading a file or requesting a shared sheet. */
export function sheetTab() {
    const tab = window.open('about:blank', '_blank')
    if (tab != null) tab.opener = null

    return {
        show(html: string): HTMLAnchorElement | null {
            const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
            if (tab != null && !tab.closed) {
                tab.location.replace(url)
                return null
            }
            const link = document.createElement('a')
            link.href = url
            link.target = '_blank'
            link.rel = 'noopener'
            link.textContent = 'Open the sheet in a new tab'
            return link
        },
        close() {
            tab?.close()
        },
    }
}
