"use client";

import { useEffect } from "react";
import Link from "./components/LocaleLink";
import { useLanguage } from "./context/LanguageContext";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  useEffect(() => {
    console.error("Runtime application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-lg rounded-2xl border border-[var(--color-gold)]/30 bg-white p-8 text-center shadow-lg md:p-12">
        <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-cream)] text-3xl font-extrabold text-[var(--color-maroon)] shadow-inner">
          500
        </div>

        <h1 className="mb-3 text-2xl font-bold text-[var(--color-maroon)] md:text-3xl">
          {isHi ? "कुछ त्रुटि हुई (Unexpected Error)" : "Something Went Wrong"}
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-[var(--color-text)] opacity-85 md:text-base">
          {isHi
            ? "सर्वर पर अनुरोध संसाधित करते समय एक अप्रत्याशित समस्या उत्पन्न हुई। कृपया पुनः प्रयास करें अथवा मुख्य पृष्ठ पर जाएं।"
            : "An unexpected error occurred while processing your request. Please try again or return to the homepage."}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[var(--color-maroon)] px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-[var(--color-maroon-dark)]"
          >
            {isHi ? "पुनः प्रयास करें" : "Try Again"}
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-gold)] px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-[var(--color-gold-light)]"
          >
            {isHi ? "मुख्य पृष्ठ" : "Go to Homepage"}
          </Link>
        </div>

        <div className="mt-6 border-t border-[var(--color-gold)]/15 pt-6 text-xs text-[var(--color-text)] opacity-75">
          {isHi ? (
            <>
              यदि समस्या बनी रहती है, तो कृपया{" "}
              <Link href="/contact" className="font-semibold text-[var(--color-maroon)] underline">
                हमसे संपर्क करें
              </Link>
            </>
          ) : (
            <>
              If the problem persists, please{" "}
              <Link href="/contact" className="font-semibold text-[var(--color-maroon)] underline">
                contact our support
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

