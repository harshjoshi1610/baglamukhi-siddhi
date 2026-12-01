import { metaFor } from "../../lib/seo-pages";
import PublicPageJsonLd from "../components/PublicPageJsonLd";

export const metadata = metaFor("/terms-and-conditions", "en");

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PublicPageJsonLd path="/terms-and-conditions" lang="en" pageType="WebPage" />
      {children}
    </>
  );
}
