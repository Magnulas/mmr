/** upgradeDocument: the upgrade page, with the release it moves sheets to written into it. */

import { describe, expect, test } from 'vitest'

import { upgradeDocument } from '@mmr/site/src/samples/upgrade/upgrade-document'

const parse = (html: string) => new DOMParser().parseFromString(html, 'text/html')

describe('upgradeDocument', () => {
    test('without a release, says there is none and offers no file to pick', () => {
        const page = parse(upgradeDocument(null))
        expect(page.querySelector('#sheet')).toBeNull()
        expect(JSON.parse(page.querySelector('#release')!.textContent!)).toBeNull()
        expect(page.body.textContent).toContain('no release to upgrade to')
    })

    test('with a release, carries it for the page script and offers a file to pick', () => {
        const release = { siteBase: 'https://site.example/', release: 'https://cdn.example/gh/owner/repo@v2.0.0/' }
        const page = parse(upgradeDocument(release))
        expect(JSON.parse(page.querySelector('#release')!.textContent!)).toEqual(release)
        expect(page.querySelector('#sheet')).not.toBeNull()
    })

    test('declares its Content-Security-Policy before its script', () => {
        const policy = parse(upgradeDocument(null)).querySelector('meta[http-equiv="Content-Security-Policy"], script[src]')
        expect(policy?.getAttribute('content')).toContain("script-src 'self'")
    })
})
