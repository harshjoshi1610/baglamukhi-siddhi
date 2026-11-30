import type { Metadata } from "next";

export const SITE_URL = "https://www.baglamukhihawangurujii.com";
export const SITE_NAME = "Baglamukhi Hawan Guruji";

export function siteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

const shareImage = {
  url: siteUrl("/og-image.jpg"),
  width: 1200,
  height: 630,
  alt: "Maa Baglamukhi shrine",
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
