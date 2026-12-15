"use client";

import { CONTAINER } from "@/consts/layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { getExperiences } from "@/utils/experience";
import { motion } from "framer-motion";
import { ArrowRight, Award, Check, MapPin } from "lucide-react";
import Link from "next/link";

export default function ExperienceSection() {
  const { language } = useLanguage();
  const t = translations[language];
  const experiences = getExperiences(language);

  return (
    <section id="experience" className="bg-white py-20 dark:bg-darkbg">
      <div className={CONTAINER}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="mb-3 text-4xl font-bold text-gray-900 md:text-5xl dark:text-white">
            {t.experience.heading}{" "}
            <span className="text-sky-700 dark:text-primary">
              {t.experience.headingHighlight}
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-gray-600 dark:text-gray-400">
            {t.experience.subtitle}
          </p>
        </motion.div>

        <ol className="border-b border-gray-200 dark:border-darkborder">
          {experiences.map((exp, index) => {
            const isCurrent = /present/i.test(exp.duration);
            const isFirst = index === 0;
            const isLast = index === experiences.length - 1;
            return (
              <motion.li
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group -mx-4 grid gap-4 rounded-2xl border-t border-gray-200 px-4 py-10 transition-colors hover:bg-gray-50 md:grid-cols-[200px_20px_1fr] md:gap-8 dark:border-darkborder dark:hover:bg-darkcard/60"
              >
                {/* When / where */}
                <div className="text-sm md:sticky md:top-28 md:self-start">
                  {isCurrent && (
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                      />
                      {t.experience.current}
                    </span>
                  )}
                  <p className="font-semibold tabular-nums text-gray-900 dark:text-gray-100">
                    {exp.duration}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                    <MapPin size={14} aria-hidden="true" />
                    {exp.location}
                  </p>
                </div>

                {/* Timeline rail */}
                <div aria-hidden="true" className="relative hidden md:block">
                  <span
                    className={`absolute left-1/2 w-px -translate-x-1/2 bg-gray-300 dark:bg-darkborder ${
                      isFirst ? "top-[3.1rem]" : "-top-10"
                    } ${isLast ? "h-[3.1rem]" : "-bottom-10"}`}
                  />
                  <span
                    className={`absolute left-1/2 top-[2.7rem] h-3 w-3 -translate-x-1/2 rounded-full border-2 transition-transform group-hover:scale-125 ${
                      isCurrent
                        ? "border-sky-700 bg-sky-700 ring-4 ring-sky-700/20 dark:border-primary dark:bg-primary dark:ring-primary/20"
                        : "border-gray-400 bg-white dark:border-gray-500 dark:bg-darkbg"
                    }`}
                  />
                </div>

                {/* What */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {exp.position}
                  </h3>
                  <p className="mt-1 font-medium text-sky-700 dark:text-primary">
                    {exp.company}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-gray-700 dark:text-gray-300">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-4 shrink-0 bg-gray-400 dark:bg-gray-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.achievements.length > 0 && (
                    <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4 dark:border-darkborder dark:bg-darkcard">
                      <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                        <Award size={14} aria-hidden="true" />
                        {t.experience.achievements}
                      </p>
                      <ul className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex gap-2">
                            <Check
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <ul
                    aria-label={t.experience.technologies}
                    className="mt-6 flex flex-wrap gap-2"
                  >
                    {exp.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-gray-200 px-2.5 py-1 text-xs font-medium text-gray-600 dark:border-darkborder dark:text-gray-400"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ol>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-medium text-gray-900 underline-offset-4 hover:underline dark:text-white"
          >
            {t.experience.workTogether}
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
