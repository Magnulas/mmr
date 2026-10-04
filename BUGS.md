# Bugs

## The storybook's "download sheet" no longer compiles: `downloadHtml` is gone from `@mmr/document`

- **Where:** `stories/rpg.stories.ts:11` imports `downloadHtml` from `@mmr/document` and calls it at `:89` to save the shown sheet as a file.
- **Cause:** the uncommitted EPUB / "Save as" work in `mmr` replaced `downloadHtml(html: string, fileName: string)` in `mmr/src/features/persistence/download.ts` with `downloadBlob(blob: Blob, fileName: string)`, and dropped `downloadHtml` from the exports of `mmr/src/features/persistence/index.ts`.
- **Effect:**
  - `npx tsc --noEmit -p .` fails with `TS2305: Module '"@mmr/document"' has no exported member 'downloadHtml'`.
  - `npm run build-storybook` fails with `[MISSING_EXPORT] "downloadHtml" is not exported by "mmr/src/index.ts"`.
  - The site's tests, `build-samples` and `validate` are unaffected.
- **Fix:** once the `mmr` change is settled, either call `downloadBlob(new Blob([html], { type: "text/html" }), fileName)` in the story, or have `@mmr/document` keep exporting a `downloadHtml` wrapper.
