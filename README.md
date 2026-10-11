# Maa Baglamukhi Siddhi Website

A responsive Next.js website for the temple with public Home/About/Pujas/Gallery/Contact pages, WhatsApp-based havan booking, one private pandit login, gallery publishing, and Daily Darshan updates.

## Quick start

1. Install Node.js LTS (includes npm).
2. Open a terminal in the folder containing `package.json`.
3. Run `npm install` then `npm run dev`.
4. Open `http://localhost:3000`.

The public pages render without Supabase configuration. Gallery/admin data features need the Supabase setup below.

## Required before publishing

Follow `SETUP-ADMIN.md` in order. You must configure a Supabase project, create exactly one admin account, set environment variables in `.env.local`, replace the SQL placeholder admin email, and run `supabase/schema.sql`. These steps require access to your own Supabase dashboard and cannot be safely preconfigured in a ZIP. Do not put a service-role key in this project.

## Routes

- `/` — public homepage and Daily Darshan
- `/about`, `/pujas`, `/gallery`, `/contact` — public pages
- `/pandit/login` — private-by-navigation admin login (not linked in public nav)
- `/pandit/dashboard` — protected admin dashboard

## Booking

The contact form prepares a WhatsApp message to the configured temple contact number. It does not store bookings in a database or send a message until the devotee confirms it in WhatsApp.

## Deployment

Use a Hostinger plan that explicitly supports the Next.js/Node.js runtime required by this app. Add environment variables through the hosting control panel, run the provider's documented build/deploy steps, and set Supabase Auth's production site URL. A static-only hosting plan is not sufficient for this server-rendered/auth-protected app.


## WhatsApp Daily Darshan
See `WHATSAPP-DAILY-DARSHAN-SETUP.md` for the Meta WhatsApp Cloud API webhook setup. The endpoint is included but requires your own Meta credentials and deployed HTTPS callback before it can receive real messages.
