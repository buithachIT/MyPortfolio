"use client";

import { CONTAINER } from "@/consts/layout";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import Image from "next/image";
import { FaGithub, FaHandshake, FaFacebook } from "react-icons/fa";
import { Fragment } from "react";
import { PROFILE } from "@/consts/profile";

/** Renders the small subset of markup used in translations (<br/>, <strong>) without innerHTML. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(<br\s*\/?>|<strong>.*?<\/strong>)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (/^<br/.test(part)) return <br key={i} />;
        const bold = part.match(/^<strong>(.*)<\/strong>$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <Fragment key={i}>{part.replace(/\s*\n\s*/g, " ")}</Fragment>;
      })}
    </>
  );
}

export default function AboutSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="about"
      className={`${CONTAINER} relative justify-between py-16 flex flex-col md:flex-row items-center gap-20 md:gap-10 lg:gap-20 overflow-hidden`}
    >
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex w-full shrink-0 flex-col items-center gap-3 text-center md:w-[300px]"
      >
        <div className="group relative">
          {/* Offset outline behind the photo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-primary/60 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"
          />
          <Image
            src="/me.png"
            width={300}
            height={375}
            alt="Avatar"
            className="relative aspect-[4/5] w-[260px] rounded-3xl object-cover object-top shadow-xl md:w-[280px]"
          />
        </div>
        <h2 className="mt-5 text-balance text-2xl font-bold text-dark dark:text-darktext">
          {t.about.titleHighlight}
        </h2>
        <p className="text-primary font-semibold">Fullstack Developer</p>
        <div className="flex gap-3 mt-2">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="text-primary hover:underline"
          >
            <Mail size={20} />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-primary hover:underline"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={PROFILE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-primary hover:underline"
          >
            <FaFacebook size={20} />
          </a>
        </div>
      </motion.div>
      {/* Description */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-lg text-gray-700 dark:text-gray-300"
      >
        <p>
          <RichText text={t.about.description} />
        </p>
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-2 rounded font-medium mt-4">
          <span className="flex-shrink-0">
            <FaHandshake className="text-base" />
          </span>
          <span>
            <strong>{language === "vn" ? "Kỹ năng mềm" : "Soft skills"}</strong>
            :{" "}
            {language === "vn"
              ? "Hòa đồng, Nhanh chóng thích nghi với môi trường mới."
              : "Sociable, adaptable to new environments."}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
