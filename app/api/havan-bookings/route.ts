import { NextRequest, NextResponse } from "next/server";
import { getAdminUser, serviceRest } from "../../../lib/supabase/admin";
import { normalizeIndianMobile } from "../../../lib/phone";
import { findMode, findPuja, OTHER_PUJA_ID } from "../../../lib/pujas";
import { isIsoDate, MAX_BOOKING_DAYS_AHEAD, todayInIndia } from "../../../lib/dates";
import { clientIp, rateLimit } from "../../../lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const STATUSES = ["new", "contacted", "booked", "closed"] as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NO_STORE = { "Cache-Control": "no-store" };

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

/** Removes invisible control characters; keeps line breaks when allowed. */
function clean(value: unknown, keepNewlines = false): string {
  if (typeof value !== "string") return "";
  const pattern = keepNewlines ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(pattern, " ").trim();
}

/** Blocks other websites from posting into this API from a visitor's browser. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; rate limit still applies
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

// GET: inquiries for the pandit admin only.
export async function GET() {
  try {
    if (!(await getAdminUser())) return json({ error: "Unauthorized" }, 401);

    const rest = serviceRest();
    if (!rest) return json({ error: "Server configuration incomplete" }, 500);

    const response = await fetch(
      `${rest.url}/havan_bookings?select=*&order=created_at.desc&limit=1000`,
      { headers: rest.headers, cache: "no-store" }
    );
    if (!response.ok) {
      console.error("Inquiry fetch failed:", response.status);
      return json({ error: "Could not load inquiries" }, 500);
    }
    return json({ inquiries: await response.json() });
  } catch (error) {
    console.error("Inquiry fetch error:", error instanceof Error ? error.message : "unknown");
    return json({ error: "Could not load inquiries" }, 500);
  }
}

// PATCH: update an inquiry's follow-up status (admin only).
export async function PATCH(request: NextRequest) {
  try {
    if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);
    if (!(await getAdminUser())) return json({ error: "Unauthorized" }, 401);

    const body = await request.json().catch(() => null);
    const id = typeof body?.id === "string" ? body.id : "";
    const status = typeof body?.status === "string" ? body.status : "";
    if (!UUID.test(id) || !(STATUSES as readonly string[]).includes(status)) {
      return json({ error: "Invalid request" }, 400);
    }

    const rest = serviceRest();
    if (!rest) return json({ error: "Server configuration incomplete" }, 500);

    const response = await fetch(`${rest.url}/havan_bookings?id=eq.${id}`, {
      method: "PATCH",
      headers: { ...rest.headers, Prefer: "return=minimal" },
      body: JSON.stringify({ status }),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error("Inquiry status update failed:", response.status);
      return json({ error: "Could not update status. Run the latest supabase/schema.sql to add the status column." }, 500);
    }
    return json({ success: true });
  } catch {
    return json({ error: "Could not update status" }, 500);
  }
}

// POST: save a new inquiry from the public booking form.
export async function POST(request: NextRequest) {
  try {
    if (!isSameOrigin(request)) return json({ error: "Forbidden" }, 403);

    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return json({ error: "Unsupported content type" }, 415);
    }

    const declaredLength = Number(request.headers.get("content-length") ?? 0);
    if (declaredLength > MAX_BODY_BYTES) return json({ error: "Request too large" }, 413);
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ error: "Request too large" }, 413);

    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
      body = parsed;
    } catch {
      return json({ error: "Invalid booking request." }, 400);
    }

    // Honeypot: only bots fill the hidden "website" field. Pretend success.
    if (clean(body.website)) return json({ success: true }, 201);

    if (!rateLimit(`booking:${clientIp(request.headers)}`, 5, 10 * 60 * 1000)) {
      return json({ error: "Too many requests. Please try again later." }, 429);
    }

    const name = clean(body.name);
    const phone = normalizeIndianMobile(clean(body.phone));
    const puja = findPuja(clean(body.pujaId));
    const otherPuja = clean(body.otherPuja);
    const description = clean(body.description, true);
    const preferredDate = clean(body.preferredDate);
    const modeId = clean(body.mode);
    const city = clean(body.city);

    if (!name || name.length > 100) return json({ error: "Please enter your name.", field: "name" }, 400);
    if (!phone) return json({ error: "Please enter a valid mobile number.", field: "phone" }, 400);
    if (!puja) return json({ error: "Please choose a puja.", field: "puja" }, 400);
    if (puja.id === OTHER_PUJA_ID && (!otherPuja || otherPuja.length > 150)) {
      return json({ error: "Please describe your requirement.", field: "other" }, 400);
    }
    if (description.length > 2000) return json({ error: "Details are too long." }, 400);
    if (preferredDate) {
      // One day of slack either side for phones whose clock is slightly off at midnight.
      const ok = isIsoDate(preferredDate)
        && preferredDate >= todayInIndia(-1)
        && preferredDate <= todayInIndia(MAX_BOOKING_DAYS_AHEAD + 1);
      if (!ok) return json({ error: "Please choose today or a future date.", field: "date" }, 400);
    }
    const mode = modeId ? findMode(modeId) : undefined;
    if (modeId && !mode) return json({ error: "Invalid option." }, 400);
    if (city.length > 100) return json({ error: "City name is too long." }, 400);

    // Stored in English so the dashboard is consistent whatever language was used.
    const pujaType = puja.id === OTHER_PUJA_ID ? `Other: ${otherPuja}` : puja.en.name;

    const rest = serviceRest();
    if (!rest) {
      console.error("Booking API configuration is incomplete.");
      return json({ error: "Booking service is not configured." }, 500);
    }

    // Same phone + same puja within 30 minutes (e.g. button pressed twice,
    // or the person came back from WhatsApp and pressed again): don't save twice.
    const since = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const duplicateCheck = await fetch(
      `${rest.url}/havan_bookings?select=id&phone=eq.${encodeURIComponent(phone)}&puja_type=eq.${encodeURIComponent(pujaType)}&created_at=gte.${encodeURIComponent(since)}&limit=1`,
      { headers: rest.headers, cache: "no-store" }
    );
    if (duplicateCheck.ok) {
      const existing = (await duplicateCheck.json()) as unknown[];
      if (existing.length > 0) return json({ success: true, duplicate: true }, 200);
    }

    const insert = (row: Record<string, unknown>) =>
      fetch(`${rest.url}/havan_bookings`, {
        method: "POST",
        headers: { ...rest.headers, Prefer: "return=minimal" },
        body: JSON.stringify(row),
        cache: "no-store",
      });

    const baseRow = { name, phone, puja_type: pujaType };
    let response = await insert({
      ...baseRow,
      description: description || null,
      preferred_date: preferredDate || null,
      puja_mode: mode?.id ?? null,
      city: city || null,
    });

    // If the database has not been updated with the new columns yet (old
    // schema.sql), save the extra details inside the description instead,
    // so no booking is lost.
    if (!response.ok && response.status === 400) {
      const extras = [
        preferredDate && `Preferred date: ${preferredDate}`,
        mode && `Mode: ${mode.en}`,
        city && `City: ${city}`,
        description,
      ].filter(Boolean).join("\n");
      console.warn("Booking insert with new columns failed; retrying without them. Run the latest supabase/schema.sql.");
      response = await insert({ ...baseRow, description: extras.slice(0, 2000) || null });
    }

    if (!response.ok) {
      console.error("Booking save failed:", response.status);
      return json({ error: "Could not save the inquiry." }, 500);
    }

    return json({ success: true }, 201);
  } catch (error) {
    console.error("Booking error:", error instanceof Error ? error.message : "unknown");
    return json({ error: "Could not save the inquiry." }, 500);
  }
}