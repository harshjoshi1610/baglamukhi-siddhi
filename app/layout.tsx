import type { Metadata, Viewport } from "next";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "@fontsource/tiro-devanagari-hindi/400.css";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import NavbarFooter from "./components/NavbarFooter";
import Script from "next/script";
import { SHARE_IMAGE, SITE_URL } from "../lib/site-url";

const SITE_TITLE = "Baglamukhi Siddhi | Maa Baglamukhi Hawan & Astrology - Nalkheda";
const SITE_DESCRIPTION =
  "Discover Baglamukhi Siddhi, powerful Maa Baglamukhi mantra, pooja, sadhana, and hawan services at Nalkheda Siddha Peeth. Get relief from enemies, court cases, and obstacles.";

export const metadata: Metadata = {
  // Lets every page use short paths (e.g. "/about") for canonical and share links.
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
    type: "website",
    locale: "en_IN",
    siteName: "Maa Baglamukhi Siddhi",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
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