"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { PUJAS, type Puja } from "../../lib/pujas";

function PujaCard({ puja, lang, bookLabel }: { puja: Puja; lang: "en" | "hi"; bookLabel: string }) {
  const text = puja[lang];
  return (
    <article className="flex flex-col rounded-lg border border-[var(--color-gold)]/30 bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">{text.name}</h3>
      <p className="mb-5 flex-grow text-base leading-7 text-gray-800">{text.desc}</p>
      <Link
        href={`/contact?puja=${encodeURIComponent(puja.id)}`}
        className="block rounded-full bg-[var(--color-maroon)] px-5 py-3 text-center text-base font-semibold text-white transition hover:bg-[var(--color-maroon-dark)]"
      >
        {bookLabel}
      </Link>
    </article>
  );
}

export default function Pujas() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const mainPujas = PUJAS.filter((p) => p.group === "main");
  const purposePujas = PUJAS.filter((p) => p.group !== "main");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="mb-4 text-center text-3xl font-bold text-[var(--color-maroon)] md:text-4xl">{t.pujasTitle}</h1>
      <p className="mx-auto mb-12 max-w-2xl text-center text-base text-gray-800">{t.pujasSubtitle}</p>

      <h2 className="mb-5 text-2xl font-bold text-[var(--color-maroon)]">{t.pujasMainTitle}</h2>
      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mainPujas.map((puja) => (
          <PujaCard key={puja.id} puja={puja} lang={lang} bookLabel={t.bookThisPuja} />
        ))}
      </div>

      <h2 className="mb-5 text-2xl font-bold text-[var(--color-maroon)]">{t.pujasPurposeTitle}</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {purposePujas.map((puja) => (
          <PujaCard key={puja.id} puja={puja} lang={lang} bookLabel={t.bookThisPuja} />
        ))}
      </div>

      <div className="mt-12 rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-cream)] p-8 text-center">
        <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">{t.notSureTitle}</h2>
        <p className="mb-4 text-base text-gray-800">{t.notSureDesc}</p>
        <Link
          href="/contact"
          className="inline-block rounded-full bg-[var(--color-maroon)] px-6 py-3 text-base font-semibold text-white transition hover:bg-[var(--color-maroon-dark)]"
        >
          {t.contactUs}
        </Link>
      </div>
    </div>
  );
}