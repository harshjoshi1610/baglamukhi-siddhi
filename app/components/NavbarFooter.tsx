"use client";

import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "../../lib/site";

export default function NavbarFooter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const t = translations[lang];
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname.startsWith("/pandit") || pathname.startsWith("/auth")) return <>{children}</>;

  const links = [
    { href: "/", label: t.navHome },
    { href: "/about", label: t.navAbout },
    { href: "/pujas", label: t.navPujas },
    { href: "/gallery", label: t.navGallery },
    { href: "/reviews", label: t.navReviews },
    { href: "/contact", label: t.navContact },
  ];

  return (
    <>
      <header className="bg-[var(--color-maroon)] text-[var(--color-yellow-light)] shadow-md sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/" className="ml-2 flex items-center gap-2 text-lg md:text-xl font-bold tracking-wide" aria-label="Maa Baglamukhi Siddhi home">
            <Image src="/baglamukhi-logo.svg" alt="" width={42} height={42} priority className="h-9 w-9 md:h-10 md:w-10 rounded-full border border-[var(--color-gold-light)] object-contain" />
            <span>Maa Baglamukhi Siddhi</span>
          </Link>

          <div className="hidden md:flex gap-6 text-base font-medium">
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className="hover:text-[var(--color-gold-light)]">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLang}
              lang={lang === "en" ? "hi" : "en"}
              aria-label={lang === "en" ? "हिंदी में देखें" : "View in English"}
              className="bg-white/15 border border-white/40 text-white px-3 py-2 rounded-full text-sm font-semibold hover:bg-white/25 transition"
            >
              {lang === "en" ? "हिंदी" : "English"}
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-block bg-[var(--color-gold)] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[var(--color-gold-light)] transition"
            >
              {t.bookNow}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-md bg-white/10 border border-white/30 text-2xl"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="md:hidden bg-[var(--color-maroon-dark)] border-t border-white/10 px-4 py-2">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-2 py-3 text-base font-medium hover:text-[var(--color-gold-light)] ${index < links.length - 1 ? "border-b border-white/10" : ""}`}
              >
                {link.label}
              </Link>
            ))}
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
              {links.slice(1).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[var(--color-gold-light)]">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">{t.footerContact}</h3>
            <p className="text-sm opacity-90">
              {t.footerPhone}: <a href={`tel:${PHONE_TEL}`} className="underline">{PHONE_DISPLAY}</a>
            </p>
            <p className="text-sm opacity-90 mb-3">{t.templeAddress}</p>

            <div className="flex flex-wrap gap-2">
              <a href="https://www.instagram.com/baglarchn" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full overflow-hidden" aria-label="Instagram" style={{ background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" /></svg>
              </a>
              <a href="https://www.facebook.com/share/19Gvq3CiVv/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1877F2]" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" /></svg>
              </a>
              <a href="https://varta.astrosage.com/astrologer/Ashu8769" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-[#F47B20]" aria-label="Astrology Consult">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M12 2l2.5 7H22l-6 4.5L18 21l-6-4.5L6 21l2-7.5L2 9h7.5L12 2z" /></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 border-t border-white/20 px-4 py-4 text-center sm:flex-row sm:justify-between">
          <p className="text-xs opacity-70">© {new Date().getFullYear()} {t.footerRights}</p>
          <Link href="/pandit/login" className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-medium text-[var(--color-yellow-light)] opacity-80 transition hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)] hover:opacity-100">Pandit Login</Link>
        </div>
      </footer>
    </>
  );
}