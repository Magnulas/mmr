# NEW-FEATURES — @mmr/site

## N1. `validate` warns about a field with no accessible name

- **Why:** naming fields is a build step (`nameFields`), and whether it succeeds depends on how a fragment is written. Today 131 of 1,186 fields come out unnamed (PACKAGE-IMPROVEMENTS P1), and nothing reports it. A new fragment written the same way adds more without anyone noticing.
- **What:** `checkFieldNames(dir, built)` in `pack/checks.ts`. For each `input:not([type=hidden]), select, textarea, mmr-state-counter` of the built sheet with no `aria-labelledby`, `aria-label` or `title`, no enclosing `<label>` and no `label[for]`, it gives a warning `game: <input> in "<nearest summary or heading text>" has no name`. Run it in `validate.ts` beside `checkFormulas`, with a pass and a fail case in `checks.test.ts`, following the existing checks' pattern.
- **Cost:** one function, about 15 lines. It is a warning, not an error, so a field that is deliberately unnamed does not fail the build.
