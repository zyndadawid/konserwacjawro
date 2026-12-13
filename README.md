# KonserwacjaWRO

Static scientific journal website using React, Vite, HashRouter, i18next and react-i18next. Polish is the default. English interface text is available in the existing protected preview; editorial/scientific translations are supplied and approved separately by the journal.

## Run and deploy

Node 22+ is required by the current toolchain.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run i18n:check
npm run build
```

Deploy the contents of `dist/` exactly as before. No backend, database, translation API, SSR or rewrite rules are required. Hash routes and all existing public file paths remain unchanged. Vite configuration and the existing `.env` are unchanged.

The existing preview settings are `VITE_SITE_PROTECTION=true` and a nonempty `VITE_SITE_PASSWORD`, configured locally/in the build environment. Both languages remain behind `PasswordGate`. Without protection (or without a password), the EN switch is disabled and a stored EN preference cannot enable the incomplete public English version. The password gate remains client-side preview protection, not server-side authentication; static assets and build-time environment values remain accessible as in the original implementation. Do not regard it as protection for confidential material.

## Translation workflow

See [the i18n content guide](docs/I18N.md) for data structure, adding translations, document variants, missing-content reporting and publication approval. See [verification](docs/I18N-VERIFICATION.md) for preservation and browser checks.

- `npm run i18n:check` validates language keys, rich-content structure and download files, and lists missing English entries. It succeeds with explicitly pending editorial translations.
- `npm run i18n:release-check` is the strict whole-corpus completeness check. It currently fails intentionally: Polish fallbacks are never counted as English translations.
- Publication of EN requires an explicit editorial approval decision and a deliberate change to the preview-only language policy; adding translations does not automatically publish English.
