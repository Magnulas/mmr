// @vitest-environment node
import { afterEach, expect, test } from 'vitest'
import fs from 'node:fs/promises'
import path from 'node:path'
import { loadCsf } from 'storybook/internal/csf-tools'
import { rpgStories } from '#pack/storybook-stories'
import { tempFolder, writeFiles } from '#pack/temp-files'

const folders: string[] = []
afterEach(async () => {
    await Promise.all(folders.splice(0).map(folder => fs.rm(folder, { recursive: true, force: true })))
})

test('discovers sheets, groups games with several sheets, and leaves single sheets as direct links', async () => {
    const root = await tempFolder('storybook-')
    folders.push(root)
    const samplesRoot = path.join(root, 'samples')
    const outputDir = path.join(root, 'stories')
    await writeFiles(samplesRoot, {
        'Single-Game/html/001.html': '<p>Character</p>',
        'Multi-Game/html/001.html': '<p>Character</p>',
        'Multi-Game/asset-sheet.json': '{}',
        'Multi-Game/html/asset/001.html': '<p>Asset</p>',
        'Variant-Only/asset-sheet.json': '{}',
        'Variant-Only/html/asset/001.html': '<p>Asset</p>',
        'Empty/notes.txt': '',
    })

    const readStories = async () => Promise.all((await rpgStories(samplesRoot, outputDir)).map(async file => {
        const source = await fs.readFile(file, 'utf8')
        const csf = loadCsf(source, { makeTitle: title => title }).parse()
        const module = await import(`data:text/javascript,${encodeURIComponent(source.replace("import meta from '#stories/rpg';", 'const meta = {};'))}`)
        const exports = Object.keys(module).filter(name => name !== 'default').map(name => module[name])
        return { title: csf.meta.title, stories: csf.stories.map(story => exports.find(value => value.name === story.name)) }
    }))
    expect(await readStories()).toEqual([
        { title: 'mmr.github.io/rpg/Multi Game', stories: [
            { name: 'Character', args: { path: 'Multi-Game', sheet: 'character' } },
            { name: 'Asset', args: { path: 'Multi-Game', sheet: 'asset' } },
        ] },
        { title: 'mmr.github.io/rpg', stories: [{ name: 'Single Game', args: { path: 'Single-Game', sheet: 'character' } }] },
        { title: 'mmr.github.io/rpg', stories: [{ name: 'Variant Only', args: { path: 'Variant-Only', sheet: 'asset' } }] },
    ])

    await fs.rm(path.join(samplesRoot, 'Multi-Game/html/asset'), { recursive: true })
    expect((await readStories())[0]).toEqual({
        title: 'mmr.github.io/rpg',
        stories: [{ name: 'Multi Game', args: { path: 'Multi-Game', sheet: 'character' } }],
    })
})

test('leaves generated modules untouched when fragment edits do not change the stories', async () => {
    const root = await tempFolder('storybook-')
    folders.push(root)
    const samplesRoot = path.join(root, 'samples')
    const outputDir = path.join(root, 'stories')
    await writeFiles(samplesRoot, {
        'First-Game/html/001.html': '<p>Character</p>',
        'Second-Game/html/001.html': '<p>Character</p>',
    })
    const files = await rpgStories(samplesRoot, outputDir)
    const timestamp = new Date('2000-01-01T00:00:00Z')
    await Promise.all(files.map(file => fs.utimes(file, timestamp, timestamp)))

    await writeFiles(samplesRoot, { 'First-Game/html/001.html': '<p>Updated character</p>' })
    for (let update = 0; update < 2; update++) {
        expect(await rpgStories(samplesRoot, outputDir)).toEqual(files)
        expect(await Promise.all(files.map(async file => (await fs.stat(file)).mtimeMs)))
            .toEqual(files.map(() => timestamp.getTime()))
    }

    await writeFiles(samplesRoot, {
        'First-Game/asset-sheet.json': '{}',
        'First-Game/html/asset/001.html': '<p>Asset</p>',
    })
    expect(await rpgStories(samplesRoot, outputDir)).toEqual(files)
    expect(await fs.readFile(files[0], 'utf8')).toContain('export const _asset')
    expect((await fs.stat(files[0])).mtimeMs).not.toBe(timestamp.getTime())
    expect((await fs.stat(files[1])).mtimeMs).toBe(timestamp.getTime())
})
