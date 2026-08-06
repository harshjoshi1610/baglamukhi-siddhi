import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import NavbarFooter from "./components/NavbarFooter";

export const metadata: Metadata = {
  title: "Baglamukhi Siddhi | Maa Baglamukhi Hawan & Astrology - Nalkheda",
  description: "Book authentic Maa Baglamukhi Hawan and Astrology consultation at Nalkheda Siddha Peeth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <NavbarFooter>{children}</NavbarFooter>
        </LanguageProvider>
      </body>
    </html>
  );
}