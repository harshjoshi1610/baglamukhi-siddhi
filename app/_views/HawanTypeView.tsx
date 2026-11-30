import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "../components/JsonLd";
import { BookingPanel, Breadcrumbs, FaqList, PageHeader, RelatedLinks, SectionTitle, homeLabel } from "./shared";
import { HAWAN_TYPES, HAWAN_TYPE_LABELS, getHawanType, hawanTypePath } from "../../lib/hawan-types";
import { localePath, type Lang } from "../../lib/i18n";
import { HAWAN_PATH, MANDIR_PATH } from "../../lib/site";
import { pageMetadata } from "../../lib/site-url";
import { breadcrumb, faqPage, graph, service, siteGraph, webPage } from "../../lib/structured-data";

export function hawanTypeMetadata(slug: string, lang: Lang): Metadata {
  const type = getHawanType(slug);
  if (!type) return {};
  const text = type[lang];
  return pageMetadata({ path: hawanTypePath(slug), lang, title: text.metaTitle, description: text.metaDescription, keywords: text.keywords });
}

export const hawanTypeParams = () => HAWAN_TYPES.map((type) => ({ slug: type.slug }));

export default function HawanTypeView({ slug, lang }: { slug: string; lang: Lang }) {
  const type = getHawanType(slug);
  if (!type) notFound();

  const text = type[lang];
  const labels = HAWAN_TYPE_LABELS[lang];
  const path = hawanTypePath(slug);
  const hawanLabel = lang === "hi" ? "बगलामुखी हवन" : "Baglamukhi Hawan";
  const faqs: [string, string][] = [...text.faqs, [labels.dakshinaQ, labels.dakshinaA]];
  const bookHref = `/contact?puja=${type.bookingId}`;
  const others = HAWAN_TYPES.filter((other) => other.slug !== slug);
  const whatsappMessage = lang === "hi"
    ? `नमस्ते पंडित जी 🙏\nमुझे ${text.name} के बारे में जानकारी चाहिए।`
    : `Namaste Pandit Ji 🙏\nI would like to know about ${text.name}.`;

  const jsonLd = graph(
    ...siteGraph(lang),
    webPage({ path, lang, name: text.metaTitle, description: text.metaDescription }),
    service({ path, lang, name: text.h1, description: text.metaDescription, serviceType: text.name }),
    faqPage(faqs, path, lang),
    breadcrumb([
      { name: homeLabel(lang), path: "/" },
      { name: hawanLabel, path: HAWAN_PATH },
      { name: text.name, path },
    ], lang),
  );

  return (
    <div>
      <JsonLd data={jsonLd} />
      <PageHeader>
        <Breadcrumbs lang={lang} items={[{ name: homeLabel(lang), path: "/" }, { name: hawanLabel, path: HAWAN_PATH }, { name: text.name }]} />
        <div className="mt-4 grid items-center gap-10 sm:mt-8 md:grid-cols-[1fr_16rem] lg:grid-cols-[1fr_20rem]">
          <div>
            <h1 className="text-3xl text-kumkum-deep sm:text-5xl">{text.h1}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink sm:text-xl">{text.intro}</p>
            <Link href={localePath(bookHref, lang)} className="mt-6 inline-flex min-h-14 items-center rounded-full bg-kumkum px-7 font-bold text-page hover:bg-kumkum-deep">
              {labels.book}
            </Link>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-56 overflow-hidden rounded-lg shadow-[0_10px_30px_-12px_rgba(90,20,20,0.45)] md:max-w-none">
            <Image src="/baglamukhi-hawan-ritual.webp" alt={`${text.h1}: ${lang === "hi" ? "पवित्र अग्नि में आहुति" : "ahuti into the sacred fire"}`} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 20rem, (min-width: 768px) 16rem, 14rem" className="object-cover" />
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <section>
            <SectionTitle>{labels.whatIs}</SectionTitle>
            {text.about.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-[68ch] text-lg leading-[1.8]">{paragraph}</p>
            ))}
          </section>
          <section className="rounded-2xl border-2 border-haldi-deep/35 bg-white p-6">
            <h2 className="text-2xl">{labels.purposes}</h2>
            <ul className="mt-4 list-disc space-y-2 ps-6 text-lg text-ink-soft">
              {text.purposes.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-4 text-base text-ink-soft">{labels.faithNote}</p>
          </section>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl bg-haldi-soft p-6 sm:p-9">
            <h2 className="text-3xl">{labels.process}</h2>
            <ol className="mt-4 list-decimal space-y-3 ps-6 text-lg text-ink-soft">
              {text.process.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>
          <section className="rounded-3xl bg-haldi-soft p-6 sm:p-9">
            <h2 className="text-3xl">{labels.samagri}</h2>
            <ul className="mt-4 list-disc space-y-2 ps-6 text-lg text-ink-soft">
              {text.samagri.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-4 text-base text-ink-soft">{labels.samagriNote}</p>
          </section>
        </div>

        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-3xl">{labels.participation}</h2>
          {text.participation.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-lg leading-[1.8] text-ink-soft">{paragraph}</p>
          ))}
        </section>

        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-3xl">{labels.faqs}</h2>
          <FaqList faqs={faqs} />
        </section>

        <BookingPanel lang={lang} title={labels.book} bookHref={bookHref} bookLabel={labels.book} whatsappMessage={whatsappMessage} />

        <RelatedLinks
          lang={lang}
          title={labels.otherTypes}
          links={[
            ...others.map((other) => ({ href: hawanTypePath(other.slug), label: other[lang].name })),
            { href: HAWAN_PATH, label: labels.allHawan },
            { href: MANDIR_PATH, label: labels.mandirGuide },
          ]}
        />
      </div>
    </div>
  );
}
