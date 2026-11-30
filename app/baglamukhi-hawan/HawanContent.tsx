"use client";

import Image from "next/image";
import Link from "../components/LocaleLink";
import { HAWAN_BOOKING_PATH, MANDIR_PATH, PHONE_DISPLAY, PHONE_TEL } from "../../lib/site";
import { HAWAN_TYPES, hawanTypePath } from "../../lib/hawan-types";
import { HAWAN_PAGE } from "../data/hawan-page";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import FaqChevron from "../components/FaqChevron";


export default function HawanContent() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const copy = HAWAN_PAGE[lang];

  return (
    <div>
      <header className="bg-haldi-muted">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-4 sm:px-8 sm:pt-6">
          <nav aria-label={lang === "hi" ? "पृष्ठ क्रम" : "Breadcrumb"} className="text-base text-ink-soft">
            <Link href="/" className="underline">{t.navHome}</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page">{t.navHawan}</span>
          </nav>
          <div className="mt-4 grid items-center gap-10 sm:mt-8 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_22rem]">
            <div>
              <h1 className="text-3xl text-kumkum-deep sm:text-5xl lg:text-6xl">{copy.title}</h1>
              <p className="mt-3 max-w-2xl text-lg text-ink sm:mt-5 sm:text-xl">{copy.intro}</p>
              <Link href={HAWAN_BOOKING_PATH} className="mt-4 inline-flex min-h-14 items-center rounded-full bg-kumkum px-7 font-bold text-page hover:bg-kumkum-deep sm:mt-7">
                {copy.book}
              </Link>
            </div>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-56 overflow-hidden rounded-lg shadow-[0_10px_30px_-12px_rgba(90,20,20,0.45)] md:max-w-none">
              <Image src="/baglamukhi-hawan-ritual.webp" alt={copy.heroAlt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 22rem, (min-width: 768px) 18rem, 14rem" className="object-cover" />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {copy.ritual.map(([title, body]) => (
            <section key={title} className="rounded-2xl border-2 border-haldi-deep/35 bg-white p-6">
              <h2 className="text-2xl">{title}</h2>
              <p className="mt-3 text-ink-soft">{body}</p>
            </section>
          ))}
        </div>
        <section className="mt-12">
          <h2 className="text-3xl sm:text-4xl">{copy.typesTitle}</h2>
          <div className="toran mt-3 w-40" aria-hidden="true" />
          <p className="mt-4 max-w-3xl text-lg text-ink-soft">{copy.typesIntro}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HAWAN_TYPES.map((type) => (
              <li key={type.slug}>
                <Link href={hawanTypePath(type.slug)} className="flex h-full flex-col rounded-2xl border-2 border-haldi-deep/35 bg-white p-6 transition-colors hover:border-kumkum/50">
                  <h3 className="text-2xl text-kumkum">{type[lang].name}</h3>
                  <p className="mt-2 line-clamp-3 text-ink-soft">{type[lang].intro}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12 rounded-3xl bg-haldi-soft p-6 sm:p-9">
          <h2 className="text-3xl sm:text-4xl">{copy.practicalTitle}</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-3">
            {copy.practical.map(([title, body]) => (
              <div key={title}>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-2 text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-3xl">{copy.howTitle}</h2>
          <ol className="mt-4 list-decimal space-y-3 ps-6 text-ink-soft">
            {copy.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>
        <section className="mx-auto mt-12 flex max-w-3xl flex-col gap-2 rounded-2xl bg-haldi-soft p-6">
          <h2 className="text-2xl">{copy.templeTitle}</h2>
          <p className="text-ink-soft">{copy.templeDesc}</p>
          <Link href={MANDIR_PATH} className="font-semibold text-kumkum underline">{copy.templeLink}</Link>
        </section>
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-3xl">{lang === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently asked questions"}</h2>
          <div className="mt-5 space-y-3">
            {copy.faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-xl border-2 border-haldi-deep/35 bg-white open:border-kumkum/40">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold text-kumkum [&::-webkit-details-marker]:hidden">
                  <span>{question}</span>
                  <FaqChevron />
                </summary>
                <p className="px-4 pb-4 text-ink-soft">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="mt-12 rounded-3xl bg-kumkum-deep p-6 text-center sm:p-9">
          <h2 className="text-3xl text-haldi">{copy.book}</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href={HAWAN_BOOKING_PATH} className="inline-flex min-h-12 items-center rounded-full bg-haldi px-6 font-bold text-ink hover:bg-page">{copy.book}</Link>
            <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-12 items-center rounded-full border-2 border-page px-6 font-bold text-page hover:bg-page hover:text-kumkum-deep">{PHONE_DISPLAY}</a>
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-page">
            <li><Link href="/about#acharya" className="underline">{t.aboutAcharyaTitle}</Link></li>
            <li><Link href="/reviews" className="underline">{t.navReviews}</Link></li>
            <li><Link href="/gallery" className="underline">{t.navGallery}</Link></li>
            <li><Link href="/contact" className="underline">{t.navContact}</Link></li>
          </ul>
        </section>
      </div>
    </div>
  );
}