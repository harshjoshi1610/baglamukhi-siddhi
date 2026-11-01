import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Book Maa Baglamukhi Hawan & Astrology Consultation - Nalkheda",
  description:
    "Contact Acharya Aashutosh Joshi at Maa Baglamukhi Temple, Nalkheda. Book Hawan, live video sankalp, and Vedic astrology consultation via call, WhatsApp, or online form.",
  alternates: {
    canonical: "https://baglamukhi-siddhi.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Us | Maa Baglamukhi Siddhi - Nalkheda",
    description:
      "Connect with Pandit Aashutosh Joshi for authentic Maa Baglamukhi Hawan, live sankalp, and Jyotish consultation in Nalkheda.",
    url: "https://baglamukhi-siddhi.vercel.app/contact",
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
