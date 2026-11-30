import type { Metadata } from "next";
import { localePath, type Lang } from "./i18n";

export const SITE_URL = "https://www.baglamukhihawangurujii.com";
export const SITE_NAME = "Baglamukhi Hawan Guruji";

export function siteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

/** Absolute URLs of a page in both languages, for canonical and hreflang tags. */
export function languageAlternates(path: string) {
  const en = siteUrl(localePath(path, "en"));
  const hi = siteUrl(localePath(path, "hi"));
  return { "en-IN": en, "hi-IN": hi, "x-default": en };
}

const shareImage = {
  url: siteUrl("/og-image.jpg"),
  width: 1200,
  height: 630,
  alt: "Maa Baglamukhi Hawan in Nalkheda",
};

type PageMetaOptions = {
  /** English path of the page, e.g. "/about". The Hindi URL is derived from it. */
  path: string;
  lang?: Lang;
  title: string;
  description: string;
  keywords?: string[];
  /** "article" for blog posts. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function pageMetadata(
  pathOrOptions: string | PageMetaOptions,
  title?: string,
  description?: string,
): Metadata {
  const options: PageMetaOptions = typeof pathOrOptions === "string"
    ? { path: pathOrOptions, title: title ?? SITE_NAME, description: description ?? "" }
    : pathOrOptions;
  const lang = options.lang ?? "en";
  const url = siteUrl(localePath(options.path, lang));
  const isArticle = options.type === "article";

  return {
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: { canonical: url, languages: languageAlternates(options.path) },
    openGraph: {
      type: isArticle ? "article" : "website",
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: lang === "hi" ? ["en_IN"] : ["hi_IN"],
      siteName: SITE_NAME,
      url,
      title: options.title,
      description: options.description,
      images: [shareImage],
      ...(isArticle ? { publishedTime: options.publishedTime, modifiedTime: options.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: [shareImage],
    },
  };
}
