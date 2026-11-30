import { metaFor } from "../../lib/seo-pages";

export const metadata = metaFor("/gallery", "en");

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
