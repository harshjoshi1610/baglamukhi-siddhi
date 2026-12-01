# Maa Baglamukhi Siddhi Website

A responsive Next.js website for Acharya Aashutosh Joshi's Baglamukhi Hawan and puja enquiry practice in Nalkheda. It includes English and Hindi public pages, WhatsApp-based enquiries, a private Pandit Ji dashboard, gallery publishing, and Daily Darshan updates.

## Quick start

1. Install the Node.js version supported by the current Vercel project settings.
2. Open a terminal in the folder containing `package.json`.
3. Install dependencies with `npm ci` (or `npm install` if no lockfile is present).
4. Copy `env.example` to `.env.local` and add the required local environment values.
5. Run `npm run dev` and open `http://localhost:3000`.

The public pages can render without Supabase configuration. Gallery, reviews, bookings, and admin data features require the relevant Supabase configuration.

## Required environment configuration

Use the names and descriptions in `env.example` as the source of truth. Add local values to `.env.local` and production values through the Vercel project dashboard.

- Never commit `.env.local`, Supabase service-role keys, passwords, or other secrets.
- Keep public Supabase values limited to the variables explicitly prefixed with `NEXT_PUBLIC_`.
- Follow `SETUP-ADMIN.md` and the SQL schema instructions before enabling admin workflows.
- Configure Supabase Auth's production site URL and allowed redirect URLs for the live domain.

## Main public routes

- `/` and `/hi` — English and Hindi homepages
- `/baglamukhi-hawan` and `/hi/baglamukhi-hawan` — Hawan overview
- `/baglamukhi-hawan/[slug]` and `/hi/baglamukhi-hawan/[slug]` — Individual Hawan information
- `/nalkheda-baglamukhi-mandir` and its Hindi route — Mandir information and travel guide
- `/aaj-ke-darshan` and `/hi/aaj-ke-darshan` — Daily Darshan
- `/blog` and `/hi/blog` — Articles
- `/about`, `/pujas`, `/gallery`, `/reviews`, `/contact` — Public information and enquiry pages, with Hindi counterparts under `/hi`
- `/pandit/login` — Admin login (not linked in the public navigation)
- `/pandit/dashboard` — Protected admin dashboard

## Booking and enquiries

The booking form saves an enquiry for Pandit Ji's dashboard and opens WhatsApp with a prepared message. The devotee reviews and sends the message in WhatsApp. This is a WhatsApp chat link, not an automated WhatsApp Business API message. Indian mobile numbers can be entered in the existing 10-digit format (with optional +91/91/leading 0); international numbers must include `+` and their country calling code, with any domestic trunk prefix (such as a leading `0`) omitted after the country code. For example, enter `+61 412 345 678`, not `+61 (0) 412 345 678`. The form and server normalise accepted numbers to an E.164-style value before saving. Format validation does not confirm that a number is assigned or reachable.

## Vercel deployment

This project is hosted on Vercel and uses Next.js server features, so deploy it as a Next.js project rather than as a static export.

1. Open the project in the Vercel dashboard and confirm that the connected Git repository is `harshjoshi1610/baglamukhi-siddhi`.
2. In **Settings → Environments → Production → Branch Tracking**, confirm the configured Production Branch. The repository currently has `main` as its default branch and also contains `deploy-main`; do not assume which one Vercel uses until this setting is checked.
3. Add the production environment variables from `env.example` in **Settings → Environment Variables**. Keep Preview and Development values separate where appropriate.
4. Confirm the Framework Preset is Next.js, the Root Directory points to the folder containing `package.json`, and the build command is `npm run build`.
5. Push feature work to a non-production branch and verify the Vercel Preview Deployment before opening a pull request.
6. Merge to the configured Production Branch only after checking the preview, then verify the production deployment and custom domain.

For the Vercel Git workflow, see https://vercel.com/docs/git.

## SEO checks after deployment

Verify these public endpoints and pages on the production domain:

- `/robots.txt`
- `/sitemap.xml`
- English and Hindi canonical URLs and reciprocal `hreflang` links
- Main pages, all published Hawan detail pages, and all published blog posts
- JSON-LD output on pages that use structured data

Submit the sitemap in Google Search Console after confirming it loads successfully. Use URL Inspection for important URLs when necessary; sitemap submission does not guarantee indexing or rankings.

## Gallery bilingual captions

Gallery photos store separate English and Hindi titles and descriptions in `gallery_posts`. Existing `title` and `description` columns are retained as legacy fields; the first migration backfills their current values into the Hindi columns without changing image URLs or storage paths.

For an existing Supabase project, run these SQL files in the Supabase SQL Editor, in this order:

1. `supabase/migrations/20261201_add_bilingual_gallery_captions.sql` — adds the four bilingual columns, preserves the existing Hindi captions, and fills English captions only for the three existing posts whose exact Hindi titles are in the migration.
2. `supabase/migrations/20261201_add_gallery_caption_length_constraints.sql` — applies and validates the same title (120-character) and description (2,000-character) limits used by the fresh-project schema. It does not rewrite caption content.

Both migrations are additive and safe to rerun. Other existing posts can be translated from **Pandit Dashboard → Publish a gallery photo → Published posts → Edit English / Hindi captions**.

For a fresh Supabase project, the bilingual columns and matching length constraints are already included in `supabase/schema.sql`.

New Gallery uploads require both English and Hindi titles. Descriptions can be entered in both languages. Existing images and captions are never replaced by these migrations.

## Daily Darshan

Daily Darshan photos are published by Pandit Ji from the dashboard. The public page reads the latest available published records from Supabase. Bookings open WhatsApp with a ready message; no WhatsApp API or Meta account is needed.

## External-link policy

The public website should link only to its own pages and explicitly reviewed service destinations. Do not add links or redirects to other temples' websites. The build runs `npm run check:external-links`, which scans application and library source for literal external URL hosts and rejects hosts that are not on the reviewed allowlist in `scripts/check-external-links.mjs`. The allowlist currently covers this site's own domain, its official social profiles, WhatsApp, Google Analytics/its help reference, Schema.org, Supabase, and Meta endpoints used by the WhatsApp integration.

This source check does not crawl third-party pages or inspect arbitrary content stored outside the repository. Any future feature that renders clickable URLs from Supabase or user input must validate destinations against the same policy before rendering them.
