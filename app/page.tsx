"use client";
import { useLanguage } from "./context/LanguageContext";
import { translations } from "./data/translations";

export default function Home() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-maroon-dark)] via-[var(--color-maroon)] to-[var(--color-maroon-dark)]"></div>
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <circle cx="400" cy="380" r="300" fill="none" stroke="#d4a017" strokeWidth="1" opacity="0.4" />
          <circle cx="400" cy="380" r="220" fill="none" stroke="#d4a017" strokeWidth="1" opacity="0.4" />
          <path d="M400 250 C380 220 380 180 400 150 C420 180 430 210 415 240 C440 210 445 170 420 130 C460 160 470 220 440 260 C470 250 490 210 480 170 C520 210 510 270 460 290 C500 300 530 270 530 230 C550 280 520 330 460 330 L340 330 C280 330 250 280 270 230 C270 270 300 300 340 290 C290 270 260 210 300 170 C290 210 300 250 330 260 C300 220 310 160 350 130 C325 170 335 210 355 240 C340 210 340 180 360 150 C380 180 380 220 400 250 Z" fill="#f2c14e" opacity="0.5" />
          <ellipse cx="400" cy="330" rx="120" ry="20" fill="#3a1015" opacity="0.6" />
        </svg>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-[var(--color-gold-light)] font-semibold mb-2 tracking-wide">{t.heroTag}</p>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">{t.heroTitle}</h1>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">{t.heroDesc}</p>
          <a href="/contact" className="inline-block bg-[var(--color-gold)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-gold-light)] transition shadow-lg">{t.heroCta}</a>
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