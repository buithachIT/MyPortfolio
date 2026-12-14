"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { language } = useLanguage();
  const t = translations[language];

  // Both icons are in the markup; CSS (`dark:`) picks the visible one,
  // so there is no hydration mismatch and no flash.
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="hover:opacity-80 p-1"
      aria-label={resolvedTheme === "dark" ? t.a11y.toLight : t.a11y.toDark}
      title={resolvedTheme === "dark" ? t.a11y.toLight : t.a11y.toDark}
    >
      <Sun size={18} className="hidden dark:block text-yellow-300" />
      <Moon size={18} className="block dark:hidden" />
    </button>
  );
}
