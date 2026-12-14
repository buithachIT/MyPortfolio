"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { LANGUAGE_COOKIE } from "@/consts/language";
import type { Language } from "@/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const isLanguage = (value: unknown): value is Language =>
  value === "vn" || value === "en";

export function LanguageProvider({
  children,
  initialLanguage = "en",
}: {
  children: ReactNode;
  initialLanguage?: Language;
}) {
  // The server reads the cookie, so the first paint already has the right language.
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    if (!isLanguage(lang)) return;
    setLanguageState(lang);
    document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
    window.localStorage.setItem(LANGUAGE_COOKIE, lang);
  }, []);

  // Keep <html lang> in sync (vn -> vi).
  useEffect(() => {
    document.documentElement.lang = language === "vn" ? "vi" : "en";
  }, [language]);

  // Migrate users who only have the old localStorage value.
  useEffect(() => {
    const saved = window.localStorage.getItem(LANGUAGE_COOKIE);
    if (isLanguage(saved) && saved !== initialLanguage) {
      setLanguage(saved);
    }
  }, [initialLanguage, setLanguage]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
