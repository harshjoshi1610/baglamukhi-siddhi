import { metaFor } from "../../lib/seo-pages";
import PublicPageJsonLd from "../components/PublicPageJsonLd";

export const metadata = metaFor("/privacy-policy", "en");

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PublicPageJsonLd path="/privacy-policy" lang="en" pageType="WebPage" />
      {children}
    </>
  );
}
