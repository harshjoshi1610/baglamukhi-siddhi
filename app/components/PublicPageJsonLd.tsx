import JsonLd from "./JsonLd";
import { localePath, type Lang } from "../../lib/i18n";
import { PAGE_SEO } from "../../lib/seo-pages";
import { siteUrl } from "../../lib/site-url";
import { breadcrumb, graph, siteGraph, webPage } from "../../lib/structured-data";
import { translations } from "../data/translations";

type PublicPagePath =
  | "/contact"
  | "/gallery"
  | "/reviews"
  | "/privacy-policy"
  | "/terms-and-conditions";

type PageType = "ContactPage" | "CollectionPage" | "WebPage";

const DISPLAY_NAMES: Record<PublicPagePath, Record<Lang, string>> = {
  "/contact": {
    en: "Book your puja",
    hi: "अपनी पूजा बुक करें",
  },
  "/gallery": {
    en: "Temple gallery",
    hi: "मंदिर गैलरी",
  },
  "/reviews": {
    en: "Devotees’ experiences",
    hi: "भक्तों के अनुभव",
  },
  "/privacy-policy": {
    en: "Privacy Policy",
    hi: "गोपनीयता नीति",
  },
  "/terms-and-conditions": {
    en: "Terms & Conditions",
    hi: "नियम एवं शर्तें",
  },
};

export default function PublicPageJsonLd({
  path,
  lang,
  pageType = "WebPage",
}: {
  path: PublicPagePath;
  lang: Lang;
  pageType?: PageType;
}) {
  const seo = PAGE_SEO[path][lang];
  const language = lang === "hi" ? "hi-IN" : "en-IN";
  const pageUrl = siteUrl(localePath(path, lang));
  const page = webPage({
    path,
    lang,
    name: seo.title,
    description: seo.description,
  });

  const jsonLd = graph(
    ...siteGraph(lang),
    { ...page, "@type": pageType, inLanguage: language },
    breadcrumb(
      [
        { name: translations[lang].navHome, path: "/" },
        { name: DISPLAY_NAMES[path][lang], path },
      ],
      lang,
    ),
  );

  return <JsonLd data={jsonLd} />;
}
