"use client";
import { useLanguage } from "./context/LanguageContext";
import { translations } from "./data/translations";

export default function Home() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      <section className="bg-[var(--color-yellow-light)] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[var(--color-gold)] font-semibold mb-2 tracking-wide">{t.heroTag}</p>
          <h1 className="text-3xl md:text-5xl font-bold text-[var(--color-maroon)] mb-4">{t.heroTitle}</h1>
          <p className="text-lg text-[var(--color-text)] opacity-90 mb-8 max-w-2xl mx-auto">{t.heroDesc}</p>
          <a href="/contact" className="inline-block bg-[var(--color-maroon)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-maroon-dark)] transition">{t.heroCta}</a>
        </div>
      </section>

      <section className="bg-[var(--color-cream)] py-8 px-4 border-y border-[var(--color-gold)]/30">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 text-center text-sm font-medium text-[var(--color-maroon)]">
          <span>{t.badge1}</span>
          <span>{t.badge2}</span>
          <span>{t.badge3}</span>
          <span>{t.badge4}</span>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--color-maroon)] mb-10">{t.servicesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--color-gold)]/20">
              <h3 className="text-xl font-bold text-[var(--color-maroon)] mb-2">{t.service1Title}</h3>
              <p className="text-sm opacity-80">{t.service1Desc}</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--color-gold)]/20">
              <h3 className="text-xl font-bold text-[var(--color-maroon)] mb-2">{t.service2Title}</h3>
              <p className="text-sm opacity-80">{t.service2Desc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-maroon)] py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">{t.ctaTitle}</h2>
        <a href="/contact" className="inline-block bg-[var(--color-gold)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-gold-light)] transition">{t.bookNow}</a>
      </section>
    </div>
  );
}