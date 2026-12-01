import { metaFor } from "../../lib/seo-pages";
import PublicPageJsonLd from "../components/PublicPageJsonLd";

export const metadata = metaFor("/gallery", "en");

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicPageJsonLd path="/gallery" lang="en" pageType="CollectionPage" />
      {children}
    </>
  );
}
