import { beforeEach, expect, test, vi } from 'vitest'

const { show, close, reserve, request, invitation, validate } = vi.hoisted(() => {
    const show = vi.fn()
    const close = vi.fn()
    return { show, close, reserve: vi.fn(() => ({ show, close })), request: vi.fn(), invitation: vi.fn(), validate: vi.fn() }
})
vi.mock('#src/samples/open/sheet-tab', () => ({ sheetTab: reserve }))
vi.mock('@mmr/dom-shared-page/page-request', () => ({ requestPage: request }))
vi.mock('@mmr/document/features/sharing/keys', () => ({ readInvitation: invitation }))
vi.mock('@mmr/site/src/samples/upgrade/upgrade-sheet', () => ({
    sheetSource: validate, NotASheetError: class extends Error {},
}))

beforeEach(async () => {
    vi.resetModules()
    vi.clearAllMocks()
    document.body.innerHTML = '<script id="site" type="application/json">{}</script><form id="join"><textarea id="key"></textarea></form><p id="status"></p>'
    show.mockReturnValue(null)
    invitation.mockReturnValue({ room: {}, scope: 'release' })
    await import('#src/samples/join/join-page')
})

const submit = () => document.querySelector('#join')!.dispatchEvent(new Event('submit', { cancelable: true }))

test('reserves a tab before requesting the sheet and opens the received HTML', async () => {
    request.mockImplementation(async () => {
        expect(reserve).toHaveBeenCalledOnce()
        return '<html>shared</html>'
    })
    submit()
    await vi.waitFor(() => expect(show).toHaveBeenCalledWith('<html>shared</html>'))
    expect(validate).toHaveBeenCalledWith('<html>shared</html>', {})
    expect(document.querySelector('#status')!.textContent).toContain('new tab')
})

test('does not open a tab for an invalid invitation', () => {
    invitation.mockReturnValue(null)
    submit()
    expect(reserve).not.toHaveBeenCalled()
    expect(request).not.toHaveBeenCalled()
})

test('closes the reserved tab when receiving fails', async () => {
    request.mockRejectedValue(new Error('unavailable'))
    submit()
    await vi.waitFor(() => expect(close).toHaveBeenCalledOnce())
    expect(show).not.toHaveBeenCalled()
})
