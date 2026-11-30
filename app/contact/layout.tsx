import { metaFor } from "../../lib/seo-pages";

export const metadata = metaFor("/contact", "en");

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
