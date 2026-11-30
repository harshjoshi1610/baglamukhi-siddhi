import { metaFor } from "../../lib/seo-pages";

export const metadata = metaFor("/terms-and-conditions", "en");

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
