### F9. Sheet upgrades - By upgrading references
Provide a upgrade page where a user can upload their sheet and have it update to a later version. The update will only update scripts and css urls to point to the latest git tag commited, the actual DOM is not touched

### Left over from the review files (1–3)
- **B1. Submodule URL is a local path:** `.gitmodules` points at `/mnt/hgfs/git/mmr`. The library has no public GitHub repo yet. Create one, set it in `.gitmodules`, and keep the local path in `.git/config` only.
- **B2. `lib/` is built from an uncommitted submodule:** commit and push inside `mmr/`, stage the new gitlink, rebuild `lib/`, and commit the gitlink and `lib/` together.
- **A2. Pin saved sheets to a git tag:** the save path (`serializeDocument` / `downloadPage` and the sharing hook in @mmr/document) has no way to rewrite URLs. The library needs an option such as `rewriteUrls(html)` for the site to pin `https://magnulas.github.io/mmr/` to `https://cdn.jsdelivr.net/gh/magnulas/mmr@<tag>/`. Related: F9 above.
- **A4. `@layer` cascade:** layering `mmr.default.css`, `rpg.css` and the game CSS reorders the cascade. Do it with before/after screenshots of all three sheets.
- **A6. Nothing writes into `samples/`:** build into `dist/site/` and deploy it with a Pages workflow, then stop committing `character-sheet.html` and the `mmr.default.css` copy.
- **R2. Shared ruled textareas:** Mutant Chronicles rules every textarea, Eon III only `details > textarea` and `td > textarea`. Decide on one scope, then move the rule into `rpg.css`. Needs screenshots.
- **R12. stylelint:** not installed. Add it with `no-duplicate-selectors` and `declaration-block-no-duplicate-properties`.
- **R12. Alias check:** check that the aliases a formula expression uses are bound by its selector.
- **R14. MathML from the formula:** generate Eon III's MathML from the formula definitions so the two can't disagree (optional).
- **R13. Section wrappers:** Eon III and Mutant Chronicles have no common section wrapper, so their sections aren't wrapped in a partial.
- **Rules checks:**
  - S2: Eon III's two SI values.
  - S3: Mutant Chronicles "Focus" column.
  - S4: Eon V load sources.
  - S5: copying a cell duplicates ids and radio names.
- **Eon V 025 has three `<thead>`s in one table:** `npm run validate` warns about it.
- **Storybook untested:** the rpg story's loader (partials, `sheet.json`) is typechecked but has not been run.

### Left over from 4. PACKAGE-IMPROVEMENTS.md
- **P1.7. Unused assets (not deleted, by choice):**
  - `Mutant-Chronicles-III/assets/images/`: `background.png` (7.2 MB), `logo.png`, `logo_horizontal.png`, `shield.svg`, `hit-location.svg`, and `background-tile.png` (replaced by `.webp`)
  - `Eon-V/assets/images/`: `frame2.png` (1.2 MB), and `frame.png` (replaced by `.webp`)
  - `Eon-III/assets/fonts/eon-3.*`
  - `samples/assets/fonts/medieval-sharp/` and `prince-valiant/` (its 1001fonts EULA may not allow redistribution)
  - the unused Sorts Mill Goudy files (Italic, `OFLGoudyStMTT.ttf`, `webfonts/`)

  `npm run validate` lists them as warnings.
- **P1.2. Table headers:** several tables have no `<th>` column headings, so their fields have no name for a screen reader. Among them are Eon III's weapon and armour tables and the Eon V skill tables 012–018 (their rows are now named after the skill, but the columns aren't). Adding `<thead>`s with `scope="col"` needs the right heading text: what is the third column of the Eon V skill tables?
- **P2.2. Rules pass:** verify these against the rulebooks, and add a "rules notes" comment with page references per game:
  - S2: Eon III's two SI values
  - S3: the Mutant Chronicles "Focus" column
  - S4: the Eon V load sources
- **P2.3. Blank as 0:** Eon III's multi-input derived values now count a blank input as 0 (`sum`), so on an empty sheet they show 0 rather than "—". Single-input ones stay blank (showing "—") until filled.
- **P2.1. Grid breakpoint:** the sheets' narrow-screen CSS assumes mmr-dynamic-grid falls to one column below 600px. That is the library's behaviour to provide or confirm.
- **Unchecked visual changes from 4.:** none of these have been looked at in a browser yet:
  - P1.3: chevrons, focus outlines, Eon III's summary showing on focus
  - P1.4: the print stylesheet
  - P1.5: the derived-field styling
  - P2.1: the narrow-screen rules
  - P2.5: the wider Mutant Chronicles cost fields
  - P3.3: the fallback fonts
  - P3.4: the darker Mutant Chronicles field rules

