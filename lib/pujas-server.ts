import "server-only";
import { buildPujaList, PUJA_COLUMNS, type Puja, type PujaRow } from "./pujas";
import { createPublicContentClient } from "./supabase/public-content";

/**
 * Reads the current pujas from the database for the Pujas page, booking form
 * and booking API. Falls back to the built-in list if the database is not set
 * up yet or cannot be reached, so the site always has pujas to show.
 */
export async function loadPujas(): Promise<Puja[]> {
  try {
    const supabase = createPublicContentClient();
    if (!supabase) return buildPujaList(null);
    const { data, error } = await supabase.from("pujas").select(PUJA_COLUMNS);
    if (error || !data) return buildPujaList(null);
    return buildPujaList(data as PujaRow[]);
  } catch {
    return buildPujaList(null);
  }
}