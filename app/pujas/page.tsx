"use client";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function Pujas() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const pujas = [
    { name: t.puja1Name, desc: t.puja1Desc },
    { name: t.puja2Name, desc: t.puja2Desc },
    { name: t.puja3Name, desc: t.puja3Desc },
    { name: t.puja4Name, desc: t.puja4Desc },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-4 text-center">{t.pujasTitle}</h1>
      <p className="text-center text-sm opacity-80 mb-12 max-w-xl mx-auto">{t.pujasSubtitle}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pujas.map((puja) => (
          <div key={puja.name} className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-6">
            <h3 className="text-lg font-bold text-[var(--color-maroon)] mb-2">{puja.name}</h3>
            <p className="text-sm opacity-80 mb-4">{puja.desc}</p>
            <a href="/contact" className="text-sm font-semibold text-[var(--color-gold)] hover:text-[var(--color-gold-light)]">{t.bookThisPuja}</a>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 bg-[var(--color-cream)] rounded-lg p-8 border border-[var(--color-gold)]/30">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">{t.notSureTitle}</h2>
        <p className="text-sm opacity-80 mb-4">{t.notSureDesc}</p>
        <a href="/contact" className="inline-block bg-[var(--color-maroon)] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[var(--color-maroon-dark)] transition">{t.contactUs}</a>
      </div>
    </div>
  );
}