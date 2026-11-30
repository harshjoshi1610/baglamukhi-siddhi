"use client";

import Image from "next/image";
import Link from "next/link";
import { HAWAN_BOOKING_PATH, PHONE_DISPLAY, PHONE_TEL, TEMPLE_COMMITTEE_URL } from "../../lib/site";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import FaqChevron from "../components/FaqChevron";

const content = {
  en: {
    title: "Maa Baglamukhi Hawan in Nalkheda",
    heroAlt: "Devotees offering ahuti into the sacred fire during a Maa Baglamukhi Hawan in Nalkheda",
    intro: "Enquire with Acharya Aashutosh Joshi about a devotional fire ritual dedicated to Maa Baglamukhi, and discuss arrangements for attending in Nalkheda or taking part remotely.",
    book: "Enquire about Hawan",
    ritual: [
      ["What is Baglamukhi Hawan?", "A Hawan, also spelled Havan, is a fire offering. In worship of Maa Baglamukhi, devotees bring a sankalp, or devotional intention, and the officiating practitioner makes offerings into the sacred fire while reciting mantras."],
      ["Why devotees request it", "Maa Baglamukhi is revered in the Mahavidya tradition. Devotees may request a Hawan as an act of worship, gratitude, or prayer for steadiness and protection during a difficult time. The focus of the ceremony is the act of worship and the devotee’s intention."],
      ["What happens during the ritual?", "The ceremony may include the opening worship, the sankalp, mantra recitation and offerings, followed by closing prayers. Ask the Acharya when your family should arrive, what you will be invited to do, and whether you need to bring anything for the agreed ceremony."],
    ],
    practicalTitle: "Plan your Hawan",
    practical: [
      ["Who conducts it and where?", "Acharya Aashutosh Joshi handles enquiries for his independent practice in Nalkheda, Agar Malwa, Madhya Pradesh. Confirm who will officiate, the exact ceremony venue and the meeting point before travelling. The temple committee handles its own bookings separately."],
      ["In person or online", "Tell the Acharya whether you plan to attend in Nalkheda or wish to enquire about remote participation. For an online Hawan, ask which part of the ceremony you can join, how the sankalp will be arranged, and whether prasad collection or dispatch is available for your location."],
      ["What is included and how is dakshina decided?", "Ask for the dakshina and the inclusions for your specific arrangement before confirming. Check who provides the samagri, which ritual elements are included, and whether any optional arrangements or prasad dispatch carry a separate charge."],
    ],
    howTitle: "How to enquire and confirm",
    steps: [
      "Open the enquiry form with Hawan selected. Add your name, mobile number and preferred date if you have one.",
      "Send the prefilled WhatsApp message, or call the Acharya to discuss the ritual and attendance arrangements.",
      "Confirm availability, the venue or remote arrangements, and the agreed dakshina directly before making travel plans.",
    ],
    faqs: [
      ["How long should I allow?", "Ask how much time to set aside for your specific ceremony, including arrival and preparation. The schedule depends on the arrangement you confirm."],
      ["What if I don’t know my gotra?", "Mention this when you speak with the Acharya. He can tell you which details are needed for the sankalp and how to proceed."],
      ["Does the enquiry reserve my date?", "The form starts an enquiry. Arrange the date directly with the Acharya and wait for confirmation before travelling."],
      ["Can I enquire about Maha Hawan or Anushthan?", "Yes, you can ask whether a larger or longer observance is suitable and available. Confirm the scope, participants and arrangements before deciding."],
    ],
  },
  hi: {
    title: "नलखेड़ा में माँ बगलामुखी हवन",
    heroAlt: "नलखेड़ा में माँ बगलामुखी हवन के दौरान पवित्र अग्नि में आहुति देते भक्त",
    intro: "माँ बगलामुखी को समर्पित हवन के लिए आचार्य आशुतोष जोशी से संपर्क करें। नलखेड़ा में उपस्थित होने या दूर से जुड़ने की व्यवस्था के बारे में उनसे पूछें।",
    book: "हवन के लिए पूछताछ करें",
    ritual: [
      ["बगलामुखी हवन क्या है?", "हवन में पवित्र अग्नि में आहुति दी जाती है। माँ बगलामुखी की उपासना में यजमान अपनी प्रार्थना का संकल्प लेते हैं और आचार्य मंत्रोच्चार के साथ अग्नि में आहुति देते हैं।"],
      ["भक्त हवन क्यों कराते हैं?", "माँ बगलामुखी महाविद्या परंपरा में पूजनीय हैं। भक्त उपासना, कृतज्ञता या कठिन समय में धैर्य और संरक्षण की प्रार्थना के लिए हवन कराते हैं। इसका केंद्र श्रद्धा और यजमान का संकल्प है।"],
      ["अनुष्ठान में क्या होता है?", "अनुष्ठान में प्रारंभिक पूजन, संकल्प, मंत्रोच्चार, आहुति और समापन प्रार्थना हो सकती है। आचार्य से पूछें कि परिवार को कब आना है, कैसे भाग लेना है और क्या साथ लाना है।"],
    ],
    practicalTitle: "हवन की तैयारी और व्यवस्था",
    practical: [
      ["कौन कराते हैं और हवन कहाँ होता है?", "आचार्य आशुतोष जोशी नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश में अपनी स्वतंत्र सेवा की पूछताछ संभालते हैं। यात्रा से पहले हवन कराने वाले आचार्य, अनुष्ठान स्थल और मिलने की जगह की पुष्टि करें। मंदिर समिति की बुकिंग अलग है।"],
      ["स्वयं उपस्थित हों या ऑनलाइन जुड़ें", "आचार्य को बताएं कि आप नलखेड़ा आएंगे या दूर से जुड़ना चाहते हैं। ऑनलाइन हवन के लिए पूछें कि आप किस भाग में जुड़ सकेंगे, संकल्प कैसे होगा और आपके स्थान के लिए प्रसाद की व्यवस्था उपलब्ध है या नहीं।"],
      ["क्या शामिल है और दक्षिणा कैसे तय होती है?", "पुष्टि से पहले अपने अनुष्ठान की दक्षिणा और उसमें शामिल व्यवस्थाओं के बारे में पूछें। पता करें कि सामग्री कौन देगा, कौन से पूजा क्रम शामिल हैं और प्रसाद प्रेषण या अन्य व्यवस्था का अलग शुल्क है या नहीं।"],
    ],
    howTitle: "पूछताछ और पुष्टि कैसे करें",
    steps: [
      "हवन वाला पूछताछ फॉर्म खोलें। अपना नाम, मोबाइल नंबर और यदि तय हो तो पसंद की तारीख लिखें।",
      "व्हाट्सऐप में तैयार संदेश भेजें या अनुष्ठान और भागीदारी की व्यवस्था के लिए आचार्य को फोन करें।",
      "यात्रा तय करने से पहले तारीख, स्थान या ऑनलाइन व्यवस्था और सहमत दक्षिणा की पुष्टि करें।",
    ],
    faqs: [
      ["कितना समय रखना चाहिए?", "अपने अनुष्ठान के लिए आगमन और तैयारी सहित कितना समय रखना है, आचार्य से पूछें। समय तय व्यवस्था पर निर्भर करता है।"],
      ["यदि गोत्र पता न हो तो क्या करें?", "आचार्य से बात करते समय यह बताएं। वे बताएंगे कि संकल्प के लिए कौन सी जानकारी चाहिए और कैसे आगे बढ़ें।"],
      ["क्या पूछताछ भेजने से तारीख तय हो जाती है?", "फॉर्म से पूछताछ शुरू होती है। यात्रा तय करने से पहले सीधे आचार्य से तारीख की पुष्टि लें।"],
      ["क्या महाहवन या अनुष्ठान के लिए पूछ सकते हैं?", "हाँ, बड़े या अधिक समय वाले अनुष्ठान की उपलब्धता और उपयुक्तता के बारे में पूछ सकते हैं। निर्णय से पहले उसका स्वरूप और व्यवस्था समझ लें।"],
    ],
  },
};

export default function HawanContent() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const copy = content[lang];

  return (
    <div>
      <header className="bg-haldi-muted">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-4 sm:px-8 sm:pt-6">
          <nav aria-label={lang === "hi" ? "पृष्ठ क्रम" : "Breadcrumb"} className="text-base text-ink-soft">
            <Link href="/" className="underline">{t.navHome}</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page">{t.navHawan}</span>
          </nav>
          <div className="mt-4 grid items-center gap-10 sm:mt-8 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_22rem]">
            <div>
              <h1 className="text-3xl text-kumkum-deep sm:text-5xl lg:text-6xl">{copy.title}</h1>
              <p className="mt-3 max-w-2xl text-lg text-ink sm:mt-5 sm:text-xl">{copy.intro}</p>
              <Link href={HAWAN_BOOKING_PATH} className="mt-4 inline-flex min-h-14 items-center rounded-full bg-kumkum px-7 font-bold text-page hover:bg-kumkum-deep sm:mt-7">
                {copy.book}
              </Link>
            </div>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-56 overflow-hidden rounded-lg shadow-[0_10px_30px_-12px_rgba(90,20,20,0.45)] md:max-w-none">
              <Image src="/baglamukhi-hawan-ritual.webp" alt={copy.heroAlt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 22rem, (min-width: 768px) 18rem, 14rem" className="object-cover" />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {copy.ritual.map(([title, body]) => (
            <section key={title} className="rounded-2xl border-2 border-haldi-deep/35 bg-white p-6">
              <h2 className="text-2xl">{title}</h2>
              <p className="mt-3 text-ink-soft">{body}</p>
            </section>
          ))}
        </div>
        <section className="mt-12 rounded-3xl bg-haldi-soft p-6 sm:p-9">
          <h2 className="text-3xl sm:text-4xl">{copy.practicalTitle}</h2>
          <div className="mt-6 grid gap-7 lg:grid-cols-3">
            {copy.practical.map(([title, body]) => (
              <div key={title}>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-2 text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
          <a href={TEMPLE_COMMITTEE_URL} className="mt-5 inline-block font-semibold text-kumkum underline">{t.templeCommittee}</a>
        </section>
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-3xl">{copy.howTitle}</h2>
          <ol className="mt-4 list-decimal space-y-3 ps-6 text-ink-soft">
            {copy.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-3xl">{lang === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently asked questions"}</h2>
          <div className="mt-5 space-y-3">
            {copy.faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-xl border-2 border-haldi-deep/35 bg-white open:border-kumkum/40">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold text-kumkum [&::-webkit-details-marker]:hidden">
                  <span>{question}</span>
                  <FaqChevron />
                </summary>
                <p className="px-4 pb-4 text-ink-soft">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="mt-12 rounded-3xl bg-kumkum-deep p-6 text-center sm:p-9">
          <h2 className="text-3xl text-haldi">{copy.book}</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href={HAWAN_BOOKING_PATH} className="inline-flex min-h-12 items-center rounded-full bg-haldi px-6 font-bold text-ink hover:bg-page">{copy.book}</Link>
            <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-12 items-center rounded-full border-2 border-page px-6 font-bold text-page hover:bg-page hover:text-kumkum-deep">{PHONE_DISPLAY}</a>
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-page">
            <li><Link href="/about#acharya" className="underline">{t.aboutAcharyaTitle}</Link></li>
            <li><Link href="/reviews" className="underline">{t.navReviews}</Link></li>
            <li><Link href="/gallery" className="underline">{t.navGallery}</Link></li>
            <li><Link href="/contact" className="underline">{t.navContact}</Link></li>
          </ul>
        </section>
      </div>
    </div>
  );
}