// The website's public address, used for SEO (canonical links, sitemap, share previews).
// Change it here (or set NEXT_PUBLIC_SITE_URL) if the domain changes, e.g. to a custom domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://baglamukhi-siddhi.vercel.app").replace(/\/$/, "");

/** Share-preview image. Spread into every page's openGraph so no page loses it
 *  (a page's own openGraph settings replace the main layout's completely). */
export const SHARE_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Maa Baglamukhi at Nalkheda Siddha Peeth",
};