"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { PHONE_TEL, whatsappLink } from "../../lib/site";
import BookingForm from "./BookingForm";

// Reads ?puja=hawan from links like "Book This Puja" and pre-selects it.
function BookingFormFromUrl() {
  const pujaId = useSearchParams().get("puja") ?? "";
  return <BookingForm key={pujaId} initialPujaId={pujaId} />;
}

export default function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="mb-4 text-center text-3xl font-bold text-[var(--color-maroon)] md:text-4xl">
        {t.contactTitle}
      </h1>
      <p className="mx-auto mb-10 max-w-xl text-center text-lg text-gray-800">{t.contactSubtitle}</p>

      {/* Quick contact */}
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-green-700 p-5 text-center text-xl font-bold text-white transition hover:bg-green-800"
        >
          {t.whatsappUs}
        </a>
        <a
          href={`tel:${PHONE_TEL}`}
          className="rounded-xl bg-[var(--color-maroon)] p-5 text-center text-xl font-bold text-white transition hover:bg-[var(--color-maroon-dark)]"
        >
          📞 {t.callNow}
        </a>
      </div>

      {/* Booking form */}
      <section className="relative mb-8 rounded-xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="booking-form-title">
        <h2 id="booking-form-title" className="mb-1 text-2xl font-bold text-[var(--color-maroon)]">{t.formTitle}</h2>
        <p className="mb-6 text-base text-gray-800">{t.formSubtitle}</p>
        <Suspense fallback={<BookingForm />}>
          <BookingFormFromUrl />
        </Suspense>
      </section>

      {/* Temple address */}
      <div className="rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-cream)] p-6 text-center text-base">
        <p className="mb-1 font-semibold text-[var(--color-maroon)]">{t.templeName}</p>
        <p className="text-gray-800">{t.templeAddress}</p>
      </div>
    </div>
  );
}