// Date helpers that always use India time, so "today" is correct for devotees
// and Pandit Ji regardless of the server's or phone's time zone.

/** Today's date in India as YYYY-MM-DD. */
export function todayInIndia(offsetDays = 0): string {
  const date = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const p = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${p.year}-${p.month}-${p.day}`;
}

/** True if value is a real calendar date written as YYYY-MM-DD. */
export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

/** Furthest date that can be chosen for a booking (about 2 years ahead). */
export const MAX_BOOKING_DAYS_AHEAD = 730;

/** "15 Nov 2026" / "15 नव॰ 2026" style date for messages and tables. */
export function formatIndianDate(value: string, lang: "en" | "hi" = "en"): string {
  return new Date(`${value}T12:00:00Z`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}