import { HAWAN_PATH, PRACTITIONER_NAME } from "./site";
import { SITE_NAME, siteUrl } from "./site-url";

const websiteId = siteUrl("/#website");
const practitionerId = siteUrl("/about#acharya");

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      url: siteUrl("/"),
      publisher: { "@id": practitionerId },
    },
    {
      "@type": "Person",
      "@id": practitionerId,
      name: PRACTITIONER_NAME,
      url: siteUrl("/about"),
    },
  ],
};

export const hawanStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": siteUrl(`${HAWAN_PATH}#service`),
      name: "Maa Baglamukhi Hawan in Nalkheda",
      url: siteUrl(HAWAN_PATH),
      provider: { "@id": practitionerId },
      areaServed: { "@type": "Place", name: "Nalkheda, Madhya Pradesh" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Maa Baglamukhi Hawan", item: siteUrl(HAWAN_PATH) },
      ],
    },
  ],
};
