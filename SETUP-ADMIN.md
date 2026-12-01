# Admin + Supabase setup

This setup needs access to your own Supabase project and hosting account. Never send credentials or API keys to anyone.

## A. Environment variables

Use the repository's single `env.example` file as the variable-name reference. For local development, copy it to `.env.local` and fill in the values you obtained from Supabase. In Vercel, add the required values under Project → Settings → Environment Variables. The WhatsApp Cloud API values are optional unless the inbound Daily Darshan webhook is being enabled.

Required for the main site, admin dashboard and booking enquiries:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
PANDIT_ADMIN_EMAIL=your-admin-email@example.com
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

- `PANDIT_ADMIN_EMAIL` and `SUPABASE_SERVICE_ROLE_KEY` are **server-only**. Never put them in a `NEXT_PUBLIC_` variable.
- `NEXT_PUBLIC_PANDIT_ADMIN_EMAIL` is **not used**. Do not add it to local or hosting settings.
- The optional WhatsApp webhook variables are listed in `env.example` and must remain server-side.
- After changing variables on Vercel, redeploy.

## B. Create the single admin

1. Supabase Dashboard → Authentication → Users → Add user, with the exact admin email and a strong unique password (12+ characters).
2. Authentication → Sign In / Providers: turn **off** "Allow new users to sign up".
3. Authentication → Policies / Password security: minimum length 12, enable **leaked password protection**.
4. Recommended: enable MFA (authenticator app) for the admin account.
5. Authentication → URL Configuration: add your production domain and `http://localhost:3000`.

## C. Database and storage (run `supabase/schema.sql`)

1. Open `supabase/schema.sql` and replace `pandit@example.com` (it appears **once**, inside `is_pandit_admin`) with the exact admin email.
2. Supabase Dashboard → SQL Editor → New query → paste the whole file → Run. It is safe to run again; existing data is kept.
3. The script creates or updates:
   - `gallery_posts`, `daily_darshan`, `client_reviews`: anyone can read, only the admin can write.
   - `havan_bookings` (devotees' names and phone numbers): **no public access at all**. Only the website server reads and writes it using the service role key. Adds a `status` column (new / contacted / booked / closed).
   - The `gallery` storage bucket: images open by public URL; only the admin can list, upload or delete.
4. Check: run the two `select` lines at the bottom of the file. All five application tables must show `relrowsecurity = true`; `havan_bookings` must have no policies.

## D. Test end-to-end

1. Logged out, open `/contact`, fill the form, press **Send on WhatsApp**: WhatsApp should open with the message ready.
2. Open `/pujas`, tap "Book This Puja" on any card: the form should open with that puja already selected.
3. Log in at `/pandit/login` → Inquiry Table: the test inquiry appears with Call / WhatsApp buttons and a status.
4. Publish and delete a test gallery photo and a Daily Darshan photo; check the public pages in a logged-out window.
5. Logged out, open `/pandit/dashboard`: it must redirect to the login page.

## Security notes

- Security comes from server checks and Supabase RLS, not from hiding the login link.
- The booking API rejects requests from other websites, oversized or malformed requests, and bot submissions (hidden honeypot field), limits each IP to 5 submissions per 10 minutes, and ignores repeat submissions of the same phone + puja within 30 minutes.
- Security headers (Content-Security-Policy, frame blocking, HSTS, etc.) are set in `next.config.ts`. If you add a new external script, image host or API, add it to the policy there.
- Keep dependencies updated: run `npm audit --omit=dev` before each release.

## E. How booking works

1. The devotee fills name, mobile number and puja, and presses **Send on WhatsApp**.
2. The inquiry is saved to `havan_bookings` (so Pandit Ji can call back even if the devotee never presses Send in WhatsApp).
3. WhatsApp opens with the message ready; the devotee presses Send.
4. If saving fails (slow network), the devotee is still taken to WhatsApp.

## F. Deployment

Vercel or any host that supports the Next.js Node.js runtime and server routes (static-only hosting is not enough). Configure the environment variables from `env.example`, deploy, then repeat section D on the live site.
