import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pandit Admin | Baglamukhi Siddhi",
  robots: { index: false, follow: false },
};

export default function PanditLayout({ children }: { children: React.ReactNode }) {
  return children;
}