"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { Globe } from "lucide-react";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === "vn" ? "en" : "vn")}
      className="hover:opacity-80 flex items-center gap-1 p-1"
      aria-label={t.a11y.switchLanguage}
      title={t.a11y.switchLanguage}
    >
      <Globe size={18} />
      <span className="text-sm font-medium">{language.toUpperCase()}</span>
    </button>
  );
}
