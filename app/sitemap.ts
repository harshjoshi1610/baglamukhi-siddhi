import type { MetadataRoute } from "next";
import { POSTS } from "../lib/blog";
import { HAWAN_TYPES, hawanTypePath } from "../lib/hawan-types";
import { localePath } from "../lib/i18n";
import { BLOG_PATH, DARSHAN_PATH, HAWAN_PATH, MANDIR_PATH } from "../lib/site";
import { languageAlternates, siteUrl } from "../lib/site-url";

/**
 * Keep this date aligned with the actual date of the last substantive content
 * change. Do not use new Date() for pages that are merely rendered dynamically.
 */
// Confirmed with the business owner: substantive static-page content was updated on this date.
const CONTENT_UPDATED = "2026-11-30";

type Entry = {
  path: string;
  lastModified?: string | Date;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

/**
 * These paths have matching English and Hindi routes in app/ and app/hi/.
 * Keep this route inventory in sync when adding or removing localized pages.
 */
const entries: Entry[] = [
  { path: "/", lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 1 },
  { path: HAWAN_PATH, lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 0.95 },
  ...HAWAN_TYPES.map((type) => ({
    path: hawanTypePath(type.slug),
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  })),
  { path: MANDIR_PATH, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 },
  // Daily Darshan is database-driven. Omit lastModified until its actual
  // content update timestamp is sourced from the latest published row.
  { path: DARSHAN_PATH, changeFrequency: "daily", priority: 0.8 },
  { path: "/pujas", lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 0.8 },
  { path: "/about", lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  // Reviews and Gallery are database-driven; avoid reporting sitemap request
  // time as the content's last-modified time.
  { path: "/reviews", changeFrequency: "weekly", priority: 0.7 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.6 },
  { path: BLOG_PATH, lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 0.6 },
  ...POSTS.map((post) => ({
    path: `${BLOG_PATH}/${post.slug}`,
    lastModified: post.updated,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  })),
  { path: "/privacy-policy", lastModified: CONTENT_UPDATED, changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms-and-conditions", lastModified: CONTENT_UPDATED, changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.flatMap(({ path, ...rest }) => {
    const alternates = languageAlternates(path);

    return (["en", "hi"] as const).map((lang) => ({
      url: siteUrl(localePath(path, lang)),
      ...rest,
      priority: lang === "en" ? rest.priority : Math.round(rest.priority * 0.9 * 100) / 100,
      alternates: {
        languages: {
          "en-IN": alternates["en-IN"],
          "hi-IN": alternates["hi-IN"],
          "x-default": alternates["x-default"],
        },
      },
    }));
  });
}
