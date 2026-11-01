import { createClient } from "./server";

/** Returns the signed-in user only if it is the configured pandit admin. */
export async function getAdminUser() {
  const adminEmail = process.env.PANDIT_ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) return null;

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || user.email?.toLowerCase() !== adminEmail) return null;
  return user;
}

/** Server-only Supabase REST settings using the service role key. */
export function serviceRest() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return {
    url: `${url}/rest/v1`,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
  };
}
