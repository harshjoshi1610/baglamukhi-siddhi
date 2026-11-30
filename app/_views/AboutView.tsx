import JsonLd from "../components/JsonLd";
import AboutContent from "../about/AboutContent";
import type { Lang } from "../../lib/i18n";
import { PAGE_SEO } from "../../lib/seo-pages";
import { breadcrumb, graph, siteGraph, webPage } from "../../lib/structured-data";
import { homeLabel } from "./shared";

export default function AboutView({ lang }: { lang: Lang }) {
  const seo = PAGE_SEO["/about"][lang];
  const jsonLd = graph(
    ...siteGraph(lang),
    { ...webPage({ path: "/about", lang, name: seo.title, description: seo.description }), "@type": "ProfilePage", mainEntity: { "@id": "https://www.baglamukhihawangurujii.com/about#acharya" } },
    breadcrumb([{ name: homeLabel(lang), path: "/" }, { name: lang === "hi" ? "आचार्य आशुतोष जोशी" : "Acharya Aashutosh Joshi", path: "/about" }], lang),
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutContent />
    </>
  );
}
