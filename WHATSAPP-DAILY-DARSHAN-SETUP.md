# WhatsApp Daily Darshan Integration

This project includes a secured inbound WhatsApp Cloud API webhook at `/api/whatsapp/webhook`. When the allowlisted Pandit phone number sends an image to the connected WhatsApp Business number, the image is saved to Supabase Storage under `darshan/` and published in `daily_darshan`. The existing 24-hour visibility and cleanup job remains responsible for expiry. This does **not** read WhatsApp Status automatically: Pandit Ji must send/forward the same image to the dedicated WhatsApp Business number.

## Required setup before this feature can go live

1. Create/configure a Meta app with WhatsApp Business Cloud API and connect a business phone number.
2. In the Meta webhook settings, subscribe to the `messages` webhook field and set the callback URL to `https://YOUR_DEPLOYED_DOMAIN/api/whatsapp/webhook`.
3. Create a long random `WHATSAPP_VERIFY_TOKEN` and use the same value in the Meta webhook verification screen and the server environment.
4. Add the Meta App Secret, Cloud API access token, and Phone Number ID to server environment variables using the optional WhatsApp entries in `env.example`. Keep all of these private; never add them to `NEXT_PUBLIC_*` variables or commit them to Git.
5. Add `SUPABASE_SERVICE_ROLE_KEY` from Supabase Project Settings > API keys to the hosting provider's server environment. This key bypasses RLS and must remain server-side only.
6. Set `WHATSAPP_ALLOWED_SENDER` to Pandit Ji's WhatsApp number in international digits only (India example format: `91` followed by the 10-digit number). Messages from any other sender are ignored.
7. Deploy the website over HTTPS, configure the webhook, and send a test image from the allowlisted number. Confirm it appears on the homepage and that the existing cleanup schedule removes it after expiry.

## Important behavior

- Only JPG, PNG, and WebP images up to 5 MB are accepted.
- Only the configured Pandit sender can publish. Text messages and other media types are ignored.
- Meta webhook requests are validated using `X-Hub-Signature-256` and the Meta App Secret.
- A webhook endpoint cannot be tested end-to-end until Meta credentials, webhook subscription, public HTTPS deployment, and the sender allowlist are configured.
- Do not paste access tokens, App Secret, or Supabase service-role key into chat.
