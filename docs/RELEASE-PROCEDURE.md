# Releasing the site

A release is a git tag. GitHub Pages serves `master` as it is, so the site itself has no release step: a release only decides what a sheet saved from the site keeps running. The build pins saved copies to the latest tag reachable from `HEAD`, by that tag's full commit hash on jsDelivr (`taggedRelease` in `pack/sheets.ts`), and `samples/upgrade.html` moves older saved sheets to it. Until the first tag, the sheets declare no pin and saved copies load `lib/` from the site.

## Steps

1. **Check the release candidate.** On `master`, with the submodule at the commit to release and a clean tree:
   ```sh
   git submodule update --init
   npm ci
   npm run build
   npm test
   npm run test:sheets
   git status   # nothing changed: lib/ and the sheets were already built from these sources
   ```
   Commit whatever the build changed before going on; `npm run validate` checks that `lib/` was built from the submodule's pinned commit on a clean tree.
2. **Set the version.** Bump `version` in `package.json` and commit it.
3. **Tag that commit** with an annotated tag named after the version:
   ```sh
   git tag -a v<version> -m "Release v<version>"
   ```
4. **Rebuild the sheets against the tag.** With the tag reachable from `HEAD`, the build declares it as the sheets' pin and the upgrade page's release:
   ```sh
   npm run build
   git commit -am "Sheets pinned to v<version>"
   ```
   Until this rebuild, `npm run validate` fails: the committed sheets no longer match what their sources build.
5. **Push the branch and the tag** to GitHub:
   ```sh
   git push origin master v<version>
   ```
   jsDelivr serves the tagged commit only once it is on GitHub.

## After the push

- `https://cdn.jsdelivr.net/gh/<owner>/<repo>@<tag commit>/lib/mmr.documents.js` loads (`git rev-list -n 1 v<version>` prints the commit).
- A built sheet declares that URL as its pin, and a copy saved from the site loads its scripts and assets from it.
- `samples/upgrade.html` offers a file to pick instead of saying there is no release, and moves a sheet saved from an earlier release to this one.

## Rules

- Never move or delete a pushed tag. Saved copies are pinned to the commit, not the tag, so moving the tag only misleads; a fix is a new release.
- `SITE_PIN=https://cdn.jsdelivr.net/gh/<owner>/<repo>@<commit sha>/ npm run build-samples` pins to a release by hand, for instance one that is not the latest tag. Use the full 40-character hash.
- A site served from somewhere other than `<owner>.github.io` (`SITE_BASE`) gets no pin from a tag, since jsDelivr only mirrors GitHub; set `SITE_PIN` for it.
