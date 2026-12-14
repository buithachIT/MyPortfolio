"use client";

import { PROFILE } from "@/consts/profile";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  { href: PROFILE.github, label: "GitHub", Icon: Github, external: true },
  { href: PROFILE.linkedin, label: "LinkedIn", Icon: Linkedin, external: true },
  {
    href: `mailto:${PROFILE.email}`,
    label: "Email",
    Icon: Mail,
    external: false,
  },
];

export default function FooterSection() {
  return (
    <footer className="bg-white dark:bg-darkbg py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            &copy; {new Date().getFullYear()} Công Thạch. All rights reserved.
          </p>
          <div className="flex gap-4">
            {links.map(({ href, label, Icon, external }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                whileHover={{ scale: 1.1 }}
                className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
