import { metaFor } from "../../lib/seo-pages";

export const metadata = metaFor("/reviews", "en");

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
