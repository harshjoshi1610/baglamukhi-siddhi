import type { MetadataRoute } from "next";
import { HAWAN_PATH } from "../lib/site";
import { siteUrl } from "../lib/site-url";

const publicPaths = [
  "/",
  HAWAN_PATH,
  "/about",
  "/pujas",
  "/contact",
  "/gallery",
  "/reviews",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: siteUrl(path) }));
}
