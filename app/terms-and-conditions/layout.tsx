import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Maa Baglamukhi Siddhi - Nalkheda",
  description:
    "Terms and Conditions for booking Maa Baglamukhi Hawan, Vedic rituals, live video sankalp, and Jyotish consultations at Nalkheda Siddha Peeth.",
  alternates: {
    canonical: "https://baglamukhi-siddhi.vercel.app/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | Maa Baglamukhi Siddhi",
    description:
      "Terms and Conditions governing Hawan bookings, live video sankalp, prasad shipping, and astrology consultations at Maa Baglamukhi Siddhi.",
    url: "https://baglamukhi-siddhi.vercel.app/terms-and-conditions",
    type: "website",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

