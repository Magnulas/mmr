# 2-CODE-REFACTOR — the site (mmr.github.io)

### SITE-R21. Dead code: unused imports, an unused body parser, a selector for handlers the policy forbids — Low
- **Where:** `stories/rpg.stories.ts:1` (`svg`, `TemplateResult`, `css` are imported, never used); `.storybook/middleware.js:3` (`urlencoded` is never used) and `:49` (`express.json()` parses bodies for a router with only `GET` routes); `samples/assets/css/print.css:56` (`[onclick]::after`: no fragment has an `onclick`, and the sheets' Content-Security-Policy refuses inline handlers).
- **What:** leftovers of earlier versions. `validate`'s stylesheet check skips selectors with `::` (`pack/checks.ts:214`), so it cannot report the print rule.
- **Fix:** delete them.
- **Size:** S.
