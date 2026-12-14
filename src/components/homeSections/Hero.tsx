"use client";

import PlayMusicSection from "./PlayMusic";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
      <section className="relative bg-[#a3d9ff] pt-2 dark:bg-dusk-gradient overflow-hidden">
        {/* Decorative plane: only on wide screens, positioned relative to the section */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute right-[6%] top-24"
        >
          <Image src="/maybay.png" alt="" width={100} height={100} />
        </div>

        <div className="relative z-30 text-center px-4 pb-32 md:pl-[35%]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-30 text-center px-4 pt-6 md:pt-10 pb-6 md:pb-20"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-darktext">
              {t.hero.greeting}{" "}
              <span className="font-script text-5xl md:text-6xl align-middle text-sky-800 dark:text-primary">
                {t.brand.short}
              </span>
              <span
                className="inline-block ml-2 align-middle"
                aria-hidden="true"
              >
                <Sun size={28} className="block dark:hidden text-yellow-500" />
                <Moon size={28} className="hidden dark:block text-yellow-300" />
              </span>
            </h1>
            <p className="text-base md:text-lg text-black dark:text-darktext/90 max-w-md mx-auto mt-2">
              {t.hero.role}
            </p>
            <p>{t.hero.from}</p>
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
              <Image
                src="/cloud3.png"
                alt=""
                width={100}
                height={100}
                className="hidden dark:block"
              />
              <span className="block dark:hidden">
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
            className="flex gap-4 justify-center flex-wrap"
          >
            <motion.a
              href="#skills"
              whileTap={{ scale: 0.95 }}
              whileHover={buttonHover}
              className="px-6 py-2 bg-sky-700 hover:bg-sky-800 dark:bg-white dark:hover:bg-gray-200 dark:text-gray-900 text-white rounded-lg shadow transition cursor-pointer"
            >
              {t.hero.skills}
            </motion.a>

            <Link href="/contact">
              <motion.div
                whileTap={{ scale: 0.95 }}
                whileHover={buttonHover}
                className="px-6 py-2 border border-sky-800 text-sky-900 rounded-lg dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-gray-900 hover:bg-sky-800 hover:text-white transition cursor-pointer"
              >
                {t.hero.contact}
              </motion.div>
            </Link>

            <motion.a
              href="#experience"
              whileTap={{ scale: 0.95 }}
              whileHover={buttonHover}
              className="px-6 py-2 border border-gray-900 text-gray-900 dark:border-sky-400 dark:text-white rounded-lg shadow hover:bg-gray-900 hover:text-white dark:hover:bg-sky-500 transition cursor-pointer"
            >
              {t.hero.experience}
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 0 }}
          animate={reduceMotion ? { y: 0 } : { y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/4 z-0 bottom-[90px] md:bottom-[115px] rotate-6 w-[120px] md:w-[150px]"
        >
          <Image
            src="/chibi-hi.png"
            alt="chibi"
            width={150}
            height={150}
            draggable={false}
            priority
          />
        </motion.div>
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
