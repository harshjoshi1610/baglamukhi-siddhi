// Phone helpers shared by the booking form (browser) and the booking API (server).

const DEVANAGARI_DIGITS = "०१२३४५६७८९";

/** Converts Hindi (Devanagari) digits typed on a Hindi keyboard into 0-9. */
function toAsciiDigits(input: string): string {
  return input.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));
}

/**
 * Accepts the ways people actually type an Indian mobile number:
 * 9876543210, 98765 43210, 098765-43210, 919876543210, +91 98765 43210, (+91) 98765.43210
 * Returns it in one standard format (+919876543210), or null if it is not valid.
 */
export function normalizeIndianMobile(input: string): string | null {
  const compact = toAsciiDigits(input).replace(/[\s\-().]/g, "");
  const match = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(compact);
  return match ? `+91${match[1]}` : null;
}

/** Digits for wa.me / tel: links, for numbers saved before normalisation too. */
export function phoneToWhatsAppDigits(phone: string): string {
  const digits = toAsciiDigits(phone).replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}
