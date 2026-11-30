import { pageMetadata } from "../../lib/site-url";

export const metadata = pageMetadata(
  "/privacy-policy",
  "Privacy Policy | Baglamukhi Hawan Guruji",
  "See what information Baglamukhi Hawan Guruji collects through enquiries, how it is used, and how to get in touch about privacy.",
);

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
