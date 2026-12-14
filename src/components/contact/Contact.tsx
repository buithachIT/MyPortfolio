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
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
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
  const infoCards = [
    {
      Icon: Mail,
      label: c.emailLabel,
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    { Icon: MapPin, label: c.locationLabel, value: PROFILE.location },
    {
      Icon: Github,
      label: c.githubLabel,
      value: `@${PROFILE.username}`,
      href: PROFILE.github,
    },
    {
      Icon: Linkedin,
      label: c.linkedinLabel,
      value: PROFILE.name,
      href: PROFILE.linkedin,
    },
  ];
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
    <div className="min-h-screen bg-gradient-to-b from-[#f9fafb] to-[#e0e7ef] dark:from-darkbg dark:to-[#22223b] py-20">
      <div className={CONTAINER}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {c.headingPrefix}{" "}
            <span className="text-sky-700 dark:text-primary">
              {c.headingHighlight}
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            {c.intro}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-darkbg rounded-2xl shadow-xl p-8"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
              noValidate
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  {c.name}
                </label>
                <input
                  type="text"
                  id="name"
                  autoComplete="name"
                  {...register("name")}
                  aria-invalid={!!errors.name}
                  className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-darkbg text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition ${
                    errors.name
                      ? "border-red-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  placeholder={c.namePlaceholder}
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-sm text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  {c.email}
                </label>
                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  inputMode="email"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                  className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-darkbg text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition ${
                    errors.email
                      ? "border-red-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  {c.message}
                </label>
                <textarea
                  id="message"
                  {...register("message")}
                  aria-invalid={!!errors.message}
                  rows={6}
                  className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-darkbg text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition resize-none ${
                    errors.message
                      ? "border-red-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  placeholder={c.messagePlaceholder}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-4 py-3 rounded-lg">
                  <CheckCircle size={18} />
                  <span className="text-sm">{c.success}</span>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-3 rounded-lg">
                  <AlertCircle size={18} />
                  <span className="text-sm">{c.error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-primary text-white py-3 px-6 rounded-lg hover:bg-primary/90 transition font-medium flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> {c.sending}
                  </>
                ) : (
                  <>
                    <Send size={20} /> {c.send}
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {infoCards.map(({ Icon, label, value, href }) => (
                <div
                  key={label}
                  className="bg-white dark:bg-darkbg rounded-2xl shadow-xl p-6 flex items-center space-x-4"
                >
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Icon
                      className="w-6 h-6 text-sky-700 dark:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {label}
                    </h3>
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-gray-600 dark:text-gray-300 hover:text-primary break-words"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-gray-600 dark:text-gray-300">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-darkbg rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                {c.socialTitle}
              </h3>
              <div className="flex space-x-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg hover:bg-primary/10 transition"
                >
                  <Github className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg hover:bg-primary/10 transition"
                >
                  <Linkedin className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
