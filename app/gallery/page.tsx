"use client";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function Gallery() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const categories = [t.catTemple, t.catAarti, t.catHawan, t.catDevotees];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-4 text-center">{t.galleryTitle}</h1>
      <p className="text-center text-sm opacity-80 mb-12 max-w-xl mx-auto">{t.gallerySubtitle}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <div key={cat + i} className="aspect-square bg-[var(--color-cream)] border-2 border-dashed border-[var(--color-gold)]/40 rounded-lg flex items-center justify-center">
            <span className="text-sm font-medium text-[var(--color-maroon)] opacity-60">{cat}</span>
          </div>
        ))}
        {categories.map((cat, i) => (
          <div key={cat + i + "b"} className="aspect-square bg-[var(--color-cream)] border-2 border-dashed border-[var(--color-gold)]/40 rounded-lg flex items-center justify-center">
            <span className="text-sm font-medium text-[var(--color-maroon)] opacity-60">{cat}</span>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 text-sm opacity-70">{t.comingSoon}</div>
    </div>
  );
}