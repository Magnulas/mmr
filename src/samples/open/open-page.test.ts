import { afterEach, beforeEach, expect, test, vi } from 'vitest'

const { show, close, reserve, validate } = vi.hoisted(() => {
    const show = vi.fn()
    const close = vi.fn()
    return { show, close, reserve: vi.fn(() => ({ show, close })), validate: vi.fn() }
})
vi.mock('#src/samples/open/sheet-tab', () => ({ sheetTab: reserve }))
vi.mock('@mmr/site/src/samples/upgrade/upgrade-sheet', () => ({
    sheetSource: validate, NotASheetError: class extends Error {},
}))

beforeEach(async () => {
    vi.resetModules()
    vi.clearAllMocks()
    document.body.innerHTML = '<script id="site" type="application/json">{}</script><input id="sheet" type="file"><p id="status"></p>'
    show.mockReturnValue(null)
    await import('#src/samples/open/open-page')
})
afterEach(() => vi.restoreAllMocks())

test('reserves a tab before reading the selected file, then opens its validated HTML', async () => {
    const text = vi.fn(async () => {
        expect(reserve).toHaveBeenCalledOnce()
        return '<html>saved</html>'
    })
    const input = document.querySelector<HTMLInputElement>('#sheet')!
    Object.defineProperty(input, 'files', { value: [{ name: 'sheet.html', text }] })
    input.dispatchEvent(new Event('change'))
    await vi.waitFor(() => expect(show).toHaveBeenCalledWith('<html>saved</html>'))
    expect(validate).toHaveBeenCalledWith('<html>saved</html>', {})
    expect(document.querySelector('#status')!.textContent).toContain('new tab')
})

test('closes the reserved tab when the file cannot be read', async () => {
    const input = document.querySelector<HTMLInputElement>('#sheet')!
    Object.defineProperty(input, 'files', { value: [{ name: 'sheet.html', text: async () => { throw new Error('read failed') } }] })
    input.dispatchEvent(new Event('change'))
    await vi.waitFor(() => expect(close).toHaveBeenCalledOnce())
    expect(show).not.toHaveBeenCalled()
    expect(document.querySelector('#status')!.textContent).toContain('could not be read')
})
