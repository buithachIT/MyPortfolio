"use client";

import { CONTAINER } from "@/consts/layout";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion } from "framer-motion";
import type { ReactElement } from "react";
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiPrisma,
  SiVitest,
  SiDocker,
  SiVuedotjs,
  SiMongodb,
  SiNestjs,
  SiAmazon,
  SiAntdesign,
  SiFramer,
  SiGraphql,
  SiWordpress,
  SiNginx,
  SiGithubactions,
  SiUbuntu,
  SiPython,
} from "react-icons/si";

type Skill = { name: string; icon: ReactElement };
type GroupKey = "frontend" | "backend" | "tools";

const groups: { key: GroupKey; title: string; items: Skill[] }[] = [
  {
    key: "frontend",
    title: "Frontend",
    items: [
      {
        name: "React / Next.js",
        icon: <SiNextdotjs className="text-black dark:text-white" />,
      },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
      { name: "Vue.js", icon: <SiVuedotjs className="text-green-500" /> },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-cyan-400" />,
      },
      { name: "Ant Design", icon: <SiAntdesign className="text-blue-500" /> },
      { name: "Framer Motion", icon: <SiFramer className="text-purple-500" /> },
    ],
  },
  {
    key: "backend",
    title: "Backend",
    items: [
      { name: "Node.js / NestJS", icon: <SiNestjs className="text-red-600" /> },
      { name: "Python", icon: <SiPython /> },
      {
        name: "GraphQL / Apollo",
        icon: <SiGraphql className="text-pink-600" />,
      },
      {
        name: "PostgreSQL / MySQL",
        icon: <SiPostgresql className="text-blue-400" />,
      },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      {
        name: "Prisma / Drizzle",
        icon: <SiPrisma className="text-emerald-500" />,
      },
      {
        name: "WordPress (Headless)",
        icon: <SiWordpress className="text-blue-500" />,
      },
    ],
  },
  {
    key: "tools",
    title: "Tools & DevOps",
    items: [
      { name: "Docker", icon: <SiDocker className="text-blue-500" /> },
      { name: "Nginx", icon: <SiNginx className="text-green-600" /> },
      {
        name: "GitHub Actions",
        icon: <SiGithubactions className="text-blue-400" />,
      },
      { name: "Linux / VPS", icon: <SiUbuntu className="text-orange-600" /> },
      { name: "Vitest / MSW", icon: <SiVitest className="text-yellow-500" /> },
      { name: "AWS / Vercel", icon: <SiAmazon className="text-orange-500" /> },
    ],
  },
];

export default function SkillsSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="skills"
      className="overflow-hidden bg-[#f9fafb] py-20 dark:bg-darkbg"
    >
      <div className={CONTAINER}>
        <h2 className="mb-3 text-center text-4xl font-bold text-black md:text-5xl dark:text-darktext">
          {t.skills.heading}{" "}
          <span className="text-sky-700 dark:text-primary">
            {t.skills.headingHighlight}
          </span>
        </h2>
        <p className="mx-auto mb-14 max-w-xl text-center text-gray-600 dark:text-gray-400">
          {t.skills.subtitle}
        </p>

        <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
          {groups.map((group, index) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <h3 className="border-b-2 border-gray-900 pb-3 text-sm font-semibold uppercase tracking-widest text-gray-900 dark:border-gray-100 dark:text-gray-100">
                {group.key === "tools" ? group.title : t.skills[group.key]}
              </h3>
              <ul>
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-3 border-b border-gray-200 py-3 text-lg text-gray-800 transition-colors hover:text-sky-700 dark:border-darkborder dark:text-gray-200 dark:hover:text-primary"
                  >
                    <span className="text-xl" aria-hidden="true">
                      {skill.icon}
                    </span>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
          {t.skills.footnote}
        </p>
      </div>
    </section>
  );
}
