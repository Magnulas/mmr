import fs from 'node:fs/promises'
import path from 'node:path'
import { discoverSheets, repoRoot, root } from '#pack/sheets'

const label = (name: string) => name.replaceAll('-', ' ')
const identifier = (name: string) => `_${name.replace(/[^a-zA-Z0-9_$]/g, '')}`

// Storybook indexes static CSF exports, so generate one module per game.
export async function rpgStories(samplesRoot = root, outputDir = path.join(repoRoot, '.cache/storybook/rpg')): Promise<string[]> {
    const games = Map.groupBy(await discoverSheets(samplesRoot), sheet => sheet.dir)
    await fs.mkdir(outputDir, { recursive: true })
    return Promise.all([...games].map(async ([dir, sheets]) => {
        const grouped = sheets.length > 1
        const title = `mmr.github.io/rpg${grouped ? `/${label(dir)}` : ''}`
        const stories = sheets.map(({ variant }) => {
            const sheet = variant ?? 'character'
            const name = grouped ? label(sheet).replace(/^./, char => char.toUpperCase()) : label(dir)
            const args = { path: dir, sheet }
            return `export const ${identifier(grouped ? sheet : dir)} = ${JSON.stringify({ name, args })};`
        })
        const file = path.join(outputDir, `${dir}.stories.ts`)
        const source = [
            "import meta from '#stories/rpg';",
            `export default { ...meta, title: ${JSON.stringify(title)} };`,
            ...stories,
            '',
        ].join('\n')
        const previous = await fs.readFile(file, 'utf8').catch(error => {
            if (error.code !== 'ENOENT') throw error
        })
        // Storybook reevaluates its stories callback on updates; rewriting unchanged modules triggers another update.
        if (source !== previous) await fs.writeFile(file, source)
        return file
    }))
}
