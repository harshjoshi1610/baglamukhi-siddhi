import { pageMetadata } from "../../lib/site-url";

export const metadata = pageMetadata(
  "/gallery",
  "Darshan & Hawan Photo Gallery | Baglamukhi Hawan Guruji",
  "Browse published photographs of Maa Baglamukhi Darshan, devotional gatherings and Hawan shared by the practice in Nalkheda.",
);

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
