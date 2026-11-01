import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Maa Baglamukhi Siddhi - Nalkheda",
  description:
    "Privacy Policy for Maa Baglamukhi Siddhi. Understand how devotee personal data, birth details for sankalpa, and prasad shipping information are securely handled.",
  alternates: {
    canonical: "https://baglamukhi-siddhi.vercel.app/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Maa Baglamukhi Siddhi",
    description:
      "Privacy Policy for Maa Baglamukhi Siddhi and Pandit Aashutosh Joshi. We respect and protect devotee privacy.",
    url: "https://baglamukhi-siddhi.vercel.app/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

