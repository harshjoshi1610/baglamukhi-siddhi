import type { Metadata } from "next";
import { SHARE_IMAGE } from "../../lib/site-url";

export const metadata: Metadata = {
  title: "About Us | Maa Baglamukhi Temple & Acharya Aashutosh Joshi, Nalkheda",
  description:
    "Learn about the sacred Maa Baglamukhi Temple in Nalkheda, ancient Pandava-era history, Pandit Aashutosh Joshi, Baglamukhi Siddhi Vidya, and authentic Hawan rituals.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Maa Baglamukhi Temple, Nalkheda",
    description:
      "Learn about the history of Maa Baglamukhi Temple in Nalkheda, Pandit Aashutosh Joshi, and authentic Vedic rituals.",
    url: "/about",
    type: "website",
    images: [SHARE_IMAGE],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}