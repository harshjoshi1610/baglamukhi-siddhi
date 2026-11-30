# SEO update (30 Nov 2026)

## What changed
- **Hindi pages Google can index.** Hindi now lives at `/hi/...` (e.g. `/hi/baglamukhi-hawan`) and is rendered on the server with `<html lang="hi">`. The हिंदी button switches between the two URLs. Every page has canonical + hreflang (en-IN, hi-IN, x-default) tags.
- **New pages (English + Hindi):**
  - `/baglamukhi-hawan/mirchi-hawan`, `/shatru-nashak-hawan`, `/court-case-hawan`, `/vyapar-vriddhi-hawan`, `/anushthan`, `/online-hawan`
  - `/nalkheda-baglamukhi-mandir`: timings, history, festivals, how to reach, FAQ
  - `/aaj-ke-darshan`: latest daily darshan plus the last 12 days (from the existing daily_darshan table)
  - `/blog` with 3 articles: what is Baglamukhi Hawan, how to reach Nalkheda, Baglamukhi Jayanti 2027
- **Titles/H1s** now target "Baglamukhi Hawan Nalkheda" and related searches (`lib/seo-pages.ts`).
- **Structured data:** LocalBusiness, Person, WebSite, Service, FAQPage, BreadcrumbList, HinduTemple, BlogPosting (`lib/structured-data.ts`).
- **Sitemap:** every page in both languages, with lastmod and hreflang.
- **Links to other sites removed:** the temple-committee link and the AstroSage icon. Only your own Instagram, Facebook and WhatsApp remain.
- **Temple timings** are now static data on the site (`lib/temple.ts`) and shown on About and the mandir page.
- The footer has a "Hawan & Nalkheda" column, and the homepage links to every hawan page.
- The Acharya photo is now served as WebP. Unused starter SVGs and `maa-baglamukhi-bg.jfif` were deleted.

## Where to edit content
- Hawan pages: `lib/hawan-types.ts`
- Mandir timings and distances: `lib/temple.ts`
- Articles: `lib/blog.ts` (add an object to publish a new one; it is added to the sitemap automatically)
- Homepage FAQ: `app/data/faqs.ts`. Main hawan page text: `app/data/hawan-page.ts`

## After deploying
1. In Google Search Console, resubmit `https://www.baglamukhihawangurujii.com/sitemap.xml`.
2. Use URL Inspection → Request Indexing for `/`, `/hi`, `/baglamukhi-hawan`, `/nalkheda-baglamukhi-mandir` and the hawan pages.
3. When you post to the gallery, use descriptive titles such as "Baglamukhi Mirchi Hawan, Nalkheda – Navratri 2026", because the title becomes the image's alt text.
