"use client";

import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      <header className="bg-haldi">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:py-14">
          <h1 className="max-w-3xl text-4xl text-kumkum-deep sm:text-5xl">{t.aboutTitle}</h1>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid items-start gap-10 md:grid-cols-[1fr_17rem]">
          <div className="space-y-12">
            <section>
              <h2 className="text-3xl">{t.aboutHistoryTitle}</h2>
              <div className="toran mt-3 w-32" aria-hidden="true" />
              <p className="mt-5 max-w-[68ch] text-lg leading-[1.8]">{t.aboutHistoryDesc}</p>
            </section>
            <section>
              <h2 className="text-3xl">{t.aboutAcharyaTitle}</h2>
              <div className="toran mt-3 w-32" aria-hidden="true" />
              <p className="mt-5 max-w-[68ch] text-lg leading-[1.8]">{t.aboutAcharyaDesc}</p>
            </section>
          </div>
          <div className="mx-auto w-full max-w-[15rem] md:sticky md:top-28">
            <div className="mandir-arch aspect-[4/5]">
              <Image src="/maa-baglamukhi.webp" alt={t.heroImageAlt} width={736} height={874} sizes="15rem" className="h-full w-full object-cover object-[50%_30%]" />
            </div>
          </div>
        </div>

        <section className="mt-14 rounded-3xl bg-kumkum-deep p-7 text-page sm:p-10">
          <h2 className="flex items-center gap-3 text-3xl text-haldi">
            <Clock size={30} aria-hidden="true" /> {t.timingsTitle}
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-2xl text-page">{t.winterTitle}</h3>
              <ul className="mt-3 space-y-2 text-lg text-page/90">
                <li>{t.morningAarti}</li>
                <li>{t.templeOpens}</li>
                <li>{t.eveningAartiWinter}</li>
                <li>{t.templeClosesWinter}</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl text-page">{t.summerTitle}</h3>
              <ul className="mt-3 space-y-2 text-lg text-page/90">
                <li>{t.morningAarti}</li>
                <li>{t.eveningAartiSummer}</li>
                <li>{t.templeClosesSummer}</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-8 flex gap-3 rounded-2xl bg-haldi-soft p-6 text-lg">
          <MapPin size={26} className="mt-1 shrink-0 text-kumkum" aria-hidden="true" />
          <div>
            <h2 className="text-2xl">{t.addressTitle}</h2>
            <p className="mt-1 text-ink-soft">{t.templeName}, {t.templeAddress}</p>
          </div>
        </section>
      </div>
    </div>
  );
}