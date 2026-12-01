import { metaFor } from "../../lib/seo-pages";
import PublicPageJsonLd from "../components/PublicPageJsonLd";

export const metadata = metaFor("/contact", "en");

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicPageJsonLd path="/contact" lang="en" pageType="ContactPage" />
      {children}
    </>
  );
}
