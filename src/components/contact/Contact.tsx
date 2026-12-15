"use client";

import { CONTAINER } from "@/consts/layout";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { PROFILE } from "@/consts/profile";

type Messages = (typeof translations)["en"];
import emailjs from "@emailjs/browser";
import { yupResolver } from "@hookform/resolvers/yup";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  AlertCircle,
  CheckCircle,
  Loader2,
  Send,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const buildSchema = (v: Messages["contact"]["validation"]) =>
  yup.object({
    name: yup.string().required(v.nameRequired).min(2, v.nameMin),
    email: yup.string().required(v.emailRequired).email(v.emailInvalid),
    message: yup.string().required(v.messageRequired).min(10, v.messageMin),
  });

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const c = t.contact;
  const schema = useMemo(() => buildSchema(c.validation), [c.validation]);
  const infoRows = [
    {
      label: c.emailLabel,
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    { label: c.locationLabel, value: PROFILE.location },
    {
      label: c.githubLabel,
      value: `@${PROFILE.username}`,
      href: PROFILE.github,
    },
    {
      label: c.linkedinLabel,
      value: PROFILE.name,
      href: PROFILE.linkedin,
    },
  ];

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-gray-900 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-sky-600 dark:bg-darkbg dark:text-white ${
      hasError ? "border-red-500" : "border-gray-300 dark:border-darkborder"
    }`;
  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300";
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: yupResolver(schema) });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] py-20 dark:bg-darkbg">
      <div className={CONTAINER}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-3 text-4xl font-bold text-gray-900 md:text-5xl dark:text-white">
            {c.headingPrefix}{" "}
            <span className="text-sky-700 dark:text-primary">
              {c.headingHighlight}
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            {c.intro}
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <ul className="border-b border-gray-200 dark:border-darkborder">
              {infoRows.map(({ label, value, href }) => {
                const inner = (
                  <>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                        {label}
                      </span>
                      <span className="mt-1 block break-words text-lg font-medium text-gray-900 dark:text-white">
                        {value}
                      </span>
                    </span>
                    {href && (
                      <ArrowUpRight
                        size={20}
                        aria-hidden="true"
                        className="shrink-0 text-gray-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-700 dark:group-hover:text-primary"
                      />
                    )}
                  </>
                );
                const rowClass =
                  "group flex items-center justify-between gap-4 border-t border-gray-200 py-5 dark:border-darkborder";
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={rowClass}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={rowClass}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 dark:border-darkborder dark:bg-darkcard"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
              noValidate
            >
              <div>
                <label htmlFor="name" className={labelClass}>
                  {c.name}
                </label>
                <input
                  type="text"
                  id="name"
                  autoComplete="name"
                  {...register("name")}
                  aria-invalid={!!errors.name}
                  className={fieldClass(!!errors.name)}
                  placeholder={c.namePlaceholder}
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-sm text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  {c.email}
                </label>
                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  inputMode="email"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                  className={fieldClass(!!errors.email)}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>
                  {c.message}
                </label>
                <textarea
                  id="message"
                  rows={6}
                  {...register("message")}
                  aria-invalid={!!errors.message}
                  className={`${fieldClass(!!errors.message)} resize-none`}
                  placeholder={c.messagePlaceholder}
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-sm text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                >
                  <CheckCircle size={18} aria-hidden="true" />
                  <span className="text-sm">{c.success}</span>
                </div>
              )}
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                >
                  <AlertCircle size={18} aria-hidden="true" />
                  <span className="text-sm">{c.error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-sky-700 px-6 py-3 font-medium text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
              >
                {status === "sending" ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    {c.sending}
                  </>
                ) : (
                  <>
                    <Send size={18} aria-hidden="true" />
                    {c.send}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
