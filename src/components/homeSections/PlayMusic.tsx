"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { FaPlay, FaPause, FaMusic } from "react-icons/fa";

export default function PlayMusicSection() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];
  const reduceMotion = useReducedMotion();

  const handleToggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      // Autoplay blocked or file failed to load: stay in the "paused" state.
      setPlaying(false);
    }
  };

  return (
    <section className="playmusic flex flex-col items-center justify-center py-8">
      <div className="mb-4 flex items-center gap-2">
        <FaMusic className="text-primary" aria-hidden="true" />
        <span className="text-lg font-medium">{t.playmusic.question}</span>
      </div>
      <motion.button
        type="button"
        onClick={handleToggleMusic}
        aria-pressed={playing}
        className={`
          mt-5 mb-10
          flex items-center gap-3 px-8 py-3
          text-lg font-bold rounded-full
          shadow-md transition-all duration-300
          border-2 border-primary
          dark:border-darktextSecondary
          dark:shadow-sm-darktextSecondary
          ${
            playing
              ? "bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-white"
              : "bg-sky-700 text-white hover:bg-gradient-to-r hover:from-sky-700 hover:to-blue-500"
          }
          hover:scale-105 active:scale-95
        `}
        animate={
          playing && !reduceMotion ? { scale: [1, 1.12, 1] } : { scale: 1 }
        }
        transition={
          playing && !reduceMotion
            ? { duration: 0.7, repeat: Infinity, ease: "easeInOut" }
            : {}
        }
      >
        <span className="text-xl" aria-hidden="true">
          {playing ? <FaPause /> : <FaPlay />}
        </span>
        <span>{playing ? t.playmusic.pause : t.playmusic.play}</span>
      </motion.button>
      <audio ref={audioRef} src="/chill.mp3" loop preload="none" />
    </section>
  );
}
