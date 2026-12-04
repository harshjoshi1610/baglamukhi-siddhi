"use client";

import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "./LocaleLink";
import { Menu, Phone, X, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { BLOG_PATH, DARSHAN_PATH, FACEBOOK_URL, HAWAN_BOOKING_PATH, HAWAN_PATH, INSTAGRAM_URL, MANDIR_PATH, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../../lib/site";
import { stripLocale } from "../../lib/i18n";
import { SITE_NAME } from "../../lib/site-url";
import WhatsAppIcon from "./WhatsAppIcon";

type HawanLink = { href: string; en: string; hi: string };

export default function NavbarFooter({ children, hawanLinks }: { children: ReactNode; hawanLinks: HawanLink[] }) {
  const fullPathname = usePathname() || "/";
  // Same page path for both languages ("/hi/about" → "/about").
  const pathname = stripLocale(fullPathname);
  const { lang, toggleLang } = useLanguage();
  const t = translations[lang];
  const [menuOpen, setMenuOpen] = useState(false);

  // Admin and password pages have their own simple layout.
  if (pathname.startsWith("/pandit") || pathname.startsWith("/auth")) return <>{children}</>;

  const links = [
    { href: "/", label: t.navHome },
    { href: HAWAN_PATH, label: t.navHawan },
    { href: "/pujas", label: t.navPujas },
    { href: "/about", label: t.navAbout },
    { href: "/gallery", label: t.navGallery },
    { href: "/reviews", label: t.navReviews },
    { href: "/contact", label: t.navContact },
  ];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const onContact = pathname.startsWith("/contact");
  const keywordLinks = [
    ...hawanLinks.map((link) => ({ href: link.href, label: link[lang] })),
    { href: MANDIR_PATH, label: t.footerMandir },
    { href: DARSHAN_PATH, label: t.darshanTitle },
    { href: BLOG_PATH, label: t.footerArticles },
  ];
  const legalLinks = [
    { href: "/privacy-policy", label: lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy" },
    { href: "/terms-and-conditions", label: lang === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions" },
  ];

  const langButton = (
    <button
      type="button"
      onClick={toggleLang}
      lang={lang === "en" ? "hi" : "en"}
      aria-label={lang === "en" ? "हिंदी में देखें" : "View in English"}
      className="min-h-11 rounded-full border-2 border-haldi px-4 text-base font-semibold text-page transition-colors hover:bg-haldi hover:text-ink"
    >
      {lang === "en" ? "हिंदी" : "English"}
    </button>
  );

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-page focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>

      <header className="sticky top-0 z-50 bg-kumkum text-page shadow-[0_2px_0_var(--color-haldi-deep)]">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5" aria-label="Main">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Image src="/baglamukhi-logo.svg" alt="" width={46} height={46} loading="eager" className="h-11 w-11 shrink-0 rounded-full border-2 border-haldi bg-page object-contain" />
            <span className="font-display text-lg leading-tight sm:text-2xl">{SITE_NAME}</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.slice(0, -1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-full px-2 py-2 text-base font-semibold transition-colors hover:bg-kumkum-deep xl:px-3 ${isActive(link.href) ? "bg-kumkum-deep text-haldi" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {langButton}
            <Link
              href="/contact"
              className="hidden min-h-11 items-center rounded-full bg-haldi px-5 text-base font-bold text-ink transition-colors hover:bg-page sm:inline-flex"
            >
              {t.bookNow}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-page/40 lg:hidden"
              aria-label={menuOpen ? t.menuClose : t.menuOpen}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-page/20 bg-kumkum-deep lg:hidden">
            <ul className="mx-auto max-w-6xl px-4 py-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block border-b border-page/10 px-2 py-3.5 text-lg font-semibold last:border-0 ${isActive(link.href) ? "text-haldi" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main id="main" className="pb-(--mobile-action-space) lg:pb-0">{children}</main>

      <footer className="bg-kumkum-deep pb-(--mobile-action-space) text-page lg:pb-0">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.2fr_1.1fr]">
          <div>
            <p className="font-display text-2xl text-haldi">{SITE_NAME}</p>
            <p className="mt-3 max-w-sm text-base text-page/85">{t.footerDesc}</p>
          </div>

          <nav aria-label={t.footerQuickLinks}>
            <p className="font-display text-xl text-haldi">{t.footerQuickLinks}</p>
            <ul className="mt-3 space-y-2 text-base">
              {links.slice(1).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-haldi hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footerPopular}>
            <p className="font-display text-xl text-haldi">{t.footerPopular}</p>
            <ul className="mt-3 space-y-2 text-base">
              {keywordLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-haldi hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-xl text-haldi">{t.footerContact}</p>
            <a href={`tel:${PHONE_TEL}`} className="mt-3 flex items-center gap-2 text-lg font-semibold hover:text-haldi">
              <Phone size={20} aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
            <p className="mt-3 flex gap-2 text-base text-page/85">
              <MapPin size={20} className="mt-1 shrink-0" aria-hidden="true" />
              <span>{t.practiceLocation}</span>
            </p>
            <div className="mt-5 flex gap-3">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-page/30 hover:border-haldi">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-page/30 hover:border-haldi">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 border-t border-page/15 px-4 py-5 text-sm text-page/75 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {t.footerRights}</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-haldi hover:underline">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      {/* Always-visible actions on phones: the two things most people come for. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-haldi-deep bg-page/95 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a href={`tel:${PHONE_TEL}`} className="flex min-h-13 items-center justify-center gap-2 rounded-full bg-kumkum text-lg font-bold text-page">
            <Phone size={22} aria-hidden="true" /> {t.barCall}
          </a>
          {onContact ? (
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center gap-2 rounded-full bg-leaf text-lg font-bold text-page">
              <WhatsAppIcon size={22} /> {t.barWhatsApp}
            </a>
          ) : (
            <Link href={pathname === HAWAN_PATH ? HAWAN_BOOKING_PATH : "/contact"} className="flex min-h-13 items-center justify-center rounded-full bg-haldi text-lg font-bold text-ink">
              {t.barBook}
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
