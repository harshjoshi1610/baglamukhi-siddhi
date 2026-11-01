import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Maa Baglamukhi Temple & Acharya Aashutosh Joshi, Nalkheda",
  description:
    "Learn about the sacred Maa Baglamukhi Temple in Nalkheda, ancient Pandava-era history, Pandit Aashutosh Joshi, Baglamukhi Siddhi Vidya, and authentic Hawan rituals.",
  alternates: {
    canonical: "https://baglamukhi-siddhi.vercel.app/about",
  },
  openGraph: {
    title: "About Us | Maa Baglamukhi Temple, Nalkheda",
    description:
      "Learn about the history of Maa Baglamukhi Temple in Nalkheda, Pandit Aashutosh Joshi, and authentic Vedic rituals.",
    url: "https://baglamukhi-siddhi.vercel.app/about",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
