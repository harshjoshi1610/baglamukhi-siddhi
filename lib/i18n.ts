// Language routing. English pages live at their normal paths ("/about") and
// Hindi pages at the same path under "/hi" ("/hi/about"). Because each language
// has its own URL, Google can crawl, index and rank both versions.

export type Lang = "en" | "hi";
export const LANGS: Lang[] = ["en", "hi"];
export const HINDI_PREFIX = "/hi";

/** True for "/hi" and anything under "/hi/". */
export function isHindiPath(pathname: string): boolean {
  return pathname === HINDI_PREFIX || pathname.startsWith(`${HINDI_PREFIX}/`);
}

export function langFromPath(pathname: string): Lang {
  return isHindiPath(pathname) ? "hi" : "en";
}

/** "/hi/about" → "/about", "/hi" → "/". Other paths are returned unchanged. */
export function stripLocale(pathname: string): string {
  if (!isHindiPath(pathname)) return pathname;
  return pathname.slice(HINDI_PREFIX.length) || "/";
}

/**
 * The same page in the given language. Keeps any ?query or #hash.
 * localePath("/contact?puja=hawan", "hi") → "/hi/contact?puja=hawan"
 */
export function localePath(path: string, lang: Lang): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const match = path.match(/^([^?#]*)(.*)$/);
  const base = stripLocale(match?.[1] || "/");
  const rest = match?.[2] ?? "";
  if (lang === "en") return `${base}${rest}`;
  return `${base === "/" ? HINDI_PREFIX : `${HINDI_PREFIX}${base}`}${rest}`;
}

/** Paths that exist only in one form (admin, API) and must never get a /hi prefix. */
export function isUnlocalizedPath(path: string): boolean {
  return /^\/(pandit|auth|api)(\/|$)/.test(path) || /\.[a-z0-9]+$/i.test(path.split(/[?#]/)[0]);
}
