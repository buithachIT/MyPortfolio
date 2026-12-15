"use client";

import PlayMusicSection from "./PlayMusic";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Moon, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/** The chibi is split into a body layer and a hand layer (same 500x500 canvas),
 *  so the hand can rotate around the wrist while the rest stays still. */
function WavingChibi({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="relative aspect-square w-full dark:brightness-90">
      <Image
        src="/chibi-body.png"
        alt="Nas waving hello"
        width={500}
        height={500}
        draggable={false}
        priority
        className="absolute inset-0 h-full w-full"
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ transformOrigin: "20% 74.4%" }}
        animate={
          reduceMotion
            ? { rotate: 0 }
            : { rotate: [0, -16, 10, -16, 10, -12, 0] }
        }
        transition={{
          duration: 1.4,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 1.6,
        }}
      >
        <Image
          src="/chibi-hand.png"
          alt=""
          width={500}
          height={500}
          draggable={false}
          className="h-full w-full"
        />
      </motion.div>
    </div>
  );
}

const buttonHover = {
  scale: 1.05,
  boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
};

export default function HeroSection() {
  const { language } = useLanguage();
  const t = translations[language];
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="relative bg-day-sky pt-2 dark:bg-night-sky overflow-hidden">
        {/* Day sky (light mode only): sun glow + soft static clouds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[14%] top-12 block h-14 w-14 rounded-full bg-[#fff6c2] shadow-[0_0_70px_28px_rgba(255,240,170,0.75)] dark:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[6%] top-44 hidden opacity-80 md:block dark:opacity-20"
        >
          <Image src="/cloud2.png" alt="" width={110} height={110} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-28 hidden opacity-70 md:block dark:opacity-20"
        >
          <Image src="/cloud.png" alt="" width={70} height={110} />
        </div>
        {/* Night sky (dark mode only): stars + moon glow */}
        <div
          aria-hidden="true"
          className="stars pointer-events-none absolute inset-x-0 top-0 hidden h-3/4 dark:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[14%] top-12 hidden h-14 w-14 rounded-full bg-[#f4f1de] shadow-[0_0_40px_12px_rgba(244,241,222,0.25)] dark:block"
        />

        <div className="relative z-30 px-4 pb-32 md:pl-[35%]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-30 flex flex-col items-center px-4 pt-8 pb-10 text-center md:pt-14 md:pb-16"
          >
            <h1 className="flex flex-col items-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/50 px-4 py-1.5 text-sm font-medium tracking-wide text-gray-800 ring-1 ring-black/5 backdrop-blur dark:bg-white/10 dark:text-gray-200 dark:ring-white/10">
                <Sun
                  size={16}
                  aria-hidden="true"
                  className="block text-yellow-500 dark:hidden"
                />
                <Moon
                  size={16}
                  aria-hidden="true"
                  className="hidden text-yellow-300 dark:block"
                />
                {t.hero.greeting}
              </span>
              <span className="mt-2 px-3 pb-3 pt-1 font-script text-7xl leading-none text-sky-900 md:text-8xl dark:text-white">
                {t.brand.short}
              </span>
            </h1>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.3em] text-gray-800 md:text-base dark:text-gray-200">
              {t.hero.role}
            </p>
          </motion.div>

          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: -120 }}
              animate={{ x: "80vw" }}
              transition={{
                duration: 60,
                repeat: Infinity,
                repeatType: "loop",
                ease: "linear",
              }}
              className="absolute left-0 top-4 z-10 pointer-events-none"
            >
              <span className="block dark:opacity-25 dark:brightness-90">
                <Image
                  src="/cloud2.png"
                  alt=""
                  width={100}
                  height={100}
                  className="inline-block"
                />
                <Image
                  src="/cloud.png"
                  alt=""
                  width={50}
                  height={100}
                  className="inline-block"
                />
              </span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <motion.a
              href="#skills"
              whileTap={{ scale: 0.95 }}
              whileHover={buttonHover}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky-700 px-7 py-2.5 font-medium text-white shadow-lg shadow-sky-900/20 transition hover:bg-sky-800 dark:bg-white dark:text-gray-900 dark:shadow-none dark:hover:bg-gray-200"
            >
              {t.hero.skills}
              <ArrowDown size={16} aria-hidden="true" />
            </motion.a>

            <Link href="/contact">
              <motion.div
                whileTap={{ scale: 0.95 }}
                whileHover={buttonHover}
                className="cursor-pointer rounded-full border border-sky-800/60 bg-white/30 px-7 py-2.5 font-medium text-sky-900 backdrop-blur transition hover:bg-sky-800 hover:text-white dark:border-white/40 dark:bg-white/5 dark:text-white dark:hover:bg-white dark:hover:text-gray-900"
              >
                {t.hero.contact}
              </motion.div>
            </Link>

            <a
              href="#experience"
              className="group inline-flex items-center gap-1 px-2 py-2.5 font-medium text-gray-900 underline-offset-4 hover:underline dark:text-gray-100"
            >
              {t.hero.experience}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </div>

        <div className="absolute left-1/4 z-0 bottom-[90px] md:bottom-[115px] rotate-6 w-[120px] md:w-[150px]">
          <WavingChibi reduceMotion={!!reduceMotion} />
        </div>
        <div className="absolute left-0 bottom-[70px] w-full h-[160px] md:h-[200px] z-10 pointer-events-none">
          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="w-full h-full fill-white dark:fill-darkbg"
            aria-hidden="true"
          >
            <path d="M0,240C360,0 1080,480 1440,240L1440,320L0,320Z" />
          </svg>
        </div>
        <div className="w-full h-[80px] bg-white dark:bg-darkbg"></div>
      </section>
      <PlayMusicSection />
    </>
  );
}
