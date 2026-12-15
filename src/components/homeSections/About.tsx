"use client";

import { CONTAINER } from "@/consts/layout";
import { PROFILE } from "@/consts/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion } from "framer-motion";
import { Code2, Gauge, Mail, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const highlightIcons = [Code2, Gauge, Users];

const socials = [
  {
    href: `mailto:${PROFILE.email}`,
    label: "Email",
    Icon: Mail,
    external: false,
  },
  { href: PROFILE.github, label: "GitHub", Icon: FaGithub, external: true },
  {
    href: PROFILE.linkedin,
    label: "LinkedIn",
    Icon: FaLinkedin,
    external: true,
  },
  {
    href: PROFILE.facebook,
    label: "Facebook",
    Icon: FaFacebook,
    external: true,
  },
];

export default function AboutSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="about" className="py-20">
      <div className={CONTAINER}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center text-4xl font-bold text-black md:text-5xl dark:text-darktext"
        >
          {t.about.heading}{" "}
          <span className="text-sky-700 dark:text-primary">
            {t.about.headingHighlight}
          </span>
        </motion.h2>

        <div className="grid items-start gap-12 md:grid-cols-[300px_1fr] lg:gap-16">
          {/* Profile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex w-full max-w-[300px] flex-col items-center text-center"
          >
            <div className="relative w-full">
              <Image
                src="/me.png"
                width={300}
                height={375}
                alt={t.about.titleHighlight}
                className="relative aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-xl ring-1 ring-black/5 dark:ring-white/10 dark:brightness-90"
              />
            </div>
            <h3 className="mt-6 text-balance text-2xl font-bold text-gray-900 dark:text-white">
              {t.about.titleHighlight}
            </h3>
            <p className="mt-1 font-semibold text-sky-700 dark:text-primary">
              {t.hero.role}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {t.about.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-sky-800 dark:text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-8"
          >
            <p className="text-xl leading-relaxed text-gray-800 md:text-2xl dark:text-gray-200">
              {t.about.intro}
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              {t.about.highlights.map((item, i) => {
                const Icon = highlightIcons[i];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-darkborder dark:bg-darkcard"
                  >
                    <div className="mb-3 inline-flex rounded-xl bg-primary/10 p-2.5 text-sky-700 dark:text-primary">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h4 className="mb-1 font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-6 py-2.5 font-medium text-white shadow transition hover:bg-sky-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
              >
                <Mail size={18} aria-hidden="true" />
                {t.about.cta}
              </Link>
              <div className="flex gap-2">
                {socials.map(({ href, label, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="rounded-lg border border-gray-200 p-2.5 text-gray-600 transition hover:border-primary hover:text-sky-700 dark:border-darkborder dark:text-gray-300 dark:hover:text-primary"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
