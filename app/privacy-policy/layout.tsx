import type { Metadata } from "next";
import { SHARE_IMAGE } from "../../lib/site-url";

export const metadata: Metadata = {
  title: "Privacy Policy | Maa Baglamukhi Siddhi - Nalkheda",
  description:
    "Privacy Policy for Maa Baglamukhi Siddhi. Understand how devotee personal data, birth details for sankalpa, and prasad shipping information are securely handled.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Maa Baglamukhi Siddhi",
    description:
      "Privacy Policy for Maa Baglamukhi Siddhi and Pandit Aashutosh Joshi. We respect and protect devotee privacy.",
    url: "/privacy-policy",
    type: "website",
    images: [SHARE_IMAGE],
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}