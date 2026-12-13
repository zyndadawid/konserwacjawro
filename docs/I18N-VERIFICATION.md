# i18n verification

Implementation started from clean website commit `ab90317` in `/home/david/Documents/apps/konserwacjawro`. The chat working directory was not a Git repository; unrelated application repositories were not modified.

## Preservation

Compared the migrated records with the original exports: all 56 articles retain their titles, existing abstracts/keywords, DOI values, author names, PDF URLs, issue slugs and cover images. Editorial/scientific-board names, affiliations, roles and photo URLs match the baseline. All reviewer lists match. Policy and publication-ethics prose match in full, ignoring JSX formatting whitespace. Scientific-board heading now displays one language at a time; the already supplied “Academic Advisory Board” label is retained in EN. No public assets or routes were renamed.

## Commands and browser checks

- `npm run lint`: passed.
- `npm test`: six Node tests passed (language policy/storage, i18next switching/interpolation, explicit fallback, partial article/document translation, content/reference integrity and recent client corrections).
- `npm run i18n:check`: passed structural/file checks; reports 0 missing UI entries, 96 pending content entries and 63 absent EN document variants.
- `npm run i18n:release-check`: intentionally exits 1 while the English corpus is incomplete.
- `npm run build`: passed using the existing Vite setup. Separate protected-preview and unprotected-public static builds also passed.
- Chromium checked all 16 navigable route/anchor entries in both languages at 1280, 375 and 320 px: 96 combinations, no horizontal overflow or JavaScript page errors.
- Confirmed desktop/touch navigation, active mission link and anchor preservation, route retention, EN persistence across reloads, correct HTML language, visible fallback markers, footer positioning and storage-denied behavior.
- Confirmed the password gate with test-only build credentials. Confirmed an unprotected static build forces PL and disables EN even with a stored EN preference.
- All 63 document URLs returned HTTP 200 from the static build; every referenced cover/document exists locally. No archive or download URL changed.
- Reviewed desktop and 320 px mobile screenshots; typography, palette, footer layout and compact language controls remain consistent.

The browser checks used local Chromium/Playwright against temporary static builds with a test-only password. Existing `.env` and deployment settings were not changed. The Node tests and audit commands are committed for repeatable content maintenance.

`npm install` reports 14 advisories in pre-existing dependency packages (5 moderate, 8 high, 1 critical); none affects the newly added i18n packages. Broad dependency upgrades are outside this change and were not applied. The existing client-side preview gate is not server authentication; its limitations are documented in README.
