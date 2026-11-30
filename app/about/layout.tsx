import { metaFor } from "../../lib/seo-pages";

export const metadata = metaFor("/about", "en");

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
