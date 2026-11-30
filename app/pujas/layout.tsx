import { metaFor } from "../../lib/seo-pages";

export const metadata = metaFor("/pujas", "en");

export default function PujasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
