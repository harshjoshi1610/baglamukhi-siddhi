"use client";

import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";


// Baglamukhi Siddhi guide (SEO content, English). Pandit Ji should review the wording.
const SIDDHI_GUIDE: { q: string; a: string }[] = [
  {
    "q": "What is Baglamukhi Siddhi?",
    "a": "Baglamukhi Siddhi is a powerful spiritual practice dedicated to Maa Baglamukhi, the eighth goddess of the Dasa Mahavidya in Hindu tantric tradition. The word Siddhi denotes a supernatural power or spiritual attainment obtained through rigorous sadhana. Devotees undertake Baglamukhi Siddhi to gain control over enemies, win court cases, remove obstacles, and achieve victory in all endeavors. The practice is especially potent for those facing litigation, political opposition, or personal adversaries."
  },
  {
    "q": "Baglamukhi Siddhi Mantra",
    "a": "The core of Baglamukhi Siddhi lies in the mantra dedicated to Maa Baglamukhi. The most widely recited Baglamukhi Siddhi mantra is: \"Om Hleem Baglamukhi Sarvavighna Vashyam Kuru Kuru Swaha\". This mantra is chanted with full concentration and devotion to invoke the goddess's protective energy. Reciting the mantra 108 times daily, or performing a 1 lakh (100,000) japa during a specific sadhana period, is considered highly effective for manifesting desired results."
  },
  {
    "q": "Baglamukhi Siddhi Pooja",
    "a": "Performing Baglamukhi Siddhi pooja involves elaborate rituals conducted by experienced acharyas. The pooja typically begins with sankalpa, invoking the deity and stating the devotee's intention. Offerings of yellow flowers, bananas, gram dal, and honey are made to the goddess, as these are her preferred items. The homam (fire ritual) is performed with specific herbs and ghee, accompanied by the chanting of the Baglamukhi mantra. The pooja is known to nullify the effects of black magic, cure chronic ailments, and bring swift resolution to pending legal matters."
  },
  {
    "q": "Baglamukhi Siddhi Sadhana",
    "a": "Baglamukhi Siddhi sadhana is a disciplined spiritual practice undertaken under the guidance of a qualified guru. The sadhana may span 40 days, 108 days, or longer, depending on the seeker's goal. During this period, the practitioner rises early, performs morning ablutions, and chants the mantra a prescribed number of times. Meditation on the goddess's form, visualized as golden-complexioned with a dark complexion, enhances the sadhana's potency. The practitioner also observes celibacy, satvic diet, and refrains from negative thoughts or actions. For those wondering how to get Baglamukhi Siddhi, the traditional path involves seeking initiation from an authentic Acharya at a Maa Baglamukhi Peeth."
  },
  {
    "q": "Maa Baglamukhi Siddhi Peeth Mandir",
    "a": "Maa Baglamukhi Siddhi peeth mandirs, such as the one in Nalkheda, serve as spiritual hubs where the goddess's energy is especially potent. These temples follow strict Vedic protocols for conducting Hawan, pooja, and sadhana. The serene environment, coupled with the rhythmic chanting and the aroma of ghee and incense, creates an atmosphere conducive to deep spiritual absorption. Regular visitors often experience gradual transformation in their personal and professional lives."
  },
  {
    "q": "How to Get Baglamukhi Siddhi?",
    "a": "Baglamukhi Siddhi kaise kare is a common question among new seekers. The first step is to research and connect with a reputable Acharya who has lineage in the Baglamukhi Vidya. After establishing guru-shishya relationship, the practitioner receives the mantra and guidelines for sadhana. Consistent practice, faith, and adherence to the prescribed rituals are essential for attaining siddhi. Many also opt for a single powerful Hawan performed by the Acharya on their behalf, which yields significant results. The Baglamukhi Siddhi puja can be performed for specific purposes such as removing enemies, winning court cases, achieving business growth, or resolving family disputes."
  }
];

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      <header className="bg-haldi-muted">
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


        <section className="mt-14">
          <h2 className="text-3xl">Baglamukhi Siddhi: Vidya and Sadhana</h2>
          <div className="toran mt-3 w-32" aria-hidden="true" />
          <div className="mt-6 space-y-3">
            {SIDDHI_GUIDE.map((item) => (
              <details key={item.q} lang="en" className="group rounded-2xl border-2 border-haldi-deep/40 bg-white open:border-kumkum/40">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-xl font-semibold text-kumkum [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-haldi-soft text-kumkum transition-transform group-open:rotate-180">⌄</span>
                </summary>
                <p className="max-w-[72ch] px-5 pb-5 text-lg leading-[1.8]">{item.a}</p>
              </details>
            ))}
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