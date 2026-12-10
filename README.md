# SRK Metals — GitHub-ready Next.js project

**Important:** This is a development build, not a verified production release. The legacy `.php` URLs are kept as public routes, with the old SEO canonical mappings. The original image paths found in uploaded HTML are restored where corresponding valid assets exist. For image coverage, review `audit/original-image-paths.csv`.

## Setup

```bash
npm install
npm run dev
npm run build
```

Node 20.9+ is required. Do not upload the ZIP directly to GitHub: **extract the ZIP and push the contents**. Verify image routes (`/images/...`), HTML `.php` routes and forms after deployment. Live enquiry delivery requires environment variables (see `.env.example`). Original site's private backend is not included.

# SRK Metals — Next.js Multi-page Website (Development Build)

## Included
- Next.js 15 App Router, responsive multi-page interface, mobile menus, navigation, breadcrumbs, search, category/product layouts.
- 8 product categories, 49 named product subcategory routes, fasteners catalog and supporting pages.
- 37 independently written blog topic overviews and original captured **URL slugs**; four blog listing pages in observed source order (10 + 10 + 10 + 7).
- About, contact and capacity pages, quote form, searchable blog directory, wire mesh weight estimate with downloadable CSV, RSS and sitemap.
- `audit/captured-pages.csv`: 64 public page capture route mappings. `audit/blog-37-directory.csv`: 37 article route mappings.

## Run
Install Node.js 20.9+ and run `npm install`, `npm run dev`. Open `http://localhost:3000`. Before deployment run `npm run lint` and `npm run build`, then smoke-test each live route.

## Contact email
Copy `.env.example` to `.env.local`; configure a Resend API key, a verified sender domain, and the receiving mailbox. Without Resend settings, the enquiry form creates a mail draft in the visitor's email app; **it does not automatically deliver submissions**. Do not commit secrets.

## What has and hasn't been verified
Verified: 64 non-article captured URL mappings, 37 unique article slugs, ZIP integrity and data checks. **Not verified**: production Next.js compilation (npm registry DNS unreachable in this environment), live email delivery, pixel-level visual matching, original backend functionality or individual original images. All items require local/CI validation before deployment.

## Content and brand rights
The uploaded source captures were used for factual page inventory, page grouping and layout reference. This project deliberately does **not** copy protected original photographs, logo artwork or full articles because permission to republish has not been established. It uses independent SVG visuals and original editorial overviews. Confirm brand rights before publishing under the SRK Metals name. Search indexing is disabled in this preview. Public company/contact details must be independently verified.


## Original SEO metadata preservation (2026-11-05)

- `lib/original-seo.json` contains scraped metadata from **101 unique supplied page captures**, indexed by original URL pathname.
- `audit/original-seo-inventory.csv` lists original titles, descriptions, canonical URLs and missing fields.
- Captured title tags are emitted using `title.absolute` to avoid adding an incorrect ` | SRK Metals` suffix.
- Captured description and canonical are applied as-is. **Seven blog articles did not have a meta-description** in the saved HTML, so the app does not fabricate one.
- OG tags / keywords are included where the captured source provided them.
- **Development safety:** robots remain `noindex, nofollow` until brand/domain authorization and deployment are confirmed. This intentionally differs from original robot settings.
- Route coverage: title/description matching is for exact supplied canonical paths; aliases and extra unprovided pages use fallback metadata.
- SEO matching does not imply permission to republish original site content or use its domain.

## New: Captured article text and original images integration

See [INTEGRATION-REPORT.md](./INTEGRATION-REPORT.md) for scope, detailed results, limits and QA instructions. The source body text and image references in `lib/captured-content.json` are loaded by `components/CapturedPage.jsx`. Original image assets are kept in `public/captured/assets/`. Exact original SEO mappings remain in `lib/original-seo.json`.

## Legacy `.php` URL compatibility (2026-11-05)

**Decision: preserve original public URLs**, not a migration to extensionless URLs.

- Every one of the 52 original `.php` URLs in `lib/original-seo.json` is resolved by `app/[[...slug]]/page.jsx` with the same browser pathname. This is Next.js rendering, **not PHP execution**; no PHP runtime is required.
- Existing source titles, descriptions and canonical URLs remain as captured. No `.php` to clean URL redirects have been added.
- `fasterners.php` (spelling as found in the captured Fasteners canonical URL) and `fasteners.php` both render the Fasteners category. Sitemap excludes `/fasteners.php` to avoid listing both spellings; captured canonical for `/fasterners.php` is preserved.
- Verify the deployed site returns **HTTP 200** for each original PHP pathname and does not redirect it. The route audit can be run via `node scripts/check-legacy-php.mjs`.
- Domain activation, indexing, external hosting routing and production build still require deployment tests. This compatibility does not assert that a Next.js server has already been deployed.

## Latest update — remaining About Us images

The two unavailable legacy image files `/images/about/15.webp` and `/images/about/16.webp` were **not** replaced with unrelated images. The current captured article/product content does not directly reference them. The three user-supplied product images remain included in `public/images/product/` under their original file names. See `audit/FINAL-ABOUT-IMAGE-DECISION.md` for the precise asset and route checks and production-build limitation.
