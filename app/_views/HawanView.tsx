import JsonLd from "../components/JsonLd";
import HawanContent from "../baglamukhi-hawan/HawanContent";
import { HAWAN_PAGE } from "../data/hawan-page";
import type { Lang } from "../../lib/i18n";
import { HAWAN_PATH } from "../../lib/site";
import { PAGE_SEO } from "../../lib/seo-pages";
import { breadcrumb, faqPage, graph, service, siteGraph, webPage } from "../../lib/structured-data";
import { homeLabel } from "./shared";

export default function HawanView({ lang }: { lang: Lang }) {
  const seo = PAGE_SEO[HAWAN_PATH][lang];
  const copy = HAWAN_PAGE[lang];
  const jsonLd = graph(
    ...siteGraph(lang),
    webPage({ path: HAWAN_PATH, lang, name: seo.title, description: seo.description }),
    service({ path: HAWAN_PATH, lang, name: copy.title, description: seo.description, serviceType: lang === "hi" ? "बगलामुखी हवन" : "Baglamukhi Hawan" }),
    faqPage(copy.faqs, HAWAN_PATH, lang),
    breadcrumb([{ name: homeLabel(lang), path: "/" }, { name: copy.title, path: HAWAN_PATH }], lang),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <HawanContent lang={lang} />
    </>
  );
}
