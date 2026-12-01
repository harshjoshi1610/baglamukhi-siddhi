"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { HAWAN_PATH, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../../lib/site";
import Link from "../components/LocaleLink";
import type { Puja } from "../../lib/pujas";
import BookingForm from "./BookingForm";
import WhatsAppIcon from "../components/WhatsAppIcon";

// Reads ?puja=hawan from links like "Book this puja" and pre-selects it.
function BookingFormFromUrl({ pujas }: { pujas: Puja[] }) {
  const pujaId = useSearchParams().get("puja") ?? "";
  return <BookingForm key={pujaId} pujas={pujas} initialPujaId={pujaId} />;
}

export default function ContactContent({ pujas }: { pujas: Puja[] }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      <header className="bg-haldi-muted">
        <div className="mx-auto max-w-3xl px-4 pb-10 pt-10 text-center sm:pt-12">
          <h1 className="text-4xl text-kumkum-deep sm:text-5xl">{t.contactTitle}</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink sm:text-xl">{t.contactSubtitle}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a href={`tel:${PHONE_TEL}`} className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-kumkum px-6 text-xl font-bold text-page hover:bg-kumkum-deep">
              <Phone size={22} aria-hidden="true" /> {t.callNow}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-leaf px-6 text-xl font-bold text-page hover:bg-leaf-deep">
              <WhatsAppIcon size={24} /> {t.whatsappUs}
            </a>
          </div>
          <p className="mt-3 text-lg font-semibold text-kumkum-deep">{PHONE_DISPLAY}</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
        <section className="relative rounded-3xl border-2 border-haldi-deep/50 bg-white p-5 shadow-[0_6px_0_var(--color-haldi-soft)] sm:p-9" aria-labelledby="booking-form-title">
          <h2 id="booking-form-title" className="text-3xl sm:text-4xl">{t.formTitle}</h2>
          <p className="mb-7 mt-2 text-lg text-ink-soft">{t.formSubtitle}</p>
          <Suspense fallback={<BookingForm pujas={pujas} />}>
            <BookingFormFromUrl pujas={pujas} />
          </Suspense>
          <p className="mt-5 text-center text-sm text-ink-soft">
            <Link href="/privacy-policy" className="font-semibold text-kumkum underline underline-offset-4 hover:text-kumkum-deep">
              {t.privacyPolicyLink}
            </Link>
          </p>
        </section>

        <div className="mt-10 flex gap-3 rounded-2xl bg-haldi-soft p-6 text-lg">
          <MapPin size={26} className="mt-1 shrink-0 text-kumkum" aria-hidden="true" />
          <div>
            <p className="font-display text-2xl text-kumkum">{t.practiceLocation}</p>
            <p className="mt-1 text-ink-soft">{t.confirmVenue}</p>
            <Link href={HAWAN_PATH} className="mt-3 inline-block font-semibold text-kumkum underline">{t.hawanDetails}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}