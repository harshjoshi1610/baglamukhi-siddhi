"use client";

import Image from "next/image";
import Link from "../components/LocaleLink";
import { Flame, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import type { Puja } from "../../lib/pujas";
import { isOptimizableGalleryImage } from "../../lib/public-images";
import { HAWAN_PATH, PHONE_TEL } from "../../lib/site";
import { hawanTypePath } from "../../lib/hawan-types";

const DETAIL_PATH_BY_PUJA_ID: Record<string, string> = {
  anushthan: hawanTypePath("anushthan"),
  "shatru-vijay": hawanTypePath("shatru-nashak-hawan"),
  "court-case": hawanTypePath("court-case-hawan"),
  "vyapar-vriddhi": hawanTypePath("vyapar-vriddhi-hawan"),
};

export default function PujasContent({ pujas }: { pujas: Puja[] }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  // "main" = Hawan (always first) followed by the pinned pujas.
  const mainPujas = pujas.filter((p) => p.group === "main");
  const purposePujas = pujas.filter((p) => p.group !== "main");
  // When some cards have a photo, cards without one get a matching decorative
  // panel so every card in a row lines up.
  const anyCardPhoto = mainPujas.slice(1).some((p) => p.imageUrl);
  const bookHref = (id: string) => `/contact?puja=${encodeURIComponent(id)}`;
  const detailHref = (id: string) => DETAIL_PATH_BY_PUJA_ID[id];

  return (
    <div>
      <header className="bg-haldi-muted">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <h1 className="text-4xl text-kumkum-deep sm:text-5xl">{t.pujasTitle}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink sm:text-xl">{t.pujasSubtitle}</p>
        </div>
      </header>

      {/* Main pujas: the core rituals, shown large */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl sm:text-4xl">{t.pujasMainTitle}</h2>
        <div className="toran mt-3 w-40" aria-hidden="true" />
        {/* Give the featured Hawan its own information and booking links. */}
        {mainPujas.slice(0, 1).map((puja) => (
          <article id={`puja-${puja.id}`} key={puja.id} className="mt-8 flex flex-col gap-6 rounded-2xl bg-kumkum p-7 text-page sm:p-9 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-3xl text-haldi sm:text-4xl">{puja[lang].name}</h3>
              <p className="mt-3 text-lg leading-relaxed text-page/90">{puja[lang].desc}</p>
              <Link href={HAWAN_PATH} className="mt-4 inline-block min-h-11 py-2 font-bold text-haldi underline">{t.hawanDetails}</Link>
            </div>
            <Link href={bookHref(puja.id)} className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-haldi px-8 text-xl font-bold text-ink hover:bg-page">
              {t.bookThisPuja}
            </Link>
          </article>
        ))}
        <div className="mt-6 flex flex-wrap justify-center gap-6">
          {mainPujas.slice(1).map((puja) => {
            const detailsHref = detailHref(puja.id);
            return (
              <article id={`puja-${puja.id}`} key={puja.id} className="flex basis-full flex-col overflow-hidden rounded-2xl border-2 border-haldi-deep/45 bg-white md:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]">
              {!puja.imageUrl && anyCardPhoto && (
                <div className="flex aspect-[4/3] items-center justify-center border-b-2 border-haldi-deep/45 bg-haldi-soft" aria-hidden="true">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-kumkum text-haldi">
                    <Flame size={40} />
                  </span>
                </div>
              )}
              {puja.imageUrl && (
                <div className="relative aspect-[4/3] border-b-2 border-haldi-deep/45 bg-haldi-soft">
                  <Image
                    src={puja.imageUrl}
                    alt={puja[lang].name}
                    fill
                    unoptimized={!isOptimizableGalleryImage(puja.imageUrl)}
                    sizes="(min-width: 1024px) 22rem, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl sm:text-3xl">{puja[lang].name}</h3>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-ink-soft">{puja[lang].desc}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {detailsHref && (
                    <Link href={detailsHref} className="inline-flex min-h-11 items-center font-semibold text-kumkum underline underline-offset-4 hover:text-kumkum-deep">
                      {t.viewDetails}
                    </Link>
                  )}
                  <Link href={bookHref(puja.id)} className="inline-flex min-h-13 items-center justify-center rounded-full bg-kumkum px-6 text-lg font-bold text-page hover:bg-kumkum-deep">
                    {puja.id === "jyotish" ? t.bookAppointment : t.bookThisPuja}
                  </Link>
                </div>
              </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Purpose pujas: a calm list, easy to scan */}
      <section className="bg-haldi-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-3xl sm:text-4xl">{t.pujasPurposeTitle}</h2>
          <div className="toran mt-3 w-40" aria-hidden="true" />
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{t.pujasPurposeDesc}</p>
          <ul className="mt-8 grid gap-x-8 md:grid-cols-2">
            {purposePujas.map((puja) => {
              const detailsHref = detailHref(puja.id);
              return (
                <li id={`puja-${puja.id}`} key={puja.id} className="flex flex-col items-start justify-between gap-3 border-b-2 border-haldi-deep/25 py-5 sm:flex-row sm:items-center sm:gap-4">
                <div>
                  <h3 className="text-2xl">{puja[lang].name}</h3>
                  <p className="mt-1 text-base text-ink-soft">{puja[lang].desc}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  {detailsHref && (
                    <Link href={detailsHref} className="inline-flex min-h-11 items-center font-semibold text-kumkum underline underline-offset-4 hover:text-kumkum-deep">
                      {t.viewDetails}
                    </Link>
                  )}
                  <Link
                    href={bookHref(puja.id)}
                    aria-label={`${t.bookShort}: ${puja[lang].name}`}
                    className="inline-flex min-h-12 shrink-0 items-center rounded-full border-2 border-kumkum px-5 text-base font-bold text-kumkum hover:bg-kumkum hover:text-page"
                  >
                    {t.bookShort}
                  </Link>
                </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col items-center gap-6 rounded-2xl border-2 border-haldi-deep/45 bg-white p-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-3xl">{t.notSureTitle}</h2>
            <p className="mt-2 text-lg text-ink-soft">{t.notSureDesc}</p>
          </div>
          <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-14 shrink-0 items-center gap-2 rounded-full bg-kumkum px-8 text-xl font-bold text-page hover:bg-kumkum-deep">
            <Phone size={22} aria-hidden="true" /> {t.contactUs}
          </a>
        </div>
      </section>
    </div>
  );
}