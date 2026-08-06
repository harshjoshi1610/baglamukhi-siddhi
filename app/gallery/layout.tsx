import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Temple Gallery | Maa Baglamukhi Siddhi",
  description: "View authentic photos from Maa Baglamukhi Temple, Nalkheda — temple, aarti, and hawan moments.",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}