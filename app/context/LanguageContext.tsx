"use client";

import { createContext, useCallback, useContext, useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { langFromPath, localePath, type Lang } from "../../lib/i18n";

export type Language = Lang;

type LanguageContextType = {
  lang: Language;
  toggleLang: () => void;
  /** Turns an internal path into the same page in the current language. */
  href: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * The language comes from the URL ("/hi/..." is Hindi), not from browser
 * storage. That way the server renders Hindi pages in Hindi and search engines
 * can index both languages separately.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const lang = langFromPath(pathname);

  // Keep <html lang> correct after client-side navigation between languages.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = useCallback(() => {
    const target = localePath(pathname, lang === "en" ? "hi" : "en");
    router.push(`${target}${window.location.search}${window.location.hash}`);
  }, [lang, pathname, router]);

  const href = useCallback((path: string) => localePath(path, lang), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, href }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
