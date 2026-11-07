import { afterEach, expect, test, vi } from 'vitest'
import { sheetTab } from '#src/samples/open/sheet-tab'

afterEach(() => vi.restoreAllMocks())

test('reserves a detached tab before the HTML is available and navigates to the HTML itself', async () => {
    const tab = { opener: window, closed: false, location: { replace: vi.fn() }, close: vi.fn() }
    const open = vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window)
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:sheet')
    const pending = sheetTab()

    expect(open).toHaveBeenCalledWith('about:blank', '_blank')
    expect(tab.opener).toBeNull()
    expect(create).not.toHaveBeenCalled()
    expect(pending.show('<html><body>Saved content</body></html>')).toBeNull()
    expect(tab.location.replace).toHaveBeenCalledWith('blob:sheet')
    const blob = create.mock.calls[0]![0] as Blob
    expect(blob.type).toBe('text/html')
    const text = await new Promise(resolve => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.readAsText(blob)
    })
    expect(text).toBe('<html><body>Saved content</body></html>')
})

test.each([null, { closed: true }])('offers a link when the tab is blocked or closed: %s', tab => {
    vi.spyOn(window, 'open').mockReturnValue(tab as Window | null)
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:sheet')
    const link = sheetTab().show('<html></html>')!
    expect(link.href).toBe('blob:sheet')
    expect(link.target).toBe('_blank')
    expect(link.rel).toBe('noopener')
})

test('closes the reserved tab when loading fails', () => {
    const close = vi.fn()
    vi.spyOn(window, 'open').mockReturnValue({ close } as unknown as Window)
    sheetTab().close()
    expect(close).toHaveBeenCalledOnce()
})
