import { Suspense } from "react";
import HeroShrineImage, { type Darshan } from "../components/HeroShrineImage";
import JsonLd from "../components/JsonLd";
import HomeContent from "../HomeContent";
import { HOME_FAQ } from "../data/faqs";
import type { Lang } from "../../lib/i18n";
import { PAGE_SEO } from "../../lib/seo-pages";
import { faqPage, graph, siteGraph, webPage } from "../../lib/structured-data";
import { createPublicContentClient } from "../../lib/supabase/public-content";

async function latestDarshan(): Promise<Darshan | null> {
  try {
    const supabase = createPublicContentClient();
    if (!supabase) return null;
    const { data, error } = await supabase
      .from("daily_darshan")
      .select("image_url,title,caption,darshan_date")
      .order("darshan_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    return error ? null : data;
  } catch {
    return null;
  }
}

async function DarshanPhoto() {
  return <HeroShrineImage darshan={await latestDarshan()} />;
}

export default function HomeView({ lang }: { lang: Lang }) {
  const seo = PAGE_SEO["/"][lang];
  const faqs = HOME_FAQ[lang].items.map(({ q, a }) => [q, a] as [string, string]);
  const jsonLd = graph(
    ...siteGraph(lang),
    webPage({ path: "/", lang, name: seo.title, description: seo.description }),
    faqPage(faqs, "/", lang),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeContent
        hero={(
          <Suspense fallback={<HeroShrineImage darshan={null} />}>
            <DarshanPhoto />
          </Suspense>
        )}
      />
    </>
  );
}
