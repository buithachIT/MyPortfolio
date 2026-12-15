"use client";

import { CONTAINER } from "@/consts/layout";
import { projects } from "@/consts/project";
import { PROFILE } from "@/consts/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const { language } = useLanguage();
  const t = translations[language].projects;

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#f9fafb] py-20 dark:bg-darkbg"
    >
      <div className={CONTAINER}>
        <div className="mb-16 text-center">
          <h2 className="mb-3 text-4xl font-bold text-black md:text-5xl dark:text-darktext">
            {t.featuredTitle}{" "}
            <span className="text-sky-700 dark:text-primary">
              {t.featuredHighlight}
            </span>
          </h2>
          <p className="mx-auto mb-5 max-w-2xl text-gray-600 dark:text-gray-400">
            {t.intro}
          </p>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 underline-offset-4 hover:underline dark:text-white"
          >
            <FaGithub size={16} aria-hidden="true" />@{PROFILE.username}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <ol className="border-b border-gray-200 dark:border-darkborder">
          {projects.map((project, idx) => {
            const primaryHref = project.demo ?? project.github;
            const image = (
              <Image
                src={project.image}
                alt={project.title}
                width={900}
                height={600}
                draggable={false}
                priority={idx === 0}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            );
            return (
              <motion.li
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="grid items-center gap-8 border-t border-gray-200 py-12 md:grid-cols-[1.1fr_1fr] md:gap-12 dark:border-darkborder"
              >
                {/* Screenshot */}
                <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm dark:border-darkborder dark:bg-darkcard">
                  {primaryHref ? (
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={project.title}
                      className="block dark:brightness-90"
                    >
                      {image}
                    </a>
                  ) : (
                    <div className="dark:brightness-90">{image}</div>
                  )}
                </div>

                {/* Details */}
                <div>
                  <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                    <span className="tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {project.featured && (
                      <span className="text-sky-700 dark:text-primary">
                        {t.featuredBadge}
                      </span>
                    )}
                  </p>
                  <h3 className="text-2xl font-bold leading-tight text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">
                    {project.description}
                  </p>

                  <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                    {project.tech.join(" · ")}
                  </p>

                  {project.features && (
                    <ul className="mt-5 grid gap-x-6 gap-y-1.5 text-sm text-gray-700 sm:grid-cols-2 dark:text-gray-300">
                      {project.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex gap-2">
                          <Check
                            size={16}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-sky-700 px-5 py-2 text-sm font-medium text-white transition hover:bg-sky-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                      >
                        {t.liveDemo}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-800 transition hover:border-gray-900 dark:border-darkborder dark:text-gray-200 dark:hover:border-gray-400"
                      >
                        <FaGithub size={16} aria-hidden="true" />
                        {t.github}
                      </a>
                    )}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
