// Public contact details used across the site. Change them here only.
export const WHATSAPP_NUMBER = "918109875171"; // country code + number, digits only
export const PHONE_TEL = "+918109875171";
export const PHONE_DISPLAY = "+91 81098 75171";
export const PRACTITIONER_NAME = "Acharya Aashutosh Joshi";
export const HAWAN_PATH = "/baglamukhi-hawan";
export const HAWAN_BOOKING_PATH = "/contact?puja=hawan";
export const MANDIR_PATH = "/nalkheda-baglamukhi-mandir";
export const DARSHAN_PATH = "/aaj-ke-darshan";
export const BLOG_PATH = "/blog";

/** The practice's own social profiles (shown in the footer and in structured data). */
export const INSTAGRAM_URL = "https://www.instagram.com/baglarchn";
export const FACEBOOK_URL = "https://www.facebook.com/share/19Gvq3CiVv/?mibextid=wwXIfr";
export const GOOGLE_BUSINESS_PROFILE_URL = "https://www.google.com/maps?cid=10472423648562541700";
export const SOCIAL_LINKS = [INSTAGRAM_URL, FACEBOOK_URL];

/**
 * WhatsApp chat link with an optional ready-typed message.
 * Uses api.whatsapp.com/send rather than wa.me: the wa.me short link
 * re-encodes the text when it redirects and breaks emoji such as 🙏 into "�".
 */
export function whatsappLink(message?: string, number: string = WHATSAPP_NUMBER): string {
  const params = new URLSearchParams({ phone: number });
  let url = `https://api.whatsapp.com/send?${params.toString()}`;
  // encodeURIComponent encodes spaces as %20 (URLSearchParams would use "+",
  // which some WhatsApp versions show literally).
  if (message) url += `&text=${encodeURIComponent(message)}`;
  return url;
}
