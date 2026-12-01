// Phone helpers shared by the booking form (browser) and the booking API (server).

const DEVANAGARI_DIGITS = "०१२३४५६७८९";

/** Converts Hindi (Devanagari) digits typed on a Hindi keyboard into 0-9. */
function toAsciiDigits(input: string): string {
  return input.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));
}

/**
 * Normalises Indian and international phone numbers to E.164-style storage.
 *
 * Indian examples: 9876543210, 98765 43210, 098765-43210,
 * 919876543210, +91 98765 43210, (+91) 98765.43210.
 * International numbers must include + and their country calling code,
 * e.g. +1 202 555 0123 or +44 20 7946 0018.
 *
 * The international check validates the E.164 shape (9–15 digits after +),
 * not whether a number is assigned or currently reachable. The 9-digit
 * minimum keeps the stored value within the existing database phone check.
 */
export function normalizePhoneNumber(input: string): string | null {
  const compact = toAsciiDigits(input).replace(/[\s\-().]/g, "");

  // Preserve the existing Indian mobile validation and normalisation.
  const indianMatch = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(compact);
  if (indianMatch) return `+91${indianMatch[1]}`;

  // Do not let a malformed +91 Indian number fall through as a generic
  // international number.
  if (compact.startsWith("+91")) return null;

  // Other countries must provide an explicit +country-code prefix.
  const internationalMatch = /^\+([1-9]\d{8,14})$/.exec(compact);
  return internationalMatch ? `+${internationalMatch[1]}` : null;
}

/** Digits for WhatsApp links; E.164 numbers already contain the country code. */
export function phoneToWhatsAppDigits(phone: string): string {
  const digits = toAsciiDigits(phone).replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}
