# Final About-image handling and validation (2026-11-05)

Two legacy asset paths remain unavailable in the uploaded originals:

- `/images/about/15.webp`
- `/images/about/16.webp`

No replacement or duplicate was fabricated for these URLs. They remain explicitly unresolved in `audit/original-image-paths.csv` and will return 404 unless actual source images are provided or the URLs are remapped to verified equivalent assets.

## Referenced content verification

Checked every extracted `content` field and featured `image` in `lib/captured-content.json` against files inside `public/`. The two About paths **are not explicitly referenced by those extracted content records**. All 75 distinct referenced local `/captured/assets/...` or `/images/...` assets in those records resolve to files on disk (0 missing local referenced assets in this limited scan). This check does not establish site-wide completeness for CSS assets, scripts, or every image URL present in unrelated pages.

## Route checks

- `node scripts/check-routes.mjs` — PASS
- `node scripts/check-legacy-php.mjs` — PASS (52 / 52 `.php` paths mapped)
- `node scripts/validate-101.mjs` — PASS (64 captured other URLs and 37 article records)

## Production readiness limits

`npm install` could not reach `registry.npmjs.org` (`EAI_AGAIN`) in this environment, so `next build`, runtime page rendering, email/API delivery, and live HTTP response status have not been verified. Run `npm ci` if a lockfile is later generated, or `npm install`, then `npm run build` in a network-enabled development environment. Do not deploy before obtaining the necessary rights to use copied brand/content assets and running live QA.
