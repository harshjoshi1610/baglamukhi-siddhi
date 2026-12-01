import { metaFor } from "../../lib/seo-pages";
import PublicPageJsonLd from "../components/PublicPageJsonLd";

export const metadata = metaFor("/reviews", "en");

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicPageJsonLd path="/reviews" lang="en" pageType="CollectionPage" />
      {children}
    </>
  );
}
