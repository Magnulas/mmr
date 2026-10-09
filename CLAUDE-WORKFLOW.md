# How Claude resolved the site's review

The review of 2026-10-08 of the site (`md/1-BUGS.md` to `md/6-PACKAGE-IMPROVEMENTS.md`, planned by `md/REVIEW-OVERVIEW.site.dot` and the combined `md/REVIEW-OVERVIEW.dot`) was resolved on 2026-10-09 by Claude Code (Opus 5.5) in the VS Code extension. The submodule's packages and `@mmr/document` each have their own `CLAUDE-WORKFLOW.md` under `mmr/`. The git log is the changelog (`git log --grep "SITE-"`).

Still open:

- SITE-A1: the build now pins saved sheets by itself to the latest release tag, by its commit hash on jsDelivr. What is left is the owner's decision to tag the first release once the site is published.

## Workflow

- **Instructions:** `mmr/skills/code-review/REVIEW-IMPLEMENTATION.md`, passed in as a file reference, not as a Skill. The repository's `CLAUDE.md` set the coding rules.
- **Order:** the site depends on every package, so it came last. Each package's resolution was committed in the submodule, and the site then took the new submodule commit ("Updated submodule: … review resolved"). In the site, the build came first: SITE-B22 (`validate` failed), then SITE-P8 (`validate` checks that `lib/` comes from the pinned submodule) and SITE-B23 (`lib/` rebuilt), since a failing build hides everything else. Then the groups in the overview, and the independent items in file order.
- **Per item:** the test that reproduces the defect, and see it fail → fix → `npx tsc --noEmit -p .`, `npx vitest run`, and `npm run build-samples` with `npm run validate` where a sheet or the build changed → for the sheets, `npm run test:sheets` (Playwright, Chromium and Firefox, against `pack/dev.ts`) → remove the item from its review file and both overviews → one commit naming the item IDs. At the end, `npm run build` from the submodule's committed state, then `validate`, the tests and `test:sheets` again.
- **Visual check:** SITE-P5's logo was placed by screenshots of the served sheet, taken with a throwaway Playwright script.
- **Bookkeeping helpers:** the scratchpad Python script described in `mmr/packages/common/CLAUDE-WORKFLOW.md`, and a second one that prunes the combined graphs.
- **Questions to the owner (AskUserQuestion):** SITE-SEC3 (keep `https:` in `object-src`, so linked PDFs and videos keep working; DOC-S12 closes a peer's same-origin embed in mmr-embed and the sharing policy) and SITE-SEC4 (remove the legacy example character). The answers on SITE-B22, SITE-P3 and SITE-P5 were already in `md/UNRESOLVED.md`. The owner's answer on DOC-A12 asked the build to pin published sheets to a release commit on jsDelivr, which `pack/sheets.ts` now does (`taggedRelease`).

## Tools, agents, skills and hooks

| Kind | Used |
|---|---|
| Tools | Bash (git, npm, vitest, Playwright, tsc, the build and `validate`, graphviz `dot`, the helper scripts), Read, Edit, Write, AskUserQuestion |
| Agents (sub-agents) | None |
| Skills | None invoked through the Skill tool |
| Hooks | None configured or triggered |

## Deviations from the review's suggested fixes

- **SITE-P5:** the owner kept the images, so only the unused fonts went: the Goudy italics, TrueType and webfonts, MedievalSharp and Eon III's `eon-3.*`. Following Eon V's title image, the Mutant Chronicles logo is an `<image>` in the portrait painter's SVG, which grew from 312 to 404 high (`--rpg-header-height`), so it overlaps the frame's bottom.
- **SITE-P10:** each source is cited at the commit before its deletion, not moved into an `8-NEW-FEATURES.md`. The required-change rows were all done on 2026-10-06, so they name the commits that did them.
- **SITE-P11:** the legacy `characters/` folder the review wanted a Layout row for was removed by SITE-SEC4, so it has none.
- **SITE-R20:** `@mmr/document`'s own review IDs in site comments ("its ARCHITECTURE A2", "A9") stay, as the item says.

## Noticed, not changed

- The sheets' config declares a `share` root (the grid), while the owner has since said a shared page always shares the whole document (DOC-S11). The config was left as it is.
