import Image from "next/image";
import JsonLd from "../components/JsonLd";
import { BookingPanel, Breadcrumbs, PageHeader, RelatedLinks, SectionTitle, homeLabel } from "./shared";
import { HAWAN_TYPES, hawanTypePath } from "../../lib/hawan-types";
import type { Lang } from "../../lib/i18n";
import { formatIndianDate } from "../../lib/dates";
import { isOptimizableGalleryImage } from "../../lib/public-images";
import { DARSHAN_PATH, HAWAN_PATH, MANDIR_PATH } from "../../lib/site";
import { pageMetadata } from "../../lib/site-url";
import { breadcrumb, graph, siteGraph, webPage } from "../../lib/structured-data";
import { createPublicContentClient } from "../../lib/supabase/public-content";

type DarshanRow = { image_url: string; title: string; caption: string | null; darshan_date: string };

const COPY = {
  en: {
    metaTitle: "Aaj Ke Darshan: Maa Baglamukhi Nalkheda Daily Darshan",
    metaDescription: "Today's darshan and shringar of Maa Baglamukhi, Nalkheda, shared daily by Acharya Aashutosh Joshi. See the latest darshan photos and recent days.",
    keywords: ["Baglamukhi aaj ke darshan", "Nalkheda Baglamukhi darshan today", "Maa Baglamukhi daily darshan", "Baglamukhi shringar darshan"],
    crumb: "Today's Darshan",
    h1: "Aaj Ke Darshan: Maa Baglamukhi, Nalkheda",
    intro: "The daily shringar darshan of Maa Baglamukhi from Nalkheda, shared by Acharya Aashutosh Joshi. Come back every day for the latest darshan.",
    latest: "Today's darshan",
    recent: "Darshan of recent days",
    empty: "Today's darshan will appear here as soon as Pandit Ji shares it.",
    fallbackAlt: "Maa Baglamukhi of Nalkheda adorned in yellow",
    book: "Book a hawan with Maa's blessings",
    related: "Also see",
  },
  hi: {
    metaTitle: "आज के दर्शन: माँ बगलामुखी नलखेड़ा दैनिक दर्शन",
    metaDescription: "नलखेड़ा से माँ बगलामुखी के आज के दर्शन और श्रृंगार, आचार्य आशुतोष जोशी द्वारा प्रतिदिन साझा। नवीनतम दर्शन और पिछले दिनों के दर्शन देखें।",
    keywords: ["बगलामुखी आज के दर्शन", "नलखेड़ा बगलामुखी दर्शन आज", "माँ बगलामुखी दैनिक दर्शन", "बगलामुखी श्रृंगार दर्शन"],
    crumb: "आज के दर्शन",
    h1: "आज के दर्शन: माँ बगलामुखी, नलखेड़ा",
    intro: "नलखेड़ा से माँ बगलामुखी के दैनिक श्रृंगार दर्शन, आचार्य आशुतोष जोशी द्वारा साझा। नवीनतम दर्शन के लिए प्रतिदिन आएं।",
    latest: "आज के दर्शन",
    recent: "पिछले दिनों के दर्शन",
    empty: "पंडित जी द्वारा साझा करते ही आज के दर्शन यहाँ दिखाई देंगे।",
    fallbackAlt: "पीले श्रृंगार में नलखेड़ा की माँ बगलामुखी",
    book: "माँ के आशीर्वाद से हवन बुक करें",
    related: "यह भी देखें",
  },
};

export function darshanMetadata(lang: Lang) {
  const copy = COPY[lang];
  return pageMetadata({ path: DARSHAN_PATH, lang, title: copy.metaTitle, description: copy.metaDescription, keywords: copy.keywords });
}

async function loadDarshans(): Promise<DarshanRow[]> {
  try {
    const supabase = createPublicContentClient();
    if (!supabase) return [];
    const { data, error } = await supabase
      .from("daily_darshan")
      .select("image_url,title,caption,darshan_date")
      .order("darshan_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(13);
    return error ? [] : data ?? [];
  } catch {
    return [];
  }
}

export default async function DarshanView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const [latest, ...recent] = await loadDarshans();
  const altFor = (row: DarshanRow) => `${row.title || copy.latest} – ${formatIndianDate(row.darshan_date, lang)}`;

  const jsonLd = graph(
    ...siteGraph(lang),
    webPage({ path: DARSHAN_PATH, lang, name: copy.metaTitle, description: copy.metaDescription }),
    ...(latest ? [{
      "@type": "ImageObject",
      contentUrl: latest.image_url,
      name: altFor(latest),
      caption: latest.caption || undefined,
      datePublished: latest.darshan_date,
    }] : []),
    breadcrumb([{ name: homeLabel(lang), path: "/" }, { name: copy.crumb, path: DARSHAN_PATH }], lang),
  );

  return (
    <div>
      <JsonLd data={jsonLd} />
      <PageHeader>
        <Breadcrumbs lang={lang} items={[{ name: homeLabel(lang), path: "/" }, { name: copy.crumb }]} />
        <h1 className="mt-6 text-3xl text-kumkum-deep sm:text-5xl">{copy.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink sm:text-xl">{copy.intro}</p>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <section className="grid items-start gap-10 md:grid-cols-[22rem_1fr]">
          <div className="mx-auto w-full max-w-[22rem]">
            <div className="mandir-arch relative aspect-[4/5]">
              <Image
                src={latest?.image_url || "/maa-baglamukhi.webp"}
                alt={latest ? altFor(latest) : copy.fallbackAlt}
                fill
                loading="eager"
                fetchPriority="high"
                quality={65}
                unoptimized={Boolean(latest?.image_url && !isOptimizableGalleryImage(latest.image_url))}
                sizes="22rem"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>
          <div>
            <SectionTitle>{copy.latest}</SectionTitle>
            {latest ? (
              <>
                <p className="mt-4 font-display text-2xl text-kumkum-deep">{latest.title} · {formatIndianDate(latest.darshan_date, lang)}</p>
                {latest.caption && <p className="mt-3 whitespace-pre-line text-lg leading-[1.8] text-ink-soft">{latest.caption}</p>}
              </>
            ) : (
              <p className="mt-4 text-lg text-ink-soft">{copy.empty}</p>
            )}
            <p className="mt-6 font-display text-2xl text-kumkum">॥ जय माँ बगलामुखी ॥</p>
          </div>
        </section>

        {recent.length > 0 && (
          <section className="mt-14">
            <SectionTitle>{copy.recent}</SectionTitle>
            <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {recent.map((row) => (
                <li key={`${row.darshan_date}-${row.image_url}`}>
                  <figure className="overflow-hidden rounded-2xl border-2 border-haldi-deep/40 bg-white">
                    <div className="relative aspect-[4/5] bg-haldi-soft">
                      <Image src={row.image_url} alt={altFor(row)} fill unoptimized={!isOptimizableGalleryImage(row.image_url)} sizes="(min-width: 1024px) 16rem, (min-width: 640px) 33vw, 50vw" className="object-cover object-[50%_30%]" />
                    </div>
                    <figcaption className="p-3 text-center text-base font-semibold text-kumkum-deep">{formatIndianDate(row.darshan_date, lang)}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        )}

        <BookingPanel lang={lang} title={copy.book} bookHref="/contact?puja=hawan" bookLabel={copy.book} />

        <RelatedLinks
          lang={lang}
          title={copy.related}
          links={[
            { href: MANDIR_PATH, label: lang === "hi" ? "नलखेड़ा मंदिर का दर्शन समय" : "Nalkheda mandir darshan timings" },
            { href: HAWAN_PATH, label: lang === "hi" ? "नलखेड़ा में बगलामुखी हवन" : "Baglamukhi Hawan in Nalkheda" },
            ...HAWAN_TYPES.slice(0, 2).map((type) => ({ href: hawanTypePath(type.slug), label: type[lang].name })),
            { href: "/gallery", label: lang === "hi" ? "गैलरी" : "Gallery" },
          ]}
        />
      </div>
    </div>
  );
}
