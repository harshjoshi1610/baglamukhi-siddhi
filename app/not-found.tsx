"use client";

import Link from "./components/LocaleLink";
import { useLanguage } from "./context/LanguageContext";

export default function NotFound() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-lg rounded-2xl border border-[var(--color-gold)]/30 bg-white p-8 text-center shadow-lg md:p-12">
        <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-cream)] text-3xl font-extrabold text-[var(--color-maroon)] shadow-inner">
          404
        </div>

        <h1 className="mb-3 text-2xl font-bold text-[var(--color-maroon)] md:text-3xl">
          {isHi ? "पृष्ठ नहीं मिला (Page Not Found)" : "Page Not Found"}
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-[var(--color-text)] opacity-85 md:text-base">
          {isHi
            ? "क्षमा करें, जिस पृष्ठ को आप खोज रहे हैं वह उपलब्ध नहीं है अथवा उसका पता बदल गया है। कृपया मुख्य पृष्ठ पर लौटें या नीचे दिए गए विकल्पों का चयन करें।"
            : "The page or link you are trying to reach does not exist or may have been relocated. Please return to the homepage or choose from the options below."}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-gold)] px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-[var(--color-gold-light)]"
          >
            {isHi ? "मुख्य पृष्ठ पर जाएं" : "Go to Homepage"}
          </Link>
          <Link
            href="/pujas"
            className="inline-flex items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-cream)] px-6 py-2.5 text-sm font-semibold text-[var(--color-maroon)] transition hover:bg-[var(--color-yellow-warm)]"
          >
            {isHi ? "हवन एवं पूजाएं देखें" : "View Pujas & Hawan"}
          </Link>
        </div>

        <div className="mt-6 border-t border-[var(--color-gold)]/15 pt-6 text-xs text-[var(--color-text)] opacity-75">
          {isHi ? (
            <>
              सहायता या परामर्श के लिए हमें{" "}
              <Link href="/contact" className="font-semibold text-[var(--color-maroon)] underline">
                संपर्क करें
              </Link>
            </>
          ) : (
            <>
              Need assistance?{" "}
              <Link href="/contact" className="font-semibold text-[var(--color-maroon)] underline">
                Contact our temple office
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

