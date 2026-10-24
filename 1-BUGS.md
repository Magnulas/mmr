# 1-BUGS — @mmr/site

Findings of the comment compression of 2026-10-24, not a full review: each was noticed while reading the comments and checked against the code. Out of scope: everything else, including `mmr/` and `lib/`.

### SITE-B25. `storybook dev` builds only the first editor window from source — Low
- **Where:** .storybook/middleware.js:30-31, .storybook/middleware.js:61
- **What:** `entries.find(e => e.kind === 'window')` takes the first window entry of mmr/build/lib-entries.js, formula-editor-window, and only `/lib/formula-editor-window.bundle.js` gets a route. The list now also has svg-editor-window (mmr/build/lib-entries.js:19), so under `storybook dev` its bundle comes from the static lib/ (.storybook/main.ts:14), whatever was last built, not from source. Latent: the site's stories open only the formula editor. The submodule's own middleware already serves every window (mmr/.storybook/middleware.js:21).
- **Fix:** Filter all entries of kind 'window' and register a route per entry, as mmr/.storybook/middleware.js does; update the comment above to say "each editor window".
- **Size:** S
- **Depends on:** none
- **Obsoleted by:** none
