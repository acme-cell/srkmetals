# Legacy URLs and image migration report

- Public `.php` URLs are preserved by the Next.js catch-all route; no redirect is needed for these paths.
- 52/52 captured `.php` routes pass the static route-map test.
- Page titles, descriptions and captured canonical values are retained in `lib/original-seo.json`.
- Original-style image paths were extracted from user-provided page captures and matched by filename **and identical file content** across archives. Ambiguous or missing items are not silently replaced.
- Paths scanned: 709; mapped: 663; missing: 28; ambiguous: 18.
- Example restored: `public/images/fasteners/nuts/metal-nuts.webp`, reachable as `/images/fasteners/nuts/metal-nuts.webp` when hosted.
- Complete mapping: `audit/original-image-paths.csv`.
- Original extracted content still may render certain images from `/captured/assets/...` URLs; aliases under `/images/...` are available separately to preserve legacy inbound asset requests.

## Limitations

- The archive alone does not verify every legacy image URL, live HTTP response, or mobile/desktop visual match.
- The 28 unresolved paths and 18 ambiguous paths require inspection and authorized original files before calling the migration complete.
- The full Next.js production build and a live deployment/SEO crawl were not run in this environment.
- Rankings cannot be guaranteed unchanged. Verify 200 responses, canonical tags, indexing, sitemap, structured data, internal links, redirects (only where needed), and Search Console after deployment.
- Do not publish third-party branded/copied content without appropriate authorization.

## Latest addition — 3 user supplied product images

The following three missing paths are now restored under `public/images/product/`:

- `/images/product/high-carbon-wire-screen-type-r.jpg`
- `/images/product/plain-weave-Screen-features.jpg`
- `/images/product/plain-weave-screen-applications.jpg`

The two previously highlighted About images (`/images/about/15.webp`, `/images/about/16.webp`) remain missing. Other unmatched or ambiguous assets may still exist; earlier scan totals describe the pre-update audit.
