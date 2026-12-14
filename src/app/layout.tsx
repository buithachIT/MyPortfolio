import type { Metadata, Viewport } from "next";
import { Dancing_Script, Outfit } from "next/font/google";
import { cookies } from "next/headers";
import { ThemeProvider } from "next-themes";
import "../styles/global.css";
import Navbar from "@/components/Navbar";
import { PROFILE, SITE_URL } from "@/consts/profile";
import { LANGUAGE_COOKIE } from "@/consts/language";
import { LanguageProvider } from "@/contexts/LanguageContext";
import type { Language } from "@/translations";
import ProgressBarProvider from "@/contexts/ProgressBarProvider";
import { Analytics } from "@vercel/analytics/next";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-outfit",
});

const script = Dancing_Script({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["600"],
  variable: "--font-script",
});

const TITLE = `Portfolio - ${PROFILE.name}`;
const DESCRIPTION = "Portfolio cá nhân - Fullstack Developer, UI/UX Enthusiast";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${PROFILE.name}` },
  description: DESCRIPTION,
  icons: { icon: "/logo-round.png", apple: "/logo-round.png" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    siteName: TITLE,
    images: [{ url: "/logo-round.png", alt: PROFILE.name }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/logo-round.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#a3d9ff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieLang = (await cookies()).get(LANGUAGE_COOKIE)?.value;
  const language: Language = cookieLang === "vn" ? "vn" : "en";

  return (
    <html lang={language === "vn" ? "vi" : "en"} suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${script.variable} font-sans antialiased bg-white text-black dark:bg-darkbg dark:text-darktext`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider initialLanguage={language}>
            <Navbar />
            <ProgressBarProvider>{children}</ProgressBarProvider>
            <Analytics />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
