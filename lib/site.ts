// Public contact details used across the site. Change them here only.
export const WHATSAPP_NUMBER = "918109875171"; // country code + number, digits only
export const PHONE_TEL = "+918109875171";
export const PHONE_DISPLAY = "+91 81098 75171";

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
