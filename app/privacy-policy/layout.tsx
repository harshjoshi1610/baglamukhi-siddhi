import { metaFor } from "../../lib/seo-pages";

export const metadata = metaFor("/privacy-policy", "en");

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
