"use server";

import { updateTag } from "next/cache";
import { createClient } from "../../lib/supabase/server";

/**
 * Expire the public Daily Darshan cache after an authenticated Pandit update.
 * This is intentionally a Server Action: updateTag provides immediate
 * invalidation so the next homepage request reads the newly published row.
 */
export async function refreshDailyDarshanCache(): Promise<boolean> {
  try {
    const supabase = await createClient();
    const [{ data: { user } }] = await Promise.all([supabase.auth.getUser()]);
    const adminEmail = process.env.PANDIT_ADMIN_EMAIL?.toLowerCase();

    if (!adminEmail || user?.email?.toLowerCase() !== adminEmail) {
      return false;
    }

    updateTag("daily-darshan");
    return true;
  } catch {
    return false;
  }
}
