"use client";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-6 text-center">{t.aboutTitle}</h1>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">{t.aboutHistoryTitle}</h2>
        <p className="text-sm leading-relaxed opacity-90">{t.aboutHistoryDesc}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">{t.aboutAcharyaTitle}</h2>
        <p className="text-sm leading-relaxed opacity-90">{t.aboutAcharyaDesc}</p>
      </div>

      <div className="bg-[var(--color-cream)] rounded-lg border border-[var(--color-gold)]/30 p-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-4">{t.timingsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-[var(--color-maroon)] mb-2">{t.winterTitle}</h3>
            <p>{t.morningAarti}</p>
            <p>{t.templeOpens}</p>
            <p>{t.eveningAartiWinter}</p>
            <p>{t.templeClosesWinter}</p>
          </div>
          <div>
            <h3 className="font-semibold text-[var(--color-maroon)] mb-2">{t.summerTitle}</h3>
            <p>{t.morningAarti}</p>
            <p>{t.templeOpens}</p>
            <p>{t.eveningAartiSummer}</p>
            <p>{t.templeClosesSummer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}