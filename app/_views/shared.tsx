// Small building blocks for the server-rendered content pages (hawan types,
// mandir guide, darshan, blog). They reuse the site's existing styles.

import Link from "next/link";
import { Phone } from "lucide-react";
import FaqChevron from "../components/FaqChevron";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { localePath, type Lang } from "../../lib/i18n";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../../lib/site";

export function Breadcrumbs({ lang, items }: { lang: Lang; items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label={lang === "hi" ? "पृष्ठ क्रम" : "Breadcrumb"} className="text-base text-ink-soft">
      {items.map((item, index) => (
        <span key={item.name}>
          {index > 0 && <span className="mx-2" aria-hidden="true">/</span>}
          {item.path ? (
            <Link href={localePath(item.path, lang)} className="underline">{item.name}</Link>
          ) : (
            <span aria-current="page">{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHeader({ children }: { children: React.ReactNode }) {
  return (
    <header className="bg-haldi-muted">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-4 sm:px-8 sm:pt-6">{children}</div>
    </header>
  );
}

export function SectionTitle({ children, as: Tag = "h2" }: { children: React.ReactNode; as?: "h2" | "h3" }) {
  return (
    <>
      <Tag className="text-3xl sm:text-4xl">{children}</Tag>
      <div className="toran mt-3 w-40" aria-hidden="true" />
    </>
  );
}

export function FaqList({ faqs }: { faqs: [string, string][] }) {
  return (
    <div className="mt-6 space-y-3">
      {faqs.map(([question, answer]) => (
        <details key={question} className="group rounded-xl border-2 border-haldi-deep/35 bg-white open:border-kumkum/40">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold text-kumkum [&::-webkit-details-marker]:hidden">
            <span>{question}</span>
            <FaqChevron />
          </summary>
          <p className="px-4 pb-4 text-ink-soft">{answer}</p>
        </details>
      ))}
    </div>
  );
}

/** The dark booking panel used at the end of content pages. */
export function BookingPanel({ lang, title, bookHref, bookLabel, whatsappMessage }: {
  lang: Lang;
  title: string;
  bookHref: string;
  bookLabel: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="mt-12 rounded-3xl bg-kumkum-deep p-6 text-center sm:p-9">
      <h2 className="text-3xl text-haldi">{title}</h2>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link href={localePath(bookHref, lang)} className="inline-flex min-h-12 items-center rounded-full bg-haldi px-6 font-bold text-ink hover:bg-page">{bookLabel}</Link>
        <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-leaf px-6 font-bold text-page hover:bg-leaf-deep">
          <WhatsAppIcon size={20} /> WhatsApp
        </a>
        <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-page px-6 font-bold text-page hover:bg-page hover:text-kumkum-deep">
          <Phone size={20} aria-hidden="true" /> {PHONE_DISPLAY}
        </a>
      </div>
    </section>
  );
}

export function RelatedLinks({ lang, title, links }: { lang: Lang; title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title} className="mt-12">
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-kumkum">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={localePath(link.href, lang)} className="underline">{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export const homeLabel = (lang: Lang) => (lang === "hi" ? "होम" : "Home");
