"use client";

import Image from "next/image";
import Link from "../components/LocaleLink";
import { Clock, MapPin } from "lucide-react";
import { HAWAN_PATH, MANDIR_PATH, PHONE_DISPLAY, PHONE_TEL } from "../../lib/site";
import { TEMPLE_TIMINGS, TIMINGS_NOTE } from "../../lib/temple";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import FaqChevron from "../components/FaqChevron";

const SIDDHI_GUIDE = [
  {
    id: "sadhana",
    en: ["What does sadhana mean?", "In devotional traditions, sadhana is a sustained practice. Its form may include prayer, study or mantra recitation under guidance, depending on the tradition and the devotee’s circumstances."],
    hi: ["साधना का क्या अर्थ है?", "भक्ति परंपराओं में साधना नियमित रूप से किया जाने वाला अभ्यास है। परंपरा और साधक की परिस्थितियों के अनुसार इसमें मार्गदर्शन के साथ प्रार्थना, अध्ययन या मंत्र जाप शामिल हो सकते हैं।"],
  },
  {
    id: "hawan",
    en: ["How is Hawan different from daily worship?", "Hawan centres on offerings into a sacred fire. Daily worship can take many forms, including prayer, lighting a lamp and making devotional offerings. Ask the Acharya what is appropriate for your occasion."],
    hi: ["हवन दैनिक पूजा से कैसे अलग है?", "हवन में पवित्र अग्नि में आहुति दी जाती है। दैनिक पूजा में प्रार्थना, दीप जलाना या भक्ति से अर्पण करना शामिल हो सकता है। अपने अवसर के लिए क्या उचित है, यह आचार्य से पूछें।"],
  },
  {
    id: "consultation",
    en: ["What can I ask at the first consultation?", "Share the occasion or intention that brought you here. Ask which ceremony is being proposed, what your family can do to prepare and how participation will work."],
    hi: ["पहले परामर्श में क्या पूछ सकते हैं?", "आचार्य को अपना अवसर या संकल्प बताएं। पूछें कि किस अनुष्ठान का सुझाव है, आपका परिवार क्या तैयारी कर सकता है और आप उसमें कैसे भाग ले सकते हैं।"],
  },
];

export default function AboutContent() {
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
        <div className="space-y-16">
          {/* Temple history, with Maa Baglamukhi's photo beside it */}
          <section className="grid items-start gap-10 md:grid-cols-[1fr_17rem]">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl">{t.aboutHistoryTitle}</h2>
              <div className="toran mt-3 w-32" aria-hidden="true" />
              <p className="mt-5 max-w-[68ch] text-lg leading-[1.8]">{t.aboutHistoryDesc}</p>
            </div>
            <div className="order-1 mx-auto w-full max-w-[15rem] md:order-2">
              <div className="mandir-arch aspect-[4/5]">
                <Image src="/maa-baglamukhi.webp" alt={t.heroImageAlt} width={736} height={874} sizes="15rem" className="h-full w-full object-cover object-[50%_30%]" />
              </div>
            </div>
          </section>

          {/* About the Acharya, with his photo in a portrait frame (shown whole, never cropped) */}
          <section id="acharya" className="grid items-start gap-10 md:grid-cols-[1fr_17rem]">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl">{t.aboutAcharyaTitle}</h2>
              <div className="toran mt-3 w-32" aria-hidden="true" />
              <p className="mt-5 max-w-[68ch] text-lg leading-[1.8]">{t.aboutAcharyaDesc}</p>
              <p className="mt-3 text-ink-soft">{t.confirmVenue}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-kumkum">
                <Link href={HAWAN_PATH} className="underline">{t.hawanDetails}</Link>
                <Link href="/contact" className="underline">{t.navContact}</Link>
                <a href={`tel:${PHONE_TEL}`} className="underline">{PHONE_DISPLAY}</a>
              </div>
            </div>
            <div className="order-1 mx-auto w-full max-w-[15rem] md:order-2">
              {/* Frame shape matches the photo (800×1066, 3:4), so it fills exactly with no cropping */}
              <div className="mandir-square aspect-[800/1066]">
                <Image
                  src="/acharya-aashutosh-joshi.webp"
                  alt={t.acharyaImageAlt}
                  width={800}
                  height={1066}
                  sizes="15rem"
                  className="block h-full w-full object-cover"
                />
              </div>
            </div>
          </section>
        </div>

        <section className="mt-14 rounded-3xl bg-kumkum-deep p-7 text-page sm:p-10">
          <h2 className="flex items-center gap-3 text-3xl text-haldi">
            <Clock size={30} aria-hidden="true" /> {t.timingsTitle}
          </h2>
          <dl className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {TEMPLE_TIMINGS[lang].map((row) => (
              <div key={row.label} className="flex flex-col border-b border-page/15 pb-3">
                <dt className="text-page/80">{row.label}</dt>
                <dd className="text-xl font-semibold text-haldi">{row.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-base text-page/85">{TIMINGS_NOTE[lang]}</p>
          <Link href={MANDIR_PATH} className="mt-4 inline-block font-semibold text-haldi underline">{t.templeCommittee}</Link>
        </section>
        <section className="mt-14">
          <h2 className="text-3xl">{t.aboutGuideTitle}</h2>
          <div className="toran mt-3 w-32" aria-hidden="true" />
          <div className="mt-6 space-y-3">
            {SIDDHI_GUIDE.map((item) => {
              const [question, answer] = item[lang];
              return (
                <details key={item.id} className="group rounded-2xl border-2 border-haldi-deep/40 bg-white open:border-kumkum/40">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-xl font-semibold text-kumkum [&::-webkit-details-marker]:hidden">
                    {question}
                    <FaqChevron />
                  </summary>
                  <p className="max-w-[72ch] px-5 pb-5 text-lg leading-[1.8]">{answer}</p>
                </details>
              );
            })}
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