import type { Metadata } from "next";
import "./globals.css";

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
        <header className="bg-[var(--color-maroon)] text-[var(--color-yellow-light)] shadow-md sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
            <a href="/" className="text-xl font-bold tracking-wide">
              Maa Baglamukhi Siddhi
            </a>
            <div className="hidden md:flex gap-6 text-sm font-medium">
              <a href="/" className="hover:text-[var(--color-gold-light)]">Home</a>
              <a href="/about" className="hover:text-[var(--color-gold-light)]">About</a>
              <a href="/pujas" className="hover:text-[var(--color-gold-light)]">Pujas</a>
              <a href="/gallery" className="hover:text-[var(--color-gold-light)]">Gallery</a>
              <a href="/contact" className="hover:text-[var(--color-gold-light)]">Contact</a>
            </div>
            <a href="/contact" className="bg-[var(--color-gold)] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[var(--color-gold-light)] transition">
              Book Now
            </a>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="bg-[var(--color-maroon-dark)] text-[var(--color-yellow-light)] mt-16">
          <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-2">Maa Baglamukhi Siddhi</h3>
              <p className="text-sm opacity-90">
                Nalkheda Siddha Peeth me pramanik Baglamukhi Hawan evam Jyotish paramarsh sevayen.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">Quick Links</h3>
              <ul className="text-sm space-y-1 opacity-90">
                <li><a href="/about" className="hover:text-[var(--color-gold-light)]">About</a></li>
                <li><a href="/pujas" className="hover:text-[var(--color-gold-light)]">Pujas</a></li>
                <li><a href="/contact" className="hover:text-[var(--color-gold-light)]">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">Contact</h3>
              <p className="text-sm opacity-90">Phone: +91 8109875171</p>
              <p className="text-sm opacity-90">Email: info@baglamukhisiddhi.com</p>
              <p className="text-sm opacity-90">Nalkheda, Agar Malwa, MP</p>
            </div>
          </div>
          <div className="text-center text-xs py-4 border-t border-white/20 opacity-70">
            2026 Baglamukhi Siddhi. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}