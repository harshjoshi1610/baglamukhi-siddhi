import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import NavbarFooter from "./components/NavbarFooter";
import Script from "next/script";
export const metadata: Metadata = {
  title: "Baglamukhi Siddhi | Maa Baglamukhi Hawan & Astrology - Nalkheda",
  description:
    "Discover Baglamukhi Siddhi, powerful Maa Baglamukhi mantra, pooja, sadhana, and hawan services at Nalkheda Siddha Peeth. Get relief from enemies, court cases, and obstacles.",
  openGraph: {
    title: "Baglamukhi Siddhi | Maa Baglamukhi Hawan & Astrology - Nalkheda",
    description:
      "Discover Baglamukhi Siddhi, powerful Maa Baglamukhi mantra, pooja, sadhana, and hawan services at Nalkheda Siddha Peeth. Get relief from enemies, court cases, and obstacles.",
    images: [
      {
        url: "/maa-baglamukhi-bg.jfif",
        width: 1200,
        height: 630,
        alt: "Maa Baglamukhi Siddhi",
      },
    ],
    type: "website",
    locale: "en_IN",
    url: "https://baglamukhi-siddhi.vercel.app/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baglamukhi Siddhi | Maa Baglamukhi Hawan & Astrology - Nalkheda",
    description:
      "Discover Baglamukhi Siddhi, powerful Maa Baglamukhi mantra, pooja, sadhana, and hawan services at Nalkheda Siddha Peeth. Get relief from enemies, court cases, and obstacles.",
    images: ["https://baglamukhi-siddhi.vercel.app/maa-baglamukhi-bg.jfif"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><Script src="https://www.googletagmanager.com/gtag/js?id=G-S9Z2EWT085" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-S9Z2EWT085');
          `}
        </Script>
        <LanguageProvider>
          <NavbarFooter>{children}</NavbarFooter>
        </LanguageProvider>
      </body>
    </html>
  );
}