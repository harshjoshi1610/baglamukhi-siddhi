import { unstable_cache } from "next/cache";
import { Suspense } from "react";
import HeroShrineImage, { type Darshan } from "../components/HeroShrineImage";
import JsonLd from "../components/JsonLd";
import HomeContent from "../HomeContent";
import { HOME_FAQ } from "../data/faqs";
import type { Lang } from "../../lib/i18n";
import { PAGE_SEO } from "../../lib/seo-pages";
import { faqPage, graph, siteGraph, webPage } from "../../lib/structured-data";
import { createPublicContentClient } from "../../lib/supabase/public-content";

// The public homepage can reuse this read between visitors. Keep the cache
// tagged so the authenticated Pandit publishing action can expire it instantly.
const getCachedLatestDarshan = unstable_cache(
  async (): Promise<Darshan | null> => {
    const supabase = createPublicContentClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("daily_darshan")
      .select("image_url,title,caption,darshan_date")
      .order("darshan_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      // Do not cache transient database failures; the caller renders the
      // existing local fallback image for this request.
      throw new Error(`Unable to load latest darshan: ${error.message}`);
    }

    return data;
  },
  ["homepage-latest-darshan-v1"],
  { revalidate: 300, tags: ["daily-darshan"] },
);

async function DarshanPhoto() {
  const darshan = await getCachedLatestDarshan().catch(() => null);
  return <HeroShrineImage darshan={darshan} />;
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
        lang={lang}
        hero={(
          <Suspense fallback={<div className="mandir-arch aspect-[4/5]" aria-hidden="true" />}>
            <DarshanPhoto />
          </Suspense>
        )}
      />
    </>
  );
}
