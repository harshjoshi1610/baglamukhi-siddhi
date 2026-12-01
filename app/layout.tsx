import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "@fontsource/mukta/latin-400.css";
import "@fontsource/mukta/devanagari-400.css";
import "@fontsource/mukta/latin-700.css";
import "@fontsource/mukta/devanagari-700.css";
import "@fontsource/tiro-devanagari-hindi/devanagari-400.css";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import NavbarFooter from "./components/NavbarFooter";
import Script from "next/script";
import { SITE_NAME, SITE_URL } from "../lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  applicationName: SITE_NAME,
  authors: [{ name: "Acharya Aashutosh Joshi" }],
  creator: "Acharya Aashutosh Joshi",
  category: "religion",
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#a3122a",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Set by proxy.ts from the URL: Hindi pages live under /hi.
  const lang = (await headers()).get("x-site-lang") === "hi" ? "hi" : "en";

  return (
    <html lang={lang}>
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
