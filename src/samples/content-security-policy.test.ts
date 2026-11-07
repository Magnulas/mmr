/** The pages' Content-Security-Policy. */

import { describe, expect, test } from 'vitest'

import { PUBLIC_SIGNALING } from '@mmr/dom-shared-page/transport'
import { openPagePolicy, sheetPolicy, upgradePagePolicy } from '@mmr/site/src/samples/content-security-policy'

const directives = (policy: string) => new Map(policy.split('; ').map(directive => {
    const [name, ...sources] = directive.split(' ')
    return [name!, sources]
}))

const roots = { libRoots: ['https://site.example/lib/', 'https://cdn.example/repo@v1/lib/'], samplesRoots: ['https://site.example/samples/'] }

describe('sheetPolicy', () => {
    test('runs scripts from the lib roots alone, with no inline script, handler or eval', () => {
        const policy = directives(sheetPolicy(roots))

        expect(policy.get('default-src')).toEqual(["'none'"])
        expect(policy.get('script-src')).toEqual([...roots.libRoots, "'wasm-unsafe-eval'"])
        expect(policy.has('script-src-attr')).toBe(false)
        expect(policy.has('script-src-elem')).toBe(false)
    })

    test('lets no markup move the base URL or submit a form', () => {
        const policy = directives(sheetPolicy(roots))

        expect(policy.get('base-uri')).toEqual(["'none'"])
        expect(policy.get('form-action')).toEqual(["'none'"])
    })

    test('connects to the signalling servers sharing uses by default', () => {
        expect(directives(sheetPolicy(roots)).get('connect-src')).toEqual(expect.arrayContaining([...PUBLIC_SIGNALING]))
    })
})

describe('upgradePagePolicy', () => {
    test('runs only its own scripts', () => {
        const policy = directives(upgradePagePolicy)

        expect(policy.get('default-src')).toEqual(["'none'"])
        expect(policy.get('script-src')).toEqual(["'self'"])
        expect(policy.get('style-src')).toEqual(["'self'"])
    })
})

describe('openPagePolicy', () => {
    test("is a sheet's policy without embedded documents", () => {
        const policy = directives(openPagePolicy(roots))
        const sheet = directives(sheetPolicy(roots))

        expect(policy.has('frame-src')).toBe(false)
        expect(policy).toEqual(sheet)
    })
})
