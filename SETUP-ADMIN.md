# Admin + Supabase setup (complete once before live testing)

This is the only manual setup that cannot be completed inside a ZIP: it requires access to your own Supabase project and the admin email/password. Do not send credentials or API keys to anyone.

## A. Configure local environment

1. In this folder (same folder as `package.json`), copy `.env.example` to `.env.local`.
2. In Supabase Dashboard → Project Settings → API, copy the **Project URL** and **publishable key** (or legacy anon key) into the matching variables.
3. Set `PANDIT_ADMIN_EMAIL` and `NEXT_PUBLIC_PANDIT_ADMIN_EMAIL` to the exact email you will use for the one pandit account. Do not put a service-role/secret key in any `NEXT_PUBLIC_` variable.
4. Save `.env.local`, stop the dev server with Ctrl+C, and restart `npm run dev`.

Example names only; use your own values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
PANDIT_ADMIN_EMAIL=your-admin-email@example.com
NEXT_PUBLIC_PANDIT_ADMIN_EMAIL=your-admin-email@example.com
```

## B. Create the single admin

1. Supabase Dashboard → Authentication → Users → Add user.
2. Create the user with the exact admin email above and a strong unique password; verify/confirm it as required.
3. Do not create other users. Disable public sign-ups in Authentication settings after the admin account exists.
4. In Supabase Auth URL settings, add `http://localhost:3000` as a local URL. Add your production domain after deployment.

## C. Configure database and storage

1. Open `supabase/schema.sql` in VS Code.
2. Use Ctrl+H (Replace All) to replace every `pandit@example.com` with the exact admin email. Check that no `pandit@example.com` remains in the file.
3. Supabase Dashboard → SQL Editor → New query. Paste the entire edited SQL file and run it. Review for errors; do not continue if any policy/table/bucket command fails.
4. The script creates `gallery_posts`, `daily_darshan`, public read policies, admin-only write policies, and a public `gallery` Storage bucket. Only JPG/PNG/WebP up to 5 MB are accepted by the app and bucket configuration.

## D. Test end-to-end

1. From this project folder run `npm install`, then `npm run dev`.
2. Open `/pandit/login` and sign in using the account created in step B.
3. Publish a test gallery image with a title and caption; check `/gallery` in a separate logged-out/incognito window.
4. Publish a test Daily Darshan photo and caption; verify the homepage in a logged-out browser window.
5. Delete test items from the dashboard and confirm they disappear publicly.
6. Try `/pandit/dashboard` while logged out; it should redirect to login.

## Security notes

- The login URL is intentionally not linked in the public navigation. Hiding the link is not the security control: server checks and Supabase RLS are.
- RLS policies and Storage policies must succeed before testing uploads. Public visitors can read public photos, but only the exact configured admin email can write/delete.
- Never use or expose a Supabase `service_role`/secret key in browser code or a ZIP.
- `.env.local` is ignored by Git and should never be shared.

## E. WhatsApp booking

The Contact form prepares a WhatsApp message to the current configured temple number. A devotee must press Send in WhatsApp. This setup does not save bookings in Supabase or send automatic notifications.

## F. Hostinger deployment

1. Confirm the purchased Hostinger plan explicitly supports the Next.js/Node.js runtime and server routes used here; static-only hosting is not enough.
2. Configure the same four environment variables in the hosting control panel (never upload `.env.local` publicly).
3. Follow Hostinger's current Next.js deployment procedure, build and launch the app.
4. Set the production URL in Supabase Auth URL settings and test login, gallery upload/delete, daily darshan, WhatsApp booking, and logged-out access again.
