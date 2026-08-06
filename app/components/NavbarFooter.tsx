"use client";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { ReactNode, useState } from "react";
import { Instagram, Facebook, Sparkles } from "lucide-react";
export default function NavbarFooter({ children }: { children: ReactNode }) {
  const { lang, toggleLang } = useLanguage();
  const t = translations[lang];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-[var(--color-maroon)] text-[var(--color-yellow-light)] shadow-md sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <a href="/" className="text-lg md:text-xl font-bold tracking-wide">Maa Baglamukhi Siddhi</a>
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="/" className="hover:text-[var(--color-gold-light)]">{t.navHome}</a>
            <a href="/about" className="hover:text-[var(--color-gold-light)]">{t.navAbout}</a>
            <a href="/pujas" className="hover:text-[var(--color-gold-light)]">{t.navPujas}</a>
            <a href="/gallery" className="hover:text-[var(--color-gold-light)]">{t.navGallery}</a>
            <a href="/contact" className="hover:text-[var(--color-gold-light)]">{t.navContact}</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleLang} className="bg-white/10 border border-white/30 text-white px-3 py-1 rounded-full text-xs font-semibold hover:bg-white/20 transition">{lang === "en" ? "हिं" : "EN"}</button>
            <a href="/contact" className="hidden sm:inline-block bg-[var(--color-gold)] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[var(--color-gold-light)] transition">{t.bookNow}</a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-9 h-9 flex items-center justify-center rounded-md bg-white/10 border border-white/30 text-xl">{menuOpen ? "✕" : "☰"}</button>
          </div>
        </nav>
        {menuOpen && (
          <div className="md:hidden bg-[var(--color-maroon-dark)] border-t border-white/10 px-4 py-2">
            <a href="/" onClick={() => setMenuOpen(false)} className="block px-2 py-3 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]">{t.navHome}</a>
            <a href="/about" onClick={() => setMenuOpen(false)} className="block px-2 py-3 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]">{t.navAbout}</a>
            <a href="/pujas" onClick={() => setMenuOpen(false)} className="block px-2 py-3 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]">{t.navPujas}</a>
            <a href="/gallery" onClick={() => setMenuOpen(false)} className="block px-2 py-3 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]">{t.navGallery}</a>
            <a href="/contact" onClick={() => setMenuOpen(false)} className="block px-2 py-3 text-sm font-medium hover:text-[var(--color-gold-light)]">{t.navContact}</a>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="bg-[var(--color-maroon-dark)] text-[var(--color-yellow-light)] mt-16">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-2">Maa Baglamukhi Siddhi</h3>
            <p className="text-sm opacity-90">{t.footerDesc}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">{t.footerQuickLinks}</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li><a href="/about" className="hover:text-[var(--color-gold-light)]">{t.navAbout}</a></li>
              <li><a href="/pujas" className="hover:text-[var(--color-gold-light)]">{t.navPujas}</a></li>
              <li><a href="/contact" className="hover:text-[var(--color-gold-light)]">{t.navContact}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">{t.footerContact}</h3>
            <p className="text-sm opacity-90">Phone: +91 8109875171</p>
            <p className="text-sm opacity-90 mb-3">Chapiheda Road, Nalkheda, Agar Malwa, MP — 465445</p>
            <div className="flex flex-wrap gap-2">
              <a href="https://www.instagram.com/baglarchn" target="_blank" className="bg-white/10 hover:bg-white/20 transition w-9 h-9 flex items-center justify-center rounded-full" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="https://www.facebook.com/share/19Gvq3CiVv/?mibextid=wwXIfr" target="_blank" className="bg-white/10 hover:bg-white/20 transition w-9 h-9 flex items-center justify-center rounded-full" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="https://varta.astrosage.com/astrologer/Ashu8769" target="_blank" className="bg-white/10 hover:bg-white/20 transition w-9 h-9 flex items-center justify-center rounded-full" aria-label="Astrology Consult">
                <Sparkles size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-xs py-4 border-t border-white/20 opacity-70">2026 Baglamukhi Siddhi. All rights reserved.</div>
      </footer>
    </>
  );
}