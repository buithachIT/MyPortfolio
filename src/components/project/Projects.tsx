"use client";

import { CONTAINER } from "@/consts/layout";

import { projects } from "@/consts/project";
import { PROFILE } from "@/consts/profile";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const { language } = useLanguage();
  const t = translations[language].projects;

  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-b from-[#f9fafb] to-[#e0e7ef] dark:from-darkbg dark:to-[#22223b] py-20"
    >
      <div className="flex flex-col items-center mb-10">
        <Image
          src={PROFILE.avatar}
          alt={PROFILE.username}
          width={80}
          height={80}
          className="rounded-full border-4 border-primary shadow-lg mb-3"
        />
        <div className="text-lg font-semibold text-black dark:text-white">
          {PROFILE.name}{" "}
          <span className="text-primary">@{PROFILE.username}</span>
        </div>
        <div className="text-gray-600 dark:text-gray-300 text-sm mb-2">
          {t.bio}
        </div>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-black text-white rounded hover:bg-primary transition text-sm font-medium shadow"
        >
          <FaGithub size={18} aria-hidden="true" /> {t.viewGithub}
        </a>
      </div>
      <h2
        className={`${CONTAINER} text-4xl md:text-5xl font-bold text-center text-black dark:text-darktext mb-12`}
      >
        {t.featuredTitle}{" "}
        <span className="text-sky-700 dark:text-primary">
          {t.featuredHighlight}
        </span>
      </h2>
      <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto px-4">
        {t.intro}
      </p>
      <div className={`${CONTAINER} grid grid-cols-1 md:grid-cols-2 gap-8`}>
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <motion.div
              className="relative bg-white dark:bg-darkbg rounded-2xl shadow-lg overflow-hidden group border border-gray-200 dark:border-gray-700 hover:border-primary/30 transition-colors hover:shadow-xl h-full"
              whileHover={{ scale: 1.015, y: -3 }}
              whileTap={{ scale: 0.99 }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 24,
                mass: 0.6,
              }}
            >
              <div className="h-48 w-full overflow-hidden bg-[#2563eb] flex items-center justify-center relative">
                {project.featured && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full shadow-lg">
                      {t.featuredBadge}
                    </span>
                  </div>
                )}
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="object-contain w-full h-full"
                  draggable={false}
                  priority={idx === 0}
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h3 className="text-xl font-semibold text-black dark:text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 bg-primary/10 text-sky-800 dark:text-primary text-xs rounded font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {project.features && (
                  <div className="mb-3">
                    <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {t.keyFeatures}
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex gap-3 mt-auto">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-sky-700 text-white rounded hover:bg-sky-800 transition text-xs font-semibold shadow"
                    >
                      {t.liveDemo}
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 border border-primary text-primary rounded hover:bg-primary hover:text-white transition text-xs font-semibold"
                    >
                      {t.github}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
