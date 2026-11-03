/**
 * The frame a saved sheet runs in, on the open and join pages: its markup goes only into the frame's `blob:` document,
 * never into the page.
 */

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

/** Shows sheets in `container`, each replacing the one before, whose `blob:` URL is revoked. */
export function sheetFrame(container: Element): (html: string, title: string) => void {
    let shown: string | undefined
    return (html, title) => {
        if (shown != null) URL.revokeObjectURL(shown)
        shown = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
        container.replaceChildren(sandboxedFrame(shown, title))
    }
}
