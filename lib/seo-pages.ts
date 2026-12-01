// Search titles and descriptions for the main pages, in English and Hindi.
// Titles lead with the words people actually search for
// ("Baglamukhi Hawan Nalkheda", "बगलामुखी हवन नलखेड़ा") and stay near 60 characters.

import type { Metadata } from "next";
import type { Lang } from "./i18n";
import { pageMetadata } from "./site-url";

type SeoText = { title: string; description: string; keywords?: string[] };

const CORE_KEYWORDS_EN = [
  "Baglamukhi Hawan Nalkheda",
  "Baglamukhi Hawan",
  "Maa Baglamukhi Mandir Nalkheda",
  "Baglamukhi Mata Nalkheda",
  "Baglamukhi Puja Nalkheda",
  "Maa Pitambara Nalkheda",
  "Pitambara Devi",
  "Acharya Aashutosh Joshi",
];
const CORE_KEYWORDS_HI = [
  "बगलामुखी हवन नलखेड़ा",
  "माँ बगलामुखी हवन",
  "बगलामुखी मंदिर नलखेड़ा",
  "बगलामुखी माता नलखेड़ा",
  "माँ पीताम्बरा नलखेड़ा",
  "पीताम्बरा देवी",
  "आचार्य आशुतोष जोशी",
];

export const PAGE_SEO: Record<string, Record<Lang, SeoText>> = {
  "/": {
    en: {
      title: "Baglamukhi Hawan in Nalkheda | Acharya Aashutosh Joshi",
      description: "Book Maa Baglamukhi (Maa Pitambara) Hawan, Puja and Anushthan in Nalkheda with Acharya Aashutosh Joshi. Attend in person or online.",
      keywords: CORE_KEYWORDS_EN,
    },
    hi: {
      title: "नलखेड़ा में बगलामुखी हवन | आचार्य आशुतोष जोशी",
      description: "नलखेड़ा में माँ बगलामुखी (माँ पीताम्बरा) का हवन, पूजा और अनुष्ठान आचार्य आशुतोष जोशी से बुक करें। स्वयं आएं या ऑनलाइन जुड़ें।",
      keywords: CORE_KEYWORDS_HI,
    },
  },
  "/baglamukhi-hawan": {
    en: {
      title: "Maa Baglamukhi Hawan in Nalkheda | Book Your Hawan",
      description: "Maa Baglamukhi (Maa Pitambara) Hawan in Nalkheda: Mirchi Hawan, Shatru Nashak Hawan, Anushthan and online participation. Learn the process and enquire about an in-person appointment with Acharya Aashutosh Joshi.",
      keywords: [...CORE_KEYWORDS_EN, "Baglamukhi Mirchi Hawan", "Baglamukhi Anushthan", "online Baglamukhi Hawan"],
    },
    hi: {
      title: "नलखेड़ा में माँ बगलामुखी हवन | हवन बुक करें",
      description: "नलखेड़ा में माँ बगलामुखी (माँ पीताम्बरा) का मिर्ची हवन, शत्रु नाशक हवन, अनुष्ठान और ऑनलाइन भागीदारी। विधि जानें और आचार्य आशुतोष जोशी से स्वयं उपस्थित होकर हवन के लिए अपॉइंटमेंट पूछें।",
      keywords: [...CORE_KEYWORDS_HI, "बगलामुखी मिर्ची हवन", "बगलामुखी अनुष्ठान"],
    },
  },
  "/pujas": {
    en: {
      title: "Baglamukhi Puja, Hawan & Anushthan in Nalkheda",
      description: "All Maa Baglamukhi pujas, hawans and anushthans in Nalkheda with Acharya Aashutosh Joshi, plus Jyotish consultation. Choose a puja and enquire on WhatsApp.",
      keywords: CORE_KEYWORDS_EN,
    },
    hi: {
      title: "नलखेड़ा में बगलामुखी पूजा, हवन और अनुष्ठान",
      description: "नलखेड़ा में आचार्य आशुतोष जोशी द्वारा माँ बगलामुखी की सभी पूजाएं, हवन, अनुष्ठान और ज्योतिष परामर्श। पूजा चुनें और WhatsApp पर पूछें।",
      keywords: CORE_KEYWORDS_HI,
    },
  },
  "/about": {
    en: {
      title: "Acharya Aashutosh Joshi, Nalkheda | Baglamukhi Hawan Guruji",
      description: "Meet Acharya Aashutosh Joshi of Nalkheda, who conducts Maa Baglamukhi (Maa Pitambara) Hawan and Puja. Find temple history, darshan and aarti timings, and the mandir address.",
      keywords: ["Acharya Aashutosh Joshi Nalkheda", "Aashutosh Joshi Nalkheda", "Acharya Joshi Nalkheda", ...CORE_KEYWORDS_EN],
    },
    hi: {
      title: "आचार्य आशुतोष जोशी, नलखेड़ा | बगलामुखी हवन गुरुजी",
      description: "नलखेड़ा के आचार्य आशुतोष जोशी से मिलिए, जो माँ बगलामुखी (माँ पीताम्बरा) का हवन और पूजा कराते हैं। मंदिर का इतिहास, दर्शन व आरती का समय और पता जानें।",
      keywords: ["आचार्य आशुतोष जोशी नलखेड़ा", ...CORE_KEYWORDS_HI],
    },
  },
  "/contact": {
    en: {
      title: "Book Baglamukhi Hawan in Nalkheda | Contact Acharya Joshi",
      description: "Book Maa Baglamukhi Hawan, Puja or Jyotish consultation in Nalkheda. Fill a 2-minute form, or call or WhatsApp Acharya Aashutosh Joshi on +91 81098 75171.",
    },
    hi: {
      title: "नलखेड़ा में बगलामुखी हवन बुक करें | आचार्य जोशी से संपर्क",
      description: "नलखेड़ा में माँ बगलामुखी हवन, पूजा या ज्योतिष परामर्श बुक करें। 2 मिनट का फॉर्म भरें या आचार्य आशुतोष जोशी को +91 81098 75171 पर कॉल/WhatsApp करें।",
    },
  },
  "/gallery": {
    en: {
      title: "Baglamukhi Hawan & Darshan Photos, Nalkheda | Gallery",
      description: "Photos of Maa Baglamukhi darshan and hawan in Nalkheda, shared by Acharya Aashutosh Joshi.",
    },
    hi: {
      title: "बगलामुखी हवन और दर्शन की तस्वीरें, नलखेड़ा | गैलरी",
      description: "नलखेड़ा में माँ बगलामुखी के दर्शन और हवन की तस्वीरें, आचार्य आशुतोष जोशी द्वारा साझा की गई।",
    },
  },
  "/reviews": {
    en: {
      title: "Baglamukhi Hawan Reviews, Nalkheda | Devotee Experiences",
      description: "Read experiences shared by devotees after Baglamukhi Hawan, Puja and Anushthan in Nalkheda with Acharya Aashutosh Joshi.",
    },
    hi: {
      title: "बगलामुखी हवन के अनुभव, नलखेड़ा | भक्तों की राय",
      description: "नलखेड़ा में आचार्य आशुतोष जोशी के साथ बगलामुखी हवन, पूजा और अनुष्ठान के बाद भक्तों द्वारा साझा किए गए अनुभव पढ़ें।",
    },
  },
  "/privacy-policy": {
    en: { title: "Privacy Policy | Baglamukhi Hawan Guruji", description: "What information Baglamukhi Hawan Guruji collects through enquiries, how it is used, and how to get in touch about privacy." },
    hi: { title: "गोपनीयता नीति | बगलामुखी हवन गुरुजी", description: "पूछताछ के माध्यम से बगलामुखी हवन गुरुजी कौन सी जानकारी लेते हैं, उसका उपयोग कैसे होता है और गोपनीयता के लिए संपर्क कैसे करें।" },
  },
  "/terms-and-conditions": {
    en: { title: "Service Terms | Baglamukhi Hawan Guruji", description: "Terms for Hawan and Puja enquiries, booking confirmation, participation and other arrangements." },
    hi: { title: "सेवा की शर्तें | बगलामुखी हवन गुरुजी", description: "हवन और पूजा की पूछताछ, बुकिंग की पुष्टि, भागीदारी और अन्य व्यवस्थाओं की शर्तें।" },
  },
};

export function metaFor(path: keyof typeof PAGE_SEO, lang: Lang): Metadata {
  const seo = PAGE_SEO[path][lang];
  return pageMetadata({ path, lang, ...seo });
}
