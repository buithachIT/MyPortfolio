"use client";

import Logo from "./Logo";
import { CONTAINER } from "@/consts/layout";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import { PROFILE } from "@/consts/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language];

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/projects", label: t.nav.projects },
    { href: "/contact", label: t.nav.contact },
  ];

  // Close the mobile menu on outside click / Escape.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setIsMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky min-h-20 bg-[#a3d9ff] dark:bg-darknav w-full top-0 z-50"
    >
      <div
        className={`${CONTAINER} flex min-h-20 items-center justify-between`}
      >
        <Link
          href="/"
          aria-label={t.brand.logo}
          className="group flex items-center select-none"
        >
          <Logo />
        </Link>

        <nav
          aria-label={t.a11y.mainNav}
          className="hidden md:flex gap-6 text-md font-medium text-black dark:text-white"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`hover:text-primary transition ${
                pathname === href
                  ? "text-sky-800 dark:text-primary underline underline-offset-4"
                  : ""
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-black dark:text-white">
          <div className="hidden md:flex items-center gap-4">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.a11y.profile}
            className="hidden md:block"
          >
            <Image
              src={PROFILE.avatar}
              alt=""
              width={36}
              height={36}
              className="rounded-full border-2 border-primary shadow hover:scale-105 transition-transform dark:brightness-90"
              priority
            />
          </a>
          <button
            type="button"
            className="md:hidden hover:opacity-80 p-1"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-[#a3d9ff] dark:bg-darknav md:hidden shadow-lg"
          >
            <nav
              aria-label={t.a11y.mainNav}
              className="flex flex-col p-4 space-y-4"
            >
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`text-lg font-medium hover:text-primary transition ${
                    pathname === href
                      ? "text-sky-800 dark:text-primary"
                      : "text-black dark:text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <div className="flex gap-4 pt-4 border-t border-black/10 dark:border-white/20 text-black dark:text-white">
                <LanguageToggle />
                <ThemeToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
