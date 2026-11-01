"use client";

import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function NavbarFooter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const t = translations[lang];
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname.startsWith("/pandit")) return <>{children}</>;

  const isHi = lang === "hi";
  const reviewsLabel = isHi ? "रिव्यू" : "Reviews";
  const aboutLabel = isHi ? "हमारे बारे में" : "About Us";
  const contactLabel = isHi ? "संपर्क करें" : "Contact Us";
  const privacyLabel = isHi ? "गोपनीयता नीति" : "Privacy Policy";
  const termsLabel = isHi ? "नियम एवं शर्तें" : "Terms & Conditions";

  return (
    <>
      <header className="bg-[var(--color-maroon)] text-[var(--color-yellow-light)] shadow-md sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="ml-2 flex items-center gap-2 text-lg md:text-xl font-bold tracking-wide"
            aria-label="Maa Baglamukhi Siddhi home"
          >
            <Image
              src="/baglamukhi-logo.svg"
              alt="Maa Baglamukhi emblem"
              width={42}
              height={42}
              priority
              className="h-9 w-9 md:h-10 md:w-10 rounded-full border border-[var(--color-gold-light)] object-contain"
            />
            <span>Maa Baglamukhi Siddhi</span>
          </Link>

          {/* Desktop & Medium Navigation */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="transition hover:text-[var(--color-gold-light)]">
              {t.navHome}
            </Link>
            <Link href="/about" className="transition hover:text-[var(--color-gold-light)]">
              {aboutLabel}
            </Link>
            <Link href="/pujas" className="transition hover:text-[var(--color-gold-light)]">
              {t.navPujas}
            </Link>
            <Link href="/gallery" className="transition hover:text-[var(--color-gold-light)]">
              {t.navGallery}
            </Link>
            <Link href="/reviews" className="transition hover:text-[var(--color-gold-light)]">
              {reviewsLabel}
            </Link>
            <Link href="/contact" className="transition hover:text-[var(--color-gold-light)]">
              {contactLabel}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="bg-white/10 border border-white/30 text-white px-3 py-1 rounded-full text-xs font-semibold hover:bg-white/20 transition cursor-pointer"
            >
              {lang === "en" ? "हिं" : "EN"}
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-block bg-[var(--color-gold)] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[var(--color-gold-light)] transition"
            >
              {t.bookNow}
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-md bg-white/10 border border-white/30 text-xl cursor-pointer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[var(--color-maroon-dark)] border-t border-white/10 px-4 py-2">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2.5 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]"
            >
              {t.navHome}
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2.5 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]"
            >
              {aboutLabel}
            </Link>
            <Link
              href="/pujas"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2.5 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]"
            >
              {t.navPujas}
            </Link>
            <Link
              href="/gallery"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2.5 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]"
            >
              {t.navGallery}
            </Link>
            <Link
              href="/reviews"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2.5 border-b border-white/10 text-sm font-medium hover:text-[var(--color-gold-light)]"
            >
              {reviewsLabel}
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block px-2 py-2.5 text-sm font-medium hover:text-[var(--color-gold-light)]"
            >
              {contactLabel}
            </Link>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="bg-[var(--color-maroon-dark)] text-[var(--color-yellow-light)] mt-16">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-2">Maa Baglamukhi Siddhi</h3>
            <p className="text-sm opacity-90">{t.footerDesc}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">{t.footerQuickLinks}</h3>
            <ul className="text-sm space-y-1.5 opacity-90">
              <li>
                <Link href="/" className="hover:text-[var(--color-gold-light)]">
                  {t.navHome}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--color-gold-light)]">
                  {aboutLabel}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-gold-light)]">
                  {contactLabel}
                </Link>
              </li>
              <li>
                <Link href="/pujas" className="hover:text-[var(--color-gold-light)]">
                  {t.navPujas}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[var(--color-gold-light)]">
                  {t.navGallery}
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[var(--color-gold-light)]">
                  {reviewsLabel}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">{isHi ? "नीति एवं शर्तें" : "Legal & Information"}</h3>
            <ul className="text-sm space-y-1.5 opacity-90">
              <li>
                <Link href="/about" className="hover:text-[var(--color-gold-light)]">
                  {aboutLabel}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-gold-light)]">
                  {contactLabel}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[var(--color-gold-light)]">
                  {privacyLabel}
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[var(--color-gold-light)]">
                  {termsLabel}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2">{t.footerContact}</h3>
            <p className="text-sm opacity-90">Phone: +91 8109875171</p>
            <p className="text-sm opacity-90 mb-3">Chapiheda Road, Nalkheda, Agar Malwa, MP — 465445</p>

            <div className="flex flex-wrap gap-2">
              <a
                href="https://www.instagram.com/baglarchn"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full overflow-hidden"
                aria-label="Instagram"
                style={{
                  background:
                    "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/share/19Gvq3CiVv/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1877F2]"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </a>

              <a
                href="https://varta.astrosage.com/astrologer/Ashu8769"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#F47B20]"
                aria-label="Astrology Consult"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2l2.5 7H22l-6 4.5L18 21l-6-4.5L6 21l2-7.5L2 9h7.5L12 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col items-center justify-between gap-3 border-t border-white/20 px-4 py-4 text-center md:flex-row">
          <p className="text-xs opacity-70">© 2026 Baglamukhi Siddhi. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs opacity-80">
            <Link href="/about" className="hover:text-[var(--color-gold-light)]">
              {aboutLabel}
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-[var(--color-gold-light)]">
              {contactLabel}
            </Link>
            <span>•</span>
            <Link href="/privacy-policy" className="hover:text-[var(--color-gold-light)]">
              {privacyLabel}
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-[var(--color-gold-light)]">
              {termsLabel}
            </Link>
            <span>•</span>
            <Link
              href="/pandit/login"
              className="rounded-full border border-white/25 px-2.5 py-1 text-xs font-medium text-[var(--color-yellow-light)] opacity-80 transition hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)] hover:opacity-100"
            >
              Pandit Login
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
