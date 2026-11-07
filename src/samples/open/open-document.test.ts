/** openDocument: the page that opens a saved sheet in a new tab. */

import { describe, expect, test } from 'vitest'

import { openDocument } from '@mmr/site/src/samples/open/open-document'

const parse = (html: string) => new DOMParser().parseFromString(html, 'text/html')
const policyOf = (page: Document) => new Map(page.querySelector('meta[http-equiv="Content-Security-Policy"]')!.getAttribute('content')!
    .split('; ').map(directive => {
        const [name, ...sources] = directive.split(' ')
        return [name!, sources]
    }))

const siteBase = 'https://owner.example/site/'
const release = 'https://cdn.example/gh/owner/repo@0123abcd/'

describe('openDocument', () => {
    test('carries the site for the page script and offers a file to pick', () => {
        const page = parse(openDocument({ siteBase, release }))
        expect(JSON.parse(page.querySelector('#site')!.textContent!)).toEqual({ siteBase, release })
        expect(page.querySelector('#sheet')).not.toBeNull()
        expect(page.querySelector('#frame, iframe')).toBeNull()
        expect(page.body.textContent).toContain('new tab')
    })

    test("runs scripts from the site's lib and every release of its owner, no inline script and nothing by 'self'", () => {
        const policy = policyOf(parse(openDocument({ siteBase, release })))
        expect(policy.get('script-src')).toEqual([`${siteBase}lib/`, 'https://cdn.example/gh/owner/', "'wasm-unsafe-eval'"])
        expect(policy.has('frame-src')).toBe(false)
        expect([...policy.values()].flat()).not.toContain("'self'")
    })

    test('without a release, names the site alone', () => {
        const policy = policyOf(parse(openDocument({ siteBase, release: null })))
        expect(policy.get('script-src')).toEqual([`${siteBase}lib/`, "'wasm-unsafe-eval'"])
    })

    test('declares its Content-Security-Policy before its script', () => {
        const first = parse(openDocument({ siteBase, release })).querySelector('meta[http-equiv="Content-Security-Policy"], script[src]')
        expect(first?.tagName).toBe('META')
    })
})
