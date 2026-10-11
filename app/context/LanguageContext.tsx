
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Language = "en" | "hi";

type LanguageContextType = {
  lang: Language;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const LANGUAGE_STORAGE_KEY = "baglamukhi-language";

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [lang, setLang] = useState<Language>("en");
  const [isLanguageLoaded, setIsLanguageLoaded] = useState(false);

  // Load the previously selected language
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

      if (savedLanguage === "hi" || savedLanguage === "en") {
        setLang(savedLanguage);
      }
    } catch {
      // Keep English as the default if storage is unavailable.
    } finally {
      setIsLanguageLoaded(true);
    }
  }, []);

  // Save language whenever the user changes it
  useEffect(() => {
    if (!isLanguageLoaded) return;

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // The language still works for the current session.
    }
  }, [lang, isLanguageLoaded]);

  const toggleLang = () => {
    setLang((previous) => (previous === "en" ? "hi" : "en"));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider"
    );
  }

  return context;
}
