import type { Metadata, Viewport } from "next";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "@fontsource/tiro-devanagari-hindi/400.css";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import NavbarFooter from "./components/NavbarFooter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Baglamukhi Siddhi | Maa Baglamukhi Hawan & Astrology - Nalkheda",
  description: "Book authentic Maa Baglamukhi Hawan and Astrology consultation at Nalkheda Siddha Peeth.",
};

export const viewport: Viewport = {
  themeColor: "#a3122a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-S9Z2EWT085" strategy="afterInteractive" />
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