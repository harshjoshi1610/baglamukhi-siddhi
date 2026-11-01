"use client";

import { useLanguage } from "./context/LanguageContext";
import { translations } from "./data/translations";
import DailyDarshan from "./components/DailyDarshan";
import FaqSection from "./components/FaqSection";

export default function Home() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden px-4 py-20">
        {/* Maroon background */}
        <div
          className="absolute inset-0 -z-20 bg-gradient-to-b from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[var(--color-maroon-dark)]"
          aria-hidden="true"
        />

        {/* Maa Baglamukhi background image */}
        <div
          className="absolute inset-0 -z-10 bg-center bg-no-repeat bg-contain opacity-20"
          style={{
  backgroundImage: "url('/maa-baglamukhi-bg.jfif')"
}}
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-2 font-semibold tracking-wide text-[var(--color-gold-light)]">
            {t.heroTag}
          </p>

          <h1 className="mb-4 text-3xl font-bold text-white drop-shadow-lg md:text-5xl">
            {t.heroTitle}
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
            {t.heroDesc}
          </p>

          <a
            href="/contact"
            className="inline-block rounded-full bg-[var(--color-gold)] px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-[var(--color-gold-light)]"
          >
            {t.heroCta}
          </a>
        </div>
      </section>

      {/* Daily Darshan */}
      <DailyDarshan />

      {/* Trust Badges */}
      <section className="border-y border-[var(--color-gold)]/30 bg-[var(--color-cream)] px-4 py-8">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-8 text-center text-sm font-medium text-[var(--color-maroon)]">
          <span>{t.badge1}</span>
          <span>{t.badge2}</span>
          <span>{t.badge3}</span>
          <span>{t.badge4}</span>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-[var(--color-maroon)] md:text-3xl">
            {t.servicesTitle}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-[var(--color-maroon)]">
                {t.service1Title}
              </h3>
              <p className="text-sm opacity-80">{t.service1Desc}</p>
            </div>

            <div className="rounded-lg border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-[var(--color-maroon)]">
                {t.service2Title}
              </h3>
              <p className="text-sm opacity-80">{t.service2Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* Booking Call to Action */}
      <section className="bg-[var(--color-maroon)] px-4 py-12 text-center">
        <h2 className="mb-4 text-2xl font-bold text-white">
          {t.ctaTitle}
        </h2>

        <a
          href="/contact"
          className="inline-block rounded-full bg-[var(--color-gold)] px-8 py-3 font-semibold text-white transition hover:bg-[var(--color-gold-light)]"
        >
          {t.bookNow}
        </a>
      </section>
    </div>
  );
}