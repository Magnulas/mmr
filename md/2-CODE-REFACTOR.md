# 2-CODE-REFACTOR — the site (mmr.github.io)

### SITE-R19. `characterSheetContent` writes data-formula's attribute names out, for a reason that no longer holds — Low
- **Where:** `src/samples/docs/rpg/character-sheet-content.ts:11-16` (`EXPRESSION_PREFIX`, `USE_ATTRIBUTE` and the comment that explains them).
- **What:** the comment says `pack/build.ts` and the Storybook middleware load the file without the `source` condition. That stopped being true with DOC-N1: `build-samples`, `dev` and `validate` run `tsx --conditions=source` (`package.json:25`, `:30`, `:31`), the middleware registers a resolve hook that adds `source` for every `@mmr/*` import (`.storybook/middleware.js:17-22`), and the file next to it already imports `@mmr/document/migrations` (`character-sheet-document.ts:8`). `pack/checks.ts:12` imports the same two names from `@mmr/data-formula/attributes`.
- **Fix:** `import { expressionPrefix, useAttribute } from '@mmr/data-formula/attributes'`, and delete the two constants and the comment.
- **Size:** S.

### SITE-R20. Comments name review items of review files that no longer exist — Low
- **Where:** `src/samples/content-security-policy.ts:3` and `content-security-policy.test.ts:1` ("UNRESOLVED SITE-SEC2", resolved), `src/samples/upgrade/upgrade-sheet.ts:2`, `upgrade-document.ts:2` and `upgrade-sheet.test.ts:1` ("ARCHITECTURE A1 step 5", "TEST-COVERAGE T1b"), `test/sheets/sheets.test.ts:2` ("TEST-COVERAGE T5"), `:162` ("(A3)"), `:274` ("(S1)"), `vitest.sheets.config.ts:2` ("TEST-COVERAGE T5"), `samples/assets/css/rpg.css:3` ("ARCHITECTURE A3").
- **What:** the site's numbered review files were folded into `md/UNRESOLVED.md` and deleted (`3e6b4ef`). The IDs now lead nowhere but to git history, and unprefixed ones (A3, S1) read as another package's.
- **Fix:** drop the parenthesized IDs. Where one stood for a reason, write the reason ("the upgrade page moves a saved sheet to the latest release"). `mmr/`'s own references (`pack/build-lib.ts:2`, "its ARCHITECTURE A2") are in the submodule's history and stay.
- **Size:** S.

### SITE-R21. Dead code: unused imports, an unused body parser, a selector for handlers the policy forbids — Low
- **Where:** `stories/rpg.stories.ts:1` (`svg`, `TemplateResult`, `css` are imported, never used); `.storybook/middleware.js:3` (`urlencoded` is never used) and `:49` (`express.json()` parses bodies for a router with only `GET` routes); `samples/assets/css/print.css:56` (`[onclick]::after`: no fragment has an `onclick`, and the sheets' Content-Security-Policy refuses inline handlers).
- **What:** leftovers of earlier versions. `validate`'s stylesheet check skips selectors with `::` (`pack/checks.ts:214`), so it cannot report the print rule.
- **Fix:** delete them.
- **Size:** S.
