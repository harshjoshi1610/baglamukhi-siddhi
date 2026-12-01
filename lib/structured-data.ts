// Schema.org structured data (JSON-LD). It tells Google who the Acharya is,
// where the service is, what each page is about and which questions it
// answers, in the language of the page.

import { localePath, type Lang } from "./i18n";
import { PHONE_TEL, PRACTITIONER_NAME, SOCIAL_LINKS } from "./site";
import { SITE_NAME, siteUrl } from "./site-url";
import { TEMPLE_ADDRESS, TEMPLE_GEO } from "./temple";

const websiteId = siteUrl("/#website");
const businessId = siteUrl("/#business");
const practitionerId = siteUrl("/about#acharya");
const inLanguage = (lang: Lang) => (lang === "hi" ? "hi-IN" : "en-IN");
const url = (path: string, lang: Lang) => siteUrl(localePath(path, lang));

const practiceAddress = {
  "@type": "PostalAddress",
  addressLocality: "Nalkheda",
  addressRegion: "Madhya Pradesh",
  postalCode: "465445",
  addressCountry: "IN",
};

/** The practice, the Acharya and the website. Included on every public page. */
export function siteGraph(lang: Lang) {
  return [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      alternateName: ["Baglamukhi Hawan Nalkheda", "बगलामुखी हवन गुरुजी"],
      url: siteUrl("/"),
      inLanguage: ["en-IN", "hi-IN"],
      publisher: { "@id": businessId },
    },
    {
      "@type": ["LocalBusiness", "ReligiousOrganization"],
      "@id": businessId,
      name: SITE_NAME,
      alternateName: lang === "hi"
        ? ["बगलामुखी हवन नलखेड़ा", "आचार्य आशुतोष जोशी, नलखेड़ा"]
        : ["Baglamukhi Hawan Nalkheda", "Acharya Aashutosh Joshi, Nalkheda"],
      description: lang === "hi"
        ? "नलखेड़ा, मध्य प्रदेश में आचार्य आशुतोष जोशी द्वारा माँ बगलामुखी हवन, मिर्ची हवन, शत्रु नाशक हवन, अनुष्ठान, पूजा और ज्योतिष परामर्श।"
        : "Maa Baglamukhi Hawan, Mirchi Hawan, Shatru Nashak Hawan, Anushthan, Puja and Jyotish consultation by Acharya Aashutosh Joshi in Nalkheda, Madhya Pradesh.",
      url: siteUrl("/"),
      telephone: PHONE_TEL,
      image: siteUrl("/og-image.jpg"),
      logo: siteUrl("/baglamukhi-logo.svg"),
      address: practiceAddress,
      areaServed: [
        { "@type": "City", name: "Nalkheda" },
        { "@type": "State", name: "Madhya Pradesh" },
        { "@type": "Country", name: "India" },
      ],
      knowsLanguage: ["hi", "en"],
      founder: { "@id": practitionerId },
      sameAs: SOCIAL_LINKS,
    },
    {
      "@type": "Person",
      "@id": practitionerId,
      name: PRACTITIONER_NAME,
      alternateName: ["Aashutosh Joshi", "Acharya Joshi", "Pandit Aashutosh Joshi", "आचार्य आशुतोष जोशी"],
      jobTitle: lang === "hi" ? "आचार्य, बगलामुखी हवन एवं ज्योतिष" : "Acharya, Baglamukhi Hawan and Jyotish",
      url: siteUrl("/about"),
      image: siteUrl("/acharya-aashutosh-joshi.webp"),
      telephone: PHONE_TEL,
      address: practiceAddress,
      worksFor: { "@id": businessId },
      knowsAbout: ["Baglamukhi Hawan", "Baglamukhi Anushthan", "Mirchi Hawan", "Jyotish", "Vedic rituals"],
      knowsLanguage: ["hi", "en", "sa"],
      sameAs: SOCIAL_LINKS,
    },
  ];
}

export function breadcrumb(items: { name: string; path: string }[], lang: Lang) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: url(item.path, lang),
    })),
  };
}

export function faqPage(faqs: [string, string][], path: string, lang: Lang) {
  return {
    "@type": "FAQPage",
    "@id": `${url(path, lang)}#faq`,
    inLanguage: inLanguage(lang),
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function service(opts: { path: string; lang: Lang; name: string; description: string; serviceType: string }) {
  return {
    "@type": "Service",
    "@id": `${url(opts.path, opts.lang)}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: url(opts.path, opts.lang),
    inLanguage: inLanguage(opts.lang),
    provider: { "@id": businessId },
    areaServed: [{ "@type": "City", name: "Nalkheda" }, { "@type": "Country", name: "India" }],
    availableChannel: [
      { "@type": "ServiceChannel", name: "In person in Nalkheda by appointment", servicePhone: PHONE_TEL },
      { "@type": "ServiceChannel", name: "Online by video call", servicePhone: PHONE_TEL },
    ],
  };
}

export function webPage(opts: { path: string; lang: Lang; name: string; description: string }) {
  return {
    "@type": "WebPage",
    "@id": url(opts.path, opts.lang),
    url: url(opts.path, opts.lang),
    name: opts.name,
    description: opts.description,
    inLanguage: inLanguage(opts.lang),
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
  };
}

export function templeNode(lang: Lang) {
  return {
    "@type": "HinduTemple",
    "@id": siteUrl("/nalkheda-baglamukhi-mandir#temple"),
    name: lang === "hi" ? "माँ बगलामुखी मंदिर, नलखेड़ा" : "Maa Baglamukhi Mandir, Nalkheda",
    alternateName: ["Maa Pitambara", "Pitambara Devi", "Baglamukhi Mata Mandir Nalkheda", "Nalkheda Baglamukhi Temple", "माँ पीताम्बरा", "पीताम्बरा देवी", "बगलामुखी माता मंदिर नलखेड़ा"],
    description: lang === "hi"
      ? "मध्य प्रदेश के आगर मालवा जिले के नलखेड़ा में लखुंदर नदी के तट पर स्थित माँ बगलामुखी का सिद्ध पीठ।"
      : "Siddh Peeth of Maa Baglamukhi on the bank of the Lakhundar river in Nalkheda, Agar Malwa district, Madhya Pradesh.",
    address: { "@type": "PostalAddress", ...TEMPLE_ADDRESS },
    geo: { "@type": "GeoCoordinates", ...TEMPLE_GEO },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "06:00",
        closes: "21:00",
      },
    ],
    isAccessibleForFree: true,
  };
}

export function blogPosting(opts: { path: string; lang: Lang; title: string; description: string; published: string; updated: string }) {
  return {
    "@type": "BlogPosting",
    "@id": `${url(opts.path, opts.lang)}#article`,
    headline: opts.title,
    description: opts.description,
    inLanguage: inLanguage(opts.lang),
    datePublished: opts.published,
    dateModified: opts.updated,
    mainEntityOfPage: url(opts.path, opts.lang),
    image: siteUrl("/og-image.jpg"),
    author: { "@id": practitionerId },
    publisher: { "@id": businessId },
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
