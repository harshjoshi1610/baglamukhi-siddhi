import JsonLd from "../components/JsonLd";
import { translations } from "../data/translations";
import PujasContent from "./PujasContent";
import { loadPujas } from "../../lib/pujas-server";
import { localePath, type Lang } from "../../lib/i18n";
import { siteUrl } from "../../lib/site-url";
import { breadcrumb, graph, siteGraph, webPage } from "../../lib/structured-data";

export default async function PujasPageView({ lang }: { lang: Lang }) {
  const pujas = await loadPujas();
  const t = translations[lang];
  const pagePath = "/pujas";
  const pageUrl = siteUrl(localePath(pagePath, lang));
  const language = lang === "hi" ? "hi-IN" : "en-IN";

  // Each listed puja is an item in the service list. Its URL points to the
  // matching card or list row on this page, so structured data and visible
  // content stay aligned even when the dashboard-managed pujas change.
  const serviceNodes = pujas
    .filter((puja) => puja.id !== "other" && puja[lang].name.trim() && puja[lang].desc.trim())
    .map((puja) => {
      const itemUrl = `${pageUrl}#puja-${puja.id}`;
      return {
        "@type": "Service",
        "@id": `${pageUrl}#puja-${puja.id}-service`,
        name: puja[lang].name,
        description: puja[lang].desc,
        serviceType: puja[lang].name,
        url: itemUrl,
        inLanguage: language,
        provider: { "@id": siteUrl("/#business") },
        areaServed: [
          { "@type": "City", name: "Nalkheda" },
          { "@type": "Country", name: "India" },
        ],
      };
    });

  const jsonLd = graph(
    ...siteGraph(lang),
    webPage({
      path: pagePath,
      lang,
      name: t.pujasTitle,
      description: t.pujasSubtitle,
    }),
    breadcrumb([
      { name: lang === "hi" ? "होम" : "Home", path: "/" },
      { name: t.pujasTitle, path: pagePath },
    ], lang),
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#service-list`,
      name: t.pujasTitle,
      inLanguage: language,
      numberOfItems: serviceNodes.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: serviceNodes.map((serviceNode, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": serviceNode["@id"] },
      })),
    },
    ...serviceNodes,
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PujasContent pujas={pujas} />
    </>
  );
}
