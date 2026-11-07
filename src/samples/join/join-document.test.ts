/** joinDocument: the page that asks a shared sheet's room for the sheet and opens it in a new tab. */

import { describe, expect, test } from 'vitest'

import { joinDocument } from '@mmr/site/src/samples/join/join-document'
import { openDocument } from '@mmr/site/src/samples/open/open-document'

const parse = (html: string) => new DOMParser().parseFromString(html, 'text/html')
const policyOf = (html: string) => parse(html).querySelector('meta[http-equiv="Content-Security-Policy"]')!.getAttribute('content')

const siteBase = 'https://owner.example/site/'
const release = 'https://cdn.example/gh/owner/repo@0123abcd/'

describe('joinDocument', () => {
    test('carries the site for the page script and asks for a key', () => {
        const page = parse(joinDocument({ siteBase, release }))
        expect(JSON.parse(page.querySelector('#site')!.textContent!)).toEqual({ siteBase, release })
        expect(page.querySelector('form#join textarea#key')).not.toBeNull()
        expect(page.querySelector('#frame, iframe')).toBeNull()
        expect(page.body.textContent).toContain('new tab')
    })

    test("opens sheets within the open page's policy, declared before its script", () => {
        expect(policyOf(joinDocument({ siteBase, release }))).toBe(policyOf(openDocument({ siteBase, release })))
        expect(policyOf(joinDocument({ siteBase, release: null }))).toBe(policyOf(openDocument({ siteBase, release: null })))
        expect(parse(joinDocument({ siteBase, release })).querySelector('meta[http-equiv="Content-Security-Policy"], script[src]')?.tagName).toBe('META')
    })
})
