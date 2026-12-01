"use client";

import Link from "./components/LocaleLink";
import type { ReactNode } from "react";
import { Flame, Phone, Sparkles, Video, Package, Landmark } from "lucide-react";
import { useLanguage } from "./context/LanguageContext";
import { translations } from "./data/translations";
import FaqSection from "./components/FaqSection";
import WhatsAppIcon from "./components/WhatsAppIcon";
import { DARSHAN_PATH, HAWAN_BOOKING_PATH, HAWAN_PATH, MANDIR_PATH, PHONE_TEL } from "../lib/site";
import { HAWAN_TYPES, hawanTypePath } from "../lib/hawan-types";

export default function HomeContent({ hero }: { hero: ReactNode }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const badges = [
    { icon: Flame, text: t.badge1 },
    { icon: Landmark, text: t.badge2 },
    { icon: Video, text: t.badge3 },
    { icon: Package, text: t.badge4 },
  ];

  const steps = [
    { title: t.step1Title, desc: t.step1Desc },
    { title: t.step2Title, desc: t.step2Desc },
    { title: t.step3Title, desc: t.step3Desc },
  ];

  return (
    <div>
      {/* Hero: Pitambara yellow with Maa in a shrine-arch frame */}
      <section className="relative overflow-hidden bg-haldi-muted">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pb-20 md:pt-16">
          <div className="order-2 md:order-1">
            <p lang="hi" className="font-display text-2xl text-kumkum-deep">{t.heroInvocation}</p>
            <h1 className="mt-3 text-4xl leading-[1.15] text-kumkum-deep sm:text-5xl lg:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">{t.heroDesc}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={HAWAN_PATH}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-kumkum px-8 text-xl font-bold text-page shadow-[0_4px_0_var(--color-kumkum-deep)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
              >
                {t.hawanDetails}
              </Link>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-kumkum-deep bg-page/60 px-7 text-xl font-bold text-kumkum-deep transition-colors hover:bg-page"
              >
                <Phone size={22} aria-hidden="true" /> {t.heroCall}
              </a>
            </div>
          </div>

          <div className="order-1 mx-auto w-full max-w-[17rem] sm:max-w-xs md:order-2 md:max-w-sm">
            {hero}
          </div>
        </div>
      </section>

      {/* What devotees get */}
      <section className="border-b-2 border-haldi-deep/30 bg-haldi-soft">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-7 md:grid-cols-4">
          {badges.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-base font-semibold text-ink sm:text-lg">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-kumkum text-haldi">
                <Icon size={22} aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </section>

      {/* How booking works: a real sequence, so it is numbered */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl sm:text-4xl">{t.stepsTitle}</h2>
        <div className="toran mx-auto mt-4 w-40" aria-hidden="true" />
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border-2 border-haldi-deep/40 bg-white px-6 pb-6 pt-9">
              <span className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-kumkum font-display text-2xl text-haldi" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="text-2xl">{step.title}</h3>
              <p className="mt-2 text-lg text-ink-soft">{step.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link href="/contact" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-leaf px-8 text-xl font-bold text-page hover:bg-leaf-deep">
            <WhatsAppIcon size={24} /> {t.bookNow}
          </Link>
        </div>
      </section>

      {/* Main services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl sm:text-4xl">{t.servicesTitle}</h2>
        <div className="toran mx-auto mt-4 w-40" aria-hidden="true" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-2xl bg-kumkum p-7 text-page sm:p-9">
            <Flame size={36} className="text-haldi" aria-hidden="true" />
            <h3 className="mt-4 text-3xl text-haldi">{t.service1Title}</h3>
            <p className="mt-3 flex-1 text-lg text-page/90">{t.service1Desc}</p>
            <Link href={HAWAN_BOOKING_PATH} className="mt-6 inline-flex min-h-13 items-center justify-center self-start rounded-full bg-haldi px-7 text-lg font-bold text-ink hover:bg-page">
              {t.bookThisPuja}
            </Link>
          </article>
          <article className="flex flex-col rounded-2xl border-2 border-haldi-deep/50 bg-white p-7 sm:p-9">
            <Sparkles size={36} className="text-kumkum" aria-hidden="true" />
            <h3 className="mt-4 text-3xl">{t.service2Title}</h3>
            <p className="mt-3 flex-1 text-lg text-ink-soft">{t.service2Desc}</p>
            <Link href="/contact?puja=jyotish" className="mt-6 inline-flex min-h-13 items-center justify-center self-start rounded-full bg-kumkum px-7 text-lg font-bold text-page hover:bg-kumkum-deep">
              {t.bookAppointment}
            </Link>
          </article>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {HAWAN_TYPES.map((type) => (
            <li key={type.slug}>
              <Link href={hawanTypePath(type.slug)} className="inline-flex min-h-11 items-center rounded-full border-2 border-haldi-deep/50 bg-white px-5 font-semibold text-kumkum hover:border-kumkum">
                {type[lang].name}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 font-semibold text-kumkum">
          <li><Link href={MANDIR_PATH} className="underline">{t.footerMandir}</Link></li>
          <li><Link href={DARSHAN_PATH} className="underline">{t.darshanTitle}</Link></li>
          <li><Link href="/about#acharya" className="underline">{t.aboutAcharyaTitle}</Link></li>
          <li><Link href="/gallery" className="underline">{t.navGallery}</Link></li>
          <li><Link href="/reviews" className="underline">{t.navReviews}</Link></li>
        </ul>
        <p className="mt-8 text-center">
          <Link href="/pujas" className="text-xl font-bold text-kumkum underline decoration-haldi-deep decoration-2 hover:decoration-kumkum">
            {t.seeAllPujas}
          </Link>
        </p>
      </section>

      {/* Frequently asked questions (SEO) */}
      <FaqSection />

      {/* Talk to Pandit Ji */}
      <section className="bg-haldi-soft">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-14 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-3xl">{t.ctaTitle}</h2>
            <p className="mt-2 text-lg text-ink-soft">{t.ctaDesc}</p>
          </div>
          <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-14 shrink-0 items-center gap-2 rounded-full bg-kumkum px-8 text-xl font-bold text-page hover:bg-kumkum-deep">
            <Phone size={22} aria-hidden="true" /> {t.heroCall}
          </a>
        </div>
      </section>
    </div>
  );
}
