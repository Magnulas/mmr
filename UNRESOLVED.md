# UNRESOLVED — mmr.github.io

Review items from the six review files that no commit since `fc90ec9` resolves. Labels are those of the source files: `1. BUGS.md` (B, S), `2. CODE-REFACTOR.md` (R), `3. SECURITY-ISSUES.md`, `4. TEST-COVERAGE.md` (T), `5. ARCHITECTURE-IMPROVEMENTS.md` (A), `6. PACKAGE-IMPROVEMENTS.md` (P). Items a commit resolves only in part say what was left.

## 5. ARCHITECTURE

### A1. Saved sheets pinned to a release, with an upgrade page — steps 1 and 4
Step 2 (the pin in `characterSheetDocument`), the "every URL starts with `SITE_BASE`" check and step 3 (`samples/upgrade.html`, built from `src/samples/upgrade/` with `lib/upgrade.bundle.js`, and T1b's tests; 2026-10-05) are done, and so is the library's save-time rewrite: both of @mmr/document's save paths now pin (its P9, 2026-10-04). Rooms are also met under the pinned release (its A9), so the upgrade page only has to re-mint `data-room`/`data-password` on each synced element. Open:
1. Tag the current release. Pinned sheets load from the tagged commit through jsDelivr. *The owner decided on 2026-10-04 not to tag one until the site is officially published.*
4. Run migrations once at boot when a sheet's schema is older (@mmr/document NEW-FEATURES F1). *Out of the review's scope: a new feature.*
