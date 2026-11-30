import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import JsonLd from "../components/JsonLd";
import { BookingPanel, Breadcrumbs, FaqList, PageHeader, RelatedLinks, SectionTitle, homeLabel } from "./shared";
import { HAWAN_TYPES, hawanTypePath } from "../../lib/hawan-types";
import { localePath, type Lang } from "../../lib/i18n";
import { BLOG_PATH, HAWAN_PATH, MANDIR_PATH } from "../../lib/site";
import { pageMetadata } from "../../lib/site-url";
import { breadcrumb, faqPage, graph, siteGraph, templeNode, webPage } from "../../lib/structured-data";
import { TEMPLE_TIMINGS, TIMINGS_NOTE, TRAVEL } from "../../lib/temple";

const COPY = {
  en: {
    metaTitle: "Baglamukhi Mandir Nalkheda: Timings, History & How to Reach",
    metaDescription: "Maa Baglamukhi Mandir, Nalkheda: darshan and aarti timings, history, festivals, distances from Ujjain and Indore, and how to book a Baglamukhi Hawan during your visit.",
    keywords: ["Baglamukhi Mandir Nalkheda", "Baglamukhi Mata Nalkheda", "Nalkheda temple timings", "Baglamukhi temple Nalkheda history", "Nalkheda Baglamukhi darshan timing"],
    crumb: "Baglamukhi Mandir",
    h1: "Maa Baglamukhi Mandir, Nalkheda",
    intro: "Darshan and aarti timings, history, festivals and how to reach the Maa Baglamukhi temple in Nalkheda, Agar Malwa, Madhya Pradesh. Planning a hawan during your visit? Book it in advance with Acharya Aashutosh Joshi.",
    imageAlt: "Maa Baglamukhi of Nalkheda adorned in yellow",
    timingsTitle: "Darshan and aarti timings",
    historyTitle: "History and significance",
    history: [
      "Maa Baglamukhi Mandir stands in Nalkheda, Agar Malwa district, on the bank of the Lakhundar river (also called Lakshmana), about 98 km from Ujjain. It is regarded as one of the principal Siddh Peeths of Maa Baglamukhi, the eighth of the ten Mahavidyas.",
      "Temple tradition associates the murti with the Pandava era: in the Dwapar Yuga, Lord Krishna is said to have advised the Pandavas to worship Maa Baglamukhi here during their exile. The temple is described as more than 500 years old.",
      "In the sanctum, Maa Baglamukhi is at the centre with Maa Mahalakshmi on her right and Maa Saraswati on her left, all three worshipped in pindi form. Bel, champa, white aak, amla, neem and peepal trees grow together in the temple grounds, and samadhis of saints line the river bank. The cremation grounds around the temple are traditionally cited as a sign that this is a place of sadhana.",
    ],
    festivalsTitle: "Festivals at the mandir",
    festivals: [
      "Chaitra and Sharad Navratri: the busiest days of the year, with extended darshan hours and hawan through the day.",
      "Baglamukhi Jayanti (Vaishakha Shukla Ashtami): the day of Maa Baglamukhi's appearance. In 2027 it falls on Thursday, 13 May.",
      "Gupt Navratri: observed especially by devotees doing Mahavidya sadhana.",
    ],
    reachTitle: "How to reach Nalkheda",
    reachFrom: "From",
    reachDistance: "Distance",
    reachHow: "How to travel",
    tipsTitle: "Tips for your visit",
    tips: [
      "Wear yellow if you can; yellow is dear to Maa Baglamukhi. Yellow flowers, haldi and yellow sweets are common offerings.",
      "Expect large crowds during Navratri, on Jayanti and on weekends. Arrive early for a calmer darshan.",
      "If you want a hawan during your visit, book it before you travel so the date, muhurat and venue are confirmed.",
    ],
    hawanTitle: "Hawan in Nalkheda",
    hawanDesc: "Many devotees perform a Baglamukhi Hawan when they come for darshan. Acharya Aashutosh Joshi conducts these forms of hawan in Nalkheda:",
    noteTitle: "About this guide",
    note: "This guide is written by the practice of Acharya Aashutosh Joshi for devotees visiting Nalkheda. The temple itself is managed by its own management committee, which runs its own bookings.",
    address: "Address",
    addressText: "Maa Baglamukhi Mandir, Chapiheda Road, Nalkheda, Agar Malwa District, Madhya Pradesh 465445",
    faqsTitle: "Frequently asked questions",
    faqs: [
      ["What are the darshan timings of Baglamukhi Mandir, Nalkheda?", "Darshan is usually from 6:00 AM to 9:00 PM. Mangla Aarti is at 6:00 AM and Sandhya Aarti at 7:00 PM. During Navratri and festivals darshan continues until about 11:00 PM."],
      ["Where is Baglamukhi Mandir Nalkheda?", "In Nalkheda town, Agar Malwa district, Madhya Pradesh, on the bank of the Lakhundar river. It is about 98 km from Ujjain, 156 km from Indore and 58 km from Shajapur railway station."],
      ["Which is the nearest railway station to Nalkheda?", "Shajapur, about 58 km away. Ujjain (98 km) is the larger junction with more trains."],
      ["Which is the nearest airport to Nalkheda?", "Devi Ahilya Bai Holkar Airport, Indore, about 156 km away."],
      ["Can I do a hawan at Nalkheda on the day of my visit?", "Yes, if it is arranged in advance. Contact Acharya Aashutosh Joshi with your travel date so he can confirm the muhurat and venue."],
      ["Why is Nalkheda Baglamukhi temple famous?", "It is regarded as a Siddh Peeth of Maa Baglamukhi, associated with the Pandava era, where Maa Baglamukhi is worshipped with Maa Mahalakshmi and Maa Saraswati. Devotees come especially for hawan and sadhana."],
    ] as [string, string][],
    book: "Book a hawan for your visit",
    related: "More for your visit",
  },
  hi: {
    metaTitle: "नलखेड़ा बगलामुखी मंदिर: दर्शन समय, इतिहास और कैसे पहुँचें",
    metaDescription: "नलखेड़ा का माँ बगलामुखी मंदिर: दर्शन व आरती का समय, इतिहास, पर्व, उज्जैन और इंदौर से दूरी, और यात्रा के दौरान बगलामुखी हवन की बुकिंग।",
    keywords: ["बगलामुखी मंदिर नलखेड़ा", "बगलामुखी माता नलखेड़ा", "नलखेड़ा मंदिर दर्शन समय", "नलखेड़ा बगलामुखी मंदिर इतिहास"],
    crumb: "बगलामुखी मंदिर",
    h1: "माँ बगलामुखी मंदिर, नलखेड़ा",
    intro: "आगर मालवा, मध्य प्रदेश के नलखेड़ा स्थित माँ बगलामुखी मंदिर के दर्शन व आरती का समय, इतिहास, पर्व और पहुँचने की जानकारी। यात्रा के दौरान हवन कराना है? आचार्य आशुतोष जोशी से पहले से बुक करें।",
    imageAlt: "पीले श्रृंगार में नलखेड़ा की माँ बगलामुखी",
    timingsTitle: "दर्शन और आरती का समय",
    historyTitle: "इतिहास और महत्व",
    history: [
      "माँ बगलामुखी मंदिर आगर मालवा जिले के नलखेड़ा में लखुंदर नदी (जिसे लक्ष्मणा भी कहते हैं) के तट पर, उज्जैन से लगभग 98 किमी दूर स्थित है। इसे दस महाविद्याओं में आठवीं माँ बगलामुखी के प्रमुख सिद्ध पीठों में माना जाता है।",
      "मंदिर की परंपरा के अनुसार प्रतिमा पांडव काल से जुड़ी है: द्वापर युग में वनवास के समय भगवान श्रीकृष्ण ने पांडवों को यहाँ माँ बगलामुखी की उपासना की सलाह दी थी। मंदिर को 500 वर्ष से अधिक पुराना बताया जाता है।",
      "गर्भगृह में मध्य में माँ बगलामुखी, दाईं ओर माँ महालक्ष्मी और बाईं ओर माँ सरस्वती विराजमान हैं; तीनों की पूजा पिंडी रूप में होती है। मंदिर परिसर में बेल, चंपा, सफेद आक, आंवला, नीम और पीपल के वृक्ष एक साथ हैं और नदी तट पर संतों की समाधियाँ हैं। मंदिर के चारों ओर श्मशान होना परंपरा से इसे साधना स्थल होने का प्रमाण माना जाता है।",
    ],
    festivalsTitle: "मंदिर के प्रमुख पर्व",
    festivals: [
      "चैत्र और शारदीय नवरात्रि: वर्ष के सबसे व्यस्त दिन, दर्शन का समय बढ़ जाता है और दिन भर हवन होते हैं।",
      "बगलामुखी जयंती (वैशाख शुक्ल अष्टमी): माँ बगलामुखी के प्राकट्य का दिन। 2027 में यह गुरुवार, 13 मई को है।",
      "गुप्त नवरात्रि: विशेष रूप से महाविद्या साधना करने वाले भक्त मनाते हैं।",
    ],
    reachTitle: "नलखेड़ा कैसे पहुँचें",
    reachFrom: "कहाँ से",
    reachDistance: "दूरी",
    reachHow: "कैसे जाएं",
    tipsTitle: "दर्शन के लिए सुझाव",
    tips: [
      "संभव हो तो पीले वस्त्र पहनें; पीला रंग माँ बगलामुखी को प्रिय है। पीले फूल, हल्दी और पीली मिठाई प्रचलित भेंट हैं।",
      "नवरात्रि, जयंती और सप्ताहांत पर भारी भीड़ रहती है। शांत दर्शन के लिए जल्दी पहुँचें।",
      "यात्रा के दौरान हवन कराना हो तो पहले से बुक करें ताकि तारीख, मुहूर्त और स्थान तय हो जाए।",
    ],
    hawanTitle: "नलखेड़ा में हवन",
    hawanDesc: "कई भक्त दर्शन के साथ बगलामुखी हवन भी कराते हैं। आचार्य आशुतोष जोशी नलखेड़ा में ये हवन कराते हैं:",
    noteTitle: "इस जानकारी के बारे में",
    note: "यह जानकारी आचार्य आशुतोष जोशी की ओर से नलखेड़ा आने वाले भक्तों के लिए लिखी गई है। मंदिर का संचालन उसकी अपनी प्रबंध समिति करती है, जिसकी बुकिंग अलग होती है।",
    address: "पता",
    addressText: "माँ बगलामुखी मंदिर, चापीहेड़ा रोड, नलखेड़ा, आगर मालवा जिला, मध्य प्रदेश 465445",
    faqsTitle: "अक्सर पूछे जाने वाले प्रश्न",
    faqs: [
      ["नलखेड़ा बगलामुखी मंदिर में दर्शन का समय क्या है?", "दर्शन प्रायः सुबह 6:00 से रात 9:00 बजे तक होते हैं। मंगला आरती सुबह 6:00 और संध्या आरती शाम 7:00 बजे होती है। नवरात्रि और पर्वों पर दर्शन रात लगभग 11:00 बजे तक होते हैं।"],
      ["नलखेड़ा बगलामुखी मंदिर कहाँ है?", "मध्य प्रदेश के आगर मालवा जिले के नलखेड़ा नगर में लखुंदर नदी के तट पर। उज्जैन से लगभग 98 किमी, इंदौर से 156 किमी और शाजापुर रेलवे स्टेशन से 58 किमी।"],
      ["नलखेड़ा का निकटतम रेलवे स्टेशन कौन सा है?", "शाजापुर, लगभग 58 किमी दूर। अधिक ट्रेनों के लिए उज्जैन (98 किमी) बड़ा जंक्शन है।"],
      ["नलखेड़ा का निकटतम हवाई अड्डा कौन सा है?", "देवी अहिल्या बाई होलकर एयरपोर्ट, इंदौर, लगभग 156 किमी दूर।"],
      ["क्या यात्रा वाले दिन ही नलखेड़ा में हवन हो सकता है?", "हाँ, यदि पहले से व्यवस्था हो। यात्रा की तारीख के साथ आचार्य आशुतोष जोशी से संपर्क करें ताकि वे मुहूर्त और स्थान तय कर सकें।"],
      ["नलखेड़ा बगलामुखी मंदिर क्यों प्रसिद्ध है?", "यह माँ बगलामुखी का सिद्ध पीठ माना जाता है, जो पांडव काल से जुड़ा है और जहाँ माँ बगलामुखी, माँ महालक्ष्मी और माँ सरस्वती के साथ पूजी जाती हैं। भक्त विशेष रूप से हवन और साधना के लिए आते हैं।"],
    ] as [string, string][],
    book: "यात्रा के लिए हवन बुक करें",
    related: "यात्रा के लिए और जानकारी",
  },
};

export function mandirMetadata(lang: Lang) {
  const copy = COPY[lang];
  return pageMetadata({ path: MANDIR_PATH, lang, title: copy.metaTitle, description: copy.metaDescription, keywords: copy.keywords });
}

export default function MandirView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const timings = TEMPLE_TIMINGS[lang];
  const travel = TRAVEL[lang];

  const jsonLd = graph(
    ...siteGraph(lang),
    webPage({ path: MANDIR_PATH, lang, name: copy.metaTitle, description: copy.metaDescription }),
    templeNode(lang),
    faqPage(copy.faqs, MANDIR_PATH, lang),
    breadcrumb([{ name: homeLabel(lang), path: "/" }, { name: copy.crumb, path: MANDIR_PATH }], lang),
  );

  return (
    <div>
      <JsonLd data={jsonLd} />
      <PageHeader>
        <Breadcrumbs lang={lang} items={[{ name: homeLabel(lang), path: "/" }, { name: copy.crumb }]} />
        <div className="mt-4 grid items-center gap-10 sm:mt-8 md:grid-cols-[1fr_16rem] lg:grid-cols-[1fr_18rem]">
          <div>
            <h1 className="text-3xl text-kumkum-deep sm:text-5xl">{copy.h1}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink sm:text-xl">{copy.intro}</p>
          </div>
          <div className="mx-auto w-full max-w-[15rem]">
            <div className="mandir-arch aspect-[4/5]">
              <Image src="/maa-baglamukhi.webp" alt={copy.imageAlt} width={736} height={874} loading="eager" fetchPriority="high" sizes="15rem" className="h-full w-full object-cover object-[50%_30%]" />
            </div>
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <section id="timings" className="rounded-3xl bg-kumkum-deep p-7 text-page sm:p-10">
          <h2 className="flex items-center gap-3 text-3xl text-haldi">
            <Clock size={30} aria-hidden="true" /> {copy.timingsTitle}
          </h2>
          <dl className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {timings.map((row) => (
              <div key={row.label} className="flex flex-col border-b border-page/15 pb-3">
                <dt className="text-page/80">{row.label}</dt>
                <dd className="text-xl font-semibold text-haldi">{row.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-base text-page/85">{TIMINGS_NOTE[lang]}</p>
        </section>

        <section className="mt-14">
          <SectionTitle>{copy.historyTitle}</SectionTitle>
          {copy.history.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[72ch] text-lg leading-[1.8]">{paragraph}</p>
          ))}
        </section>

        <section className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-haldi-soft p-6 sm:p-9">
            <h2 className="text-3xl">{copy.festivalsTitle}</h2>
            <ul className="mt-4 list-disc space-y-3 ps-6 text-lg text-ink-soft">
              {copy.festivals.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl bg-haldi-soft p-6 sm:p-9">
            <h2 className="text-3xl">{copy.tipsTitle}</h2>
            <ul className="mt-4 list-disc space-y-3 ps-6 text-lg text-ink-soft">
              {copy.tips.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section id="how-to-reach" className="mt-14">
          <SectionTitle>{copy.reachTitle}</SectionTitle>
          <div className="mt-6 overflow-x-auto rounded-2xl border-2 border-haldi-deep/35 bg-white">
            <table className="w-full min-w-[36rem] text-left text-lg">
              <thead className="bg-haldi-soft text-kumkum">
                <tr>
                  <th scope="col" className="px-5 py-3">{copy.reachFrom}</th>
                  <th scope="col" className="px-5 py-3">{copy.reachDistance}</th>
                  <th scope="col" className="px-5 py-3">{copy.reachHow}</th>
                </tr>
              </thead>
              <tbody>
                {travel.map((row) => (
                  <tr key={row.from} className="border-t border-haldi-deep/25 align-top">
                    <th scope="row" className="px-5 py-3 font-semibold">{row.from}</th>
                    <td className="whitespace-nowrap px-5 py-3">{row.distance}</td>
                    <td className="px-5 py-3 text-ink-soft">{row.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14">
          <SectionTitle>{copy.hawanTitle}</SectionTitle>
          <p className="mt-5 max-w-[72ch] text-lg leading-[1.8]">{copy.hawanDesc}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HAWAN_TYPES.map((type) => (
              <li key={type.slug}>
                <Link href={localePath(hawanTypePath(type.slug), lang)} className="block rounded-xl border-2 border-haldi-deep/35 bg-white px-5 py-4 text-xl font-semibold text-kumkum hover:border-kumkum/50">
                  {type[lang].name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-3xl">{copy.faqsTitle}</h2>
          <FaqList faqs={copy.faqs} />
        </section>

        <section className="mt-12 flex gap-3 rounded-2xl bg-haldi-soft p-6 text-lg">
          <MapPin size={26} className="mt-1 shrink-0 text-kumkum" aria-hidden="true" />
          <div>
            <h2 className="text-2xl">{copy.address}</h2>
            <p className="mt-1 text-ink-soft">{copy.addressText}</p>
            <p className="mt-3 text-base text-ink-soft"><strong>{copy.noteTitle}:</strong> {copy.note}</p>
          </div>
        </section>

        <BookingPanel lang={lang} title={copy.book} bookHref="/contact?puja=hawan" bookLabel={copy.book} />

        <RelatedLinks
          lang={lang}
          title={copy.related}
          links={[
            { href: HAWAN_PATH, label: lang === "hi" ? "नलखेड़ा में बगलामुखी हवन" : "Baglamukhi Hawan in Nalkheda" },
            { href: `${BLOG_PATH}/how-to-reach-nalkheda-baglamukhi-mandir`, label: lang === "hi" ? "नलखेड़ा कैसे पहुँचें: पूरी जानकारी" : "How to reach Nalkheda: full guide" },
            { href: "/aaj-ke-darshan", label: lang === "hi" ? "आज के दर्शन" : "Today's darshan" },
            { href: "/about", label: lang === "hi" ? "आचार्य आशुतोष जोशी के बारे में" : "About Acharya Aashutosh Joshi" },
          ]}
        />
      </div>
    </div>
  );
}
