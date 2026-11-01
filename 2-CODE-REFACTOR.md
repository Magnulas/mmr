# 2-CODE-REFACTOR — @mmr/site

Review of 2026-10-31. Since the last review (2026-10-24, 06d6bc2) the Eon sheets embed a symbol library built by pack/symbols.ts (503d8ea), the submodule update e9ac7f0 moved the favicon and the Helmgast images under samples/docs/rpg/assets/, the sheets' layout and fragments were fixed (ccca324), the sheets' formulas moved to Power Fx (ce3506b), and the submodule was updated several times. Out of scope: the `mmr` submodule, whose packages have their own review files, `lib/` (build output) and `node_modules/`. Each refactor keeps the behaviour as it is.

### SITE-R22. validate.ts parses sheet.json and the symbol manifest a second time, apart from buildSheet and buildSymbolLibrary — Low
- **Where:** pack/validate.ts:77-82, pack/sheets.ts:84-85, pack/symbols.ts:25-26
- **What:** buildSheet reads `sheet.json` and resolves `symbolManifest` against the game folder (pack/sheets.ts:84-85), and buildSymbolLibrary parses the manifest and checks that `symbols` is an array (pack/symbols.ts:25-26). Right after buildSheet, validate.ts:77-82 reads and parses both files again and resolves the manifest path again, so that it can list each symbol's `src` as a URL source. That leaves two copies of where a sheet's config lives, how `symbolManifest` is resolved and how the manifest is laid out, and they can drift: a rename of the key or a change to how the path resolves has to be made in both. The validate copy also skips the `Array.isArray` guard.
- **Fix:** In pack/sheets.ts, export `readSheetConfig(dirPath)`, which returns `{ metadata, symbolManifest?: string }` with the manifest path already resolved. In pack/symbols.ts, export `readSymbolManifest(file)`, which returns the parsed `{ symbols, ...manifest }` after the array check. buildSheet and buildSymbolLibrary then call these helpers, and validate.ts calls the same two in place of lines 77-82 and maps `symbols` to `src`. The same files are read and the same URL sources are pushed.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-R23. Two near-identical git command helpers in pack/sheets.ts — Low
- **Where:** pack/sheets.ts:42, pack/sheets.ts:123
- **What:** taggedRelease (line 42) and submoduleState (line 123) each define a local `git = (...args) => execFileSync('git', ['-C', <dir>, ...args], { encoding: 'utf8', ... }).trim()`. The only differences are the directory (the repository root or the mmr submodule) and that the first one discards stderr.
- **Fix:** Add one module-level `git(dir: string, args: string[], { quiet = false } = {})` that passes `stdio: ['ignore', 'pipe', 'ignore']` when `quiet` is set. Call `git(repoRoot, [...], { quiet: true })` in taggedRelease and `git(path.join(repoRoot, mmrDir), [...])` in submoduleState, which keeps each caller's stderr handling.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-R24. validate.ts registers a stylesheet's production-origin check and URL source by hand in two loops — Low
- **Where:** pack/validate.ts:41-47, pack/validate.ts:58-62
- **What:** For each shared stylesheet (lines 41-47) and each game stylesheet (lines 58-62), run() pushes `noProductionOrigin(relative(file), text)` into findings and `{ file: relative(file), base: path.dirname(file), urls: cssUrls(text) }` into urlSources, written out twice. The loops differ only in that the shared one skips the origin check for the generated mmr.default.css and keeps the text for checkStylesheet.
- **Fix:** Add a local `stylesheet(file, text, { checkOrigin = true } = {})` that pushes both entries. Call it from both loops, from the shared one with `checkOrigin: path.basename(file) !== 'mmr.default.css'`. The game loop shrinks to one line, and the order and content of the findings stay the same.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-R25. The built sheet's href/src walk is written twice, in the build and in the pin check — Low
- **Where:** src/samples/docs/rpg/character-sheet-content.ts:56-63, pack/checks.ts:249-254
- **What:** characterSheetContent makes the fragments' URLs absolute by walking `[href], [src]` × `['href', 'src']` and skipping fragment links that start with '#' (character-sheet-content.ts:57-62). checkPinnable checks the same set of attributes with an identical nested loop and the same '#' exclusion (checks.ts:249-254). Which URLs the pin rewrites is meant to be one rule, but it is written twice, so a change to it (for example adding `poster` or `srcset`) has to be made in both places for the check to keep matching the build.
- **Fix:** In character-sheet-content.ts, export `function* pinnableUrls(root: ParentNode): Generator<{ element: Element, name: string, url: string }>`, which yields every non-fragment href/src. The baseUrl rewrite becomes `for (const { element, name, url } of pinnableUrls(content)) element.setAttribute(name, new URL(url, baseUrl).href)`. checkPinnable imports the generator and keeps only its `startsWith(siteBase)` test; pack/ already imports from src/ through `@mmr/site/src/...`.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none

### SITE-R26. dev.ts and sheets.ts work out the repository root again rather than using the exported repoRoot — Low
- **Where:** pack/dev.ts:18, pack/sheets.ts:24, pack/sheets.ts:103
- **What:** pack/sheets.ts exports `repoRoot` (line 24). Still, `upgradePagePath` in the same file is built from `import.meta.dirname, '../samples/upgrade.html'` (line 103), and dev.ts recomputes the root as `path.join(import.meta.dirname, '..')` for createDevServer (line 18), although pack/sheets is already loaded through its dynamic import of './dev-server' (line 15). That makes three ways of locating the same folder.
- **Fix:** In pack/sheets.ts:103, use `path.join(repoRoot, 'samples/upgrade.html')`. In dev.ts, take `repoRoot` from a dynamic import of './sheets' beside line 15 and pass it on line 18. The resolved paths do not change.
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
