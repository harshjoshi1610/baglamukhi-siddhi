"use client";

import { useLanguage } from "../context/LanguageContext";
import { HOME_FAQ } from "../data/faqs";
import FaqChevron from "./FaqChevron";

export default function FaqSection() {
  const { lang } = useLanguage();
  const content = HOME_FAQ[lang] || HOME_FAQ.en;

  return (
    <section className="bg-haldi-soft">
      <div className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-center text-3xl sm:text-4xl">{content.title}</h2>
        <div className="toran mx-auto mt-4 w-40" aria-hidden="true" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-ink-soft">{content.subtitle}</p>

        <div className="mt-10 space-y-3">
          {content.items.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border-2 border-haldi-deep/40 bg-white open:border-kumkum/40">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-xl font-semibold text-kumkum [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <FaqChevron />
              </summary>
              <p className="px-5 pb-5 text-lg leading-[1.8]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
