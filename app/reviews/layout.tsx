import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Devotees' Experiences | Maa Baglamukhi Siddhi - Nalkheda",
  description:
    "Read experiences shared by devotees after Maa Baglamukhi Hawan, puja and anushthan performed by Pandit Aashutosh Joshi at Nalkheda Siddha Peeth.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}