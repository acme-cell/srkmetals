# SRK Metals — Original source integration report

This revision was built from the SaveWeb2Zip HTML/media archives supplied in the conversation, merged into the prior Next.js 15 project.

## Implemented

- **37 captured full blog article bodies** extracted from the original HTML `<article>` sections. Headings, paragraphs, lists, tables, inline linked images and internal article links are preserved where available.
- **51 captured product detail content sections** extracted from the original pages with their locally resolved images, headings, explanations and specification tables.
- **Original local imagery**: 103 unique usable local media files are included under `public/captured/assets`; 96 of 97 content records have a mapped featured image. Homepage logo and `home-1.webp` banner are included. Duplicate source images are stored once using content-based filenames.
- **Pages covered**: 97 content records (37 articles + 51 product details + 9 other captures), plus four blog listing page routes. Existing original title/description/canonical metadata from prior SEO project is retained.
- Local image references inside extracted article and product HTML were checked. **0 missing referenced local image files** after excluding source HTML comments.
- Previously implemented Next.js search, navigation, calculator, enquiry API and SEO modules remain present.

## Exceptions / remaining verification

- Main category, About and Contact pages continue to use the previously built Next.js layouts. Their captured image assets can be used for cards; full page pixel-by-pixel design is **not** validated.
- The image list includes a homepage banner and product/article images but does not claim to reproduce *every* original media asset or background image in all captures.
- Form delivery requires the email service's domain and environment configuration in `.env`.
- Production `npm run build` was **not verified** because this environment cannot install dependencies from npm registry. Run commands in README on a network-connected machine and address any build errors before publishing.
- Publication of branded text and media should be reviewed by the site's rights holder.

## QA commands

```bash
npm install
npm run build
npm run dev
```

Check `audit/integration-inventory.csv` and `audit/integration-summary.json` for route-by-route coverage. `audit/original-seo-inventory.csv` documents metadata.
