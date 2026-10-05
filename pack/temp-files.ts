import fs from 'fs/promises'
import os from 'os'
import path from 'path'

/** Writes each of `files` (a relative path to its text) under `dir`, making the folders on the way. */
export async function writeFiles(dir: string, files: Record<string, string>): Promise<void> {
    for (const [name, text] of Object.entries(files)) {
        await fs.mkdir(path.dirname(path.join(dir, name)), { recursive: true })
        await fs.writeFile(path.join(dir, name), text)
    }
}

/** A fresh folder in the system's temp folder, its name starting with `prefix`, holding `files`. */
export async function tempFolder(prefix: string, files: Record<string, string> = {}): Promise<string> {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), prefix))
    await writeFiles(dir, files)
    return dir
}
