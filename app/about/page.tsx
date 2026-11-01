"use client";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-6 text-center">{t.aboutTitle}</h1>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">{t.aboutHistoryTitle}</h2>
        <p className="text-sm leading-relaxed opacity-90">{t.aboutHistoryDesc}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">{t.aboutAcharyaTitle}</h2>
        <p className="text-sm leading-relaxed opacity-90">{t.aboutAcharyaDesc}</p>
      </div>

      <div className="bg-[var(--color-cream)] rounded-lg border border-[var(--color-gold)]/30 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-4">{t.timingsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-[var(--color-maroon)] mb-2">{t.winterTitle}</h3>
            <p>{t.morningAarti}</p>
            <p>{t.templeOpens}</p>
            <p>{t.eveningAartiWinter}</p>
            <p>{t.templeClosesWinter}</p>
          </div>
          <div>
            <h3 className="font-semibold text-[var(--color-maroon)] mb-2">{t.summerTitle}</h3>
            <p>{t.morningAarti}</p>
            <p>{t.templeOpens}</p>
            <p>{t.eveningAartiSummer}</p>
            <p>{t.templeClosesSummer}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-4">
          Baglamukhi Siddhi: Vidya and Sadhana
        </h2>

        <div className="space-y-4">
          <details>
            <summary className="cursor-pointer text-lg font-medium text-[var(--color-maroon)]">
              What is Baglamukhi Siddhi?
            </summary>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Baglamukhi Siddhi is a powerful spiritual practice dedicated to Maa Baglamukhi, the eighth goddess of the Dasa Mahavidya in Hindu tantric tradition. The word Siddhi denotes a supernatural power or spiritual attainment obtained through rigorous sadhana. Devotees undertake Baglamukhi Siddhi to gain control over enemies, win court cases, remove obstacles, and achieve victory in all endeavors. The practice is especially potent for those facing litigation, political opposition, or personal adversaries.
            </p>
          </details>

          <details>
            <summary className="cursor-pointer text-lg font-medium text-[var(--color-maroon)]">
              Baglamukhi Siddhi Mantra
            </summary>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              The core of Baglamukhi Siddhi lies in the mantra dedicated to Maa Baglamukhi. The most widely recited Baglamukhi Siddhi mantra is: &quot;Om Hleem Baglamukhi Sarvavighna Vashyam Kuru Kuru Swaha&quot;. This mantra is chanted with full concentration and devotion to invoke the goddess&apos;s protective energy. Reciting the mantra 108 times daily, or performing a 1 lakh (100,000) japa during a specific sadhana period, is considered highly effective for manifesting desired results.
            </p>
          </details>

          <details>
            <summary className="cursor-pointer text-lg font-medium text-[var(--color-maroon)]">
              Baglamukhi Siddhi Pooja
            </summary>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Performing Baglamukhi Siddhi pooja involves elaborate rituals conducted by experienced acharyas. The pooja typically begins with sankalpa, invoking the deity and stating the devotee&apos;s intention. Offerings of yellow flowers, bananas, gram dal, and honey are made to the goddess, as these are her preferred items. The homam (fire ritual) is performed with specific herbs and ghee, accompanied by the chanting of the Baglamukhi mantra. The pooja is known to nullify the effects of black magic, cure chronic ailments, and bring swift resolution to pending legal matters.
            </p>
          </details>

          <details>
            <summary className="cursor-pointer text-lg font-medium text-[var(--color-maroon)]">
              Baglamukhi Siddhi Sadhana
            </summary>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Baglamukhi Siddhi sadhana is a disciplined spiritual practice undertaken under the guidance of a qualified guru. The sadhana may span 40 days, 108 days, or longer, depending on the seeker&apos;s goal. During this period, the practitioner rises early, performs morning ablutions, and chants the mantra a prescribed number of times. Meditation on the goddess&apos;s form, visualized as golden-complexioned with a dark complexion, enhances the sadhana&apos;s potency. The practitioner also observes celibacy, satvic diet, and refrains from negative thoughts or actions. For those wondering how to get Baglamukhi Siddhi, the traditional path involves seeking initiation from an authentic Acharya at a Maa Baglamukhi Peeth.
            </p>
          </details>

          <details>
            <summary className="cursor-pointer text-lg font-medium text-[var(--color-maroon)]">
              Maa Baglamukhi Siddhi Peeth Mandir
            </summary>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Maa Baglamukhi Siddhi peeth mandirs, such as the one in Nalkheda, serve as spiritual hubs where the goddess&apos;s energy is especially potent. These temples follow strict Vedic protocols for conducting Hawan, pooja, and sadhana. The serene environment, coupled with the rhythmic chanting and the aroma of ghee and incense, creates an atmosphere conducive to deep spiritual absorption. Regular visitors often experience gradual transformation in their personal and professional lives.
            </p>
          </details>

          <details>
            <summary className="cursor-pointer text-lg font-medium text-[var(--color-maroon)]">
              How to Get Baglamukhi Siddhi?
            </summary>
            <p className="mt-2 text-sm leading-relaxed opacity-90">
              Baglamukhi Siddhi kaise kare is a common question among new seekers. The first step is to research and connect with a reputable Acharya who has lineage in the Baglamukhi Vidya. After establishing guru-shishya relationship, the practitioner receives the mantra and guidelines for sadhana. Consistent practice, faith, and adherence to the prescribed rituals are essential for attaining siddhi. Many also opt for a single powerful Hawan performed by the Acharya on their behalf, which yields significant results. The Baglamukhi Siddhi puja can be performed for specific purposes such as removing enemies, winning court cases, achieving business growth, or resolving family disputes.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
