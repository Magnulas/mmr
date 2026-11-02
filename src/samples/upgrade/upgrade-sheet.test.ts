/** upgradeSheet: a saved sheet moved to the latest release. */

import { describe, expect, test } from 'vitest'

import { characterSheetDocument } from '@mmr/site/src/samples/docs/rpg/character-sheet-document'
import { NotASheetError, sheetSource, upgradeSheet } from '@mmr/site/src/samples/upgrade/upgrade-sheet'

const siteBase = 'https://site.example/'
const releaseOf = (tag: string) => `https://cdn.example/gh/owner/repo@${tag}/`
const oldRelease = releaseOf('v1.0.0')
const latest = { siteBase, release: releaseOf('v2.0.0') }

/**A sheet as built for `base`, its URLs under it and `pin` declared, as the site's build writes it; one built before a release declares none*/
function builtSheet(base: string, pin: { from: string, to: string } | null = { from: siteBase, to: oldRelease }) {
    return characterSheetDocument({
        lang: 'en',
        title: 'Sheet',
        description: 'A sheet',
        libRoot: `${base}lib/`,
        samplesRoot: `${base}samples/`,
        styleSheets: [`${base}samples/docs/rpg/game/assets/css/game.css`],
        content: `<section slot="a"><img src="${base}samples/docs/rpg/game/assets/images/logo.png"><input value="kept"></section>`,
        pin: pin ?? undefined,
    })
}

/**What a save adds to a shared sheet: a room on the synced element and its state blob in <head>*/
function sharedCopy(html: string, rooms: { id: string, room: string, password: string }[]) {
    let copy = html
    for (const { id, room, password } of rooms) {
        copy = copy.replace(`id="${id}"`, `id="${id}" data-room="${room}" data-password="${password}"`)
        copy = copy.replace('</head>', `<script type="application/x-dom-shared-page-state" data-for="${id}" data-format-version="5" data-body-hash="abc">QUJD</script></head>`)
    }
    return copy
}

const savedPinned = builtSheet(oldRelease)

/**The sources a sheet's Content-Security-Policy runs scripts from*/
const scriptSources = (html: string) => new DOMParser().parseFromString(html, 'text/html')
    .querySelector('meta[http-equiv="Content-Security-Policy"]')?.getAttribute('content')
    ?.split('; ').find(directive => directive.startsWith('script-src '))?.split(' ').slice(1)

describe('upgradeSheet', () => {
    test('moves the URLs and the declared pin from the old release to the latest', () => {
        const upgraded = upgradeSheet(savedPinned, latest)

        expect(upgraded).not.toContain(oldRelease)
        expect(upgraded).toContain(`src="${latest.release}lib/mmr.bundle.js"`)
        expect(upgraded).toContain(`href="${latest.release}samples/docs/rpg/game/assets/css/game.css"`)
        expect(upgraded).toContain(`src="${latest.release}samples/docs/rpg/game/assets/images/logo.png"`)
        expect(upgraded).toContain(`"pin":{"from":"${siteBase}","to":"${latest.release}"}`)
    })

    test('leaves the rest of the file byte for byte', () => {
        const upgraded = upgradeSheet(savedPinned, latest)
        expect(upgraded.replaceAll(latest.release, oldRelease)).toBe(savedPinned)
    })

    test('pins a copy saved before pinning, which loads from the site itself and declares no pin', () => {
        const unpinned = builtSheet(siteBase, null)
        expect(unpinned).not.toContain('"pin"')
        const upgraded = upgradeSheet(unpinned, latest)

        expect(upgraded).toContain(`src="${latest.release}lib/mmr.bundle.js"`)
        expect(upgraded).toContain(`href="${latest.release}samples/assets/css/rpg.css"`)
        //The pin declares the site as what it rewrites, and the release as what it now loads
        expect(upgraded).toContain(`"pin":{"from":"${siteBase}","to":"${latest.release}"}`)
        const declared = /<script type="application\/mmr\+json">([^<]*)<\/script>/.exec(upgraded)![1]!
        expect(() => JSON.parse(declared)).not.toThrow()
    })

    test('pins an unpinned copy whose player text looks like a pin, and leaves that text alone', () => {
        const typed = '"pin":{"from":"x","to":"y"}'
        const unpinned = builtSheet(siteBase, null).replace('<input value="kept">', `<textarea>${typed}</textarea>`)

        const upgraded = new DOMParser().parseFromString(upgradeSheet(unpinned, latest), 'text/html')

        expect(JSON.parse(upgraded.querySelector('script[type="application/mmr+json"]')!.textContent!).pin).toEqual({ from: siteBase, to: latest.release })
        expect(upgraded.querySelector('textarea')!.textContent).toBe(typed)
    })

    test('returns a copy already on the latest release unchanged', () => {
        const current = sharedCopy(builtSheet(latest.release), [{ id: 'character-sheet', room: 'dom-shared-page/kept', password: 'kept' }])
        expect(upgradeSheet(current, latest)).toBe(current)
    })

    test('refuses a file that is not a sheet', () => {
        expect(() => upgradeSheet('<!DOCTYPE html><html><head></head><body><p>a page</p></body></html>', latest)).toThrow(/not a character sheet/)
    })

    test('refuses a sheet that loads its scripts from somewhere other than the site or a release', () => {
        expect(() => upgradeSheet(builtSheet('http://localhost:6007/'), latest)).toThrow(/not a character sheet/)
    })

    test('gives every synced element a fresh room and password, and drops its saved state', () => {
        const shared = sharedCopy(savedPinned.replace('<input value="kept">', '<input value="kept"><div id="notes"></div>'), [
            { id: 'character-sheet', room: 'dom-shared-page/first', password: 'first-password' },
            { id: 'notes', room: 'dom-shared-page/second', password: 'second-password' },
        ])

        const upgraded = upgradeSheet(shared, latest)

        const rooms = [...upgraded.matchAll(/ data-room="([^"]*)" data-password="([^"]*)"/g)].map(([, room, password]) => ({ room, password }))
        expect(rooms).toHaveLength(2)
        expect(new Set(rooms.flatMap(({ room, password }) => [room, password])).size).toBe(4)
        for (const { room, password } of rooms) {
            expect(room).toMatch(/^dom-shared-page\/[0-9a-f]{32}$/)
            expect(['dom-shared-page/first', 'dom-shared-page/second']).not.toContain(room)
            expect(['first-password', 'second-password']).not.toContain(password)
        }
        expect(upgraded).not.toContain('application/x-dom-shared-page-state')
    })

    test('refuses a sheet from before the loader, which carries its hooks inline', () => {
        const legacy = `<!DOCTYPE html><html><head><script src="${oldRelease}lib/mmr.bundle.js" type="text/javascript"></script>` +
            `<script type="module">import { monitorDataFormulas } from "${oldRelease}lib/monitor-data-formulas.bundle.js"</script></head><body></body></html>`
        expect(() => upgradeSheet(legacy, latest)).toThrow(/too old to upgrade/)
    })

    test('leaves text the player typed alone, however much it looks like markup', () => {
        const typed = ` data-room="typed-room" data-password="typed-password" src="${oldRelease}typed"`
        const shared = sharedCopy(savedPinned.replace('<input value="kept">', `<textarea>${typed}</textarea>`), [
            { id: 'character-sheet', room: 'dom-shared-page/first', password: 'first-password' },
        ])

        const upgraded = upgradeSheet(shared, latest)

        expect(upgraded).toContain(`<textarea>${typed}</textarea>`)
        expect(upgraded).not.toContain('dom-shared-page/first')
    })

    test('rewrites a tag whose attribute value holds a ">"', () => {
        const formula = savedPinned.replace('<img src=', '<img data-fx-expr-title="a > b" src=')
        expect(upgradeSheet(formula, latest)).toContain(`data-fx-expr-title="a > b" src="${latest.release}samples/docs/rpg/game/assets/images/logo.png"`)
    })

    test("moves the policy's sources from the old release to the latest, keeping the site's", () => {
        //Saved from the site: the policy names the site and the release, and the save moved the URLs to the release
        const saved = builtSheet(siteBase).replaceAll(`src="${siteBase}`, `src="${oldRelease}`).replaceAll(`href="${siteBase}`, `href="${oldRelease}`)
        expect(scriptSources(saved)).toEqual([`${siteBase}lib/`, `${oldRelease}lib/`, "'wasm-unsafe-eval'"])

        expect(scriptSources(upgradeSheet(saved, latest))).toEqual([`${siteBase}lib/`, `${latest.release}lib/`, "'wasm-unsafe-eval'"])
    })

    test('gives a copy saved before the policy the latest release\'s', () => {
        const unprotected = savedPinned.replace(/\n *<meta http-equiv="Content-Security-Policy"[^>]*>/, '')
        expect(scriptSources(unprotected)).toBeUndefined()

        expect(scriptSources(upgradeSheet(unprotected, latest))).toEqual([`${latest.release}lib/`, "'wasm-unsafe-eval'"])
    })

    test('adds no room to a sheet that was never shared', () => {
        expect(upgradeSheet(savedPinned, latest)).not.toContain('data-room')
    })
})

describe('sheetSource', () => {
    test("names the base a sheet of the site or of one of its releases loads from", () => {
        expect(sheetSource(builtSheet(siteBase, null), latest)).toBe(siteBase)
        expect(sheetSource(savedPinned, latest)).toBe(oldRelease)
    })

    test('without a release, takes sheets of the site alone', () => {
        expect(sheetSource(builtSheet(siteBase, null), { siteBase })).toBe(siteBase)
        expect(() => sheetSource(savedPinned, { siteBase, release: null })).toThrow(NotASheetError)
    })

    test('refuses a page that is no sheet of this site', () => {
        const foreign = builtSheet('https://elsewhere.example/', null)
        expect(() => sheetSource(foreign, latest)).toThrow(NotASheetError)
        expect(() => sheetSource('<!DOCTYPE html><title>Page</title><script>alert(1)</script>', latest)).toThrow(NotASheetError)
    })

    test('refuses a sheet from before the loader', () => {
        const legacy = savedPinned.replace(/(<script\b[^>]*mmr\.documents\.js"[^>]*?)\s+type="module"/, '$1')
        expect(legacy).not.toBe(savedPinned)
        expect(() => sheetSource(legacy, latest)).toThrow(/too old/)
    })
})
