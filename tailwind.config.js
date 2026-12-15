/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      backgroundImage: {
        "day-sky":
          "linear-gradient(to bottom, #a3d9ff 0%, #c4e8ff 55%, #e8f6ff 100%)",
        "night-sky":
          "linear-gradient(to bottom, #0b1020 0%, #141c36 55%, #1b2440 100%)",
      },
      colors: {
        primary: "rgb(var(--primary) / <alpha-value>)", // sky-500 (light) / sky-400 (dark)
        darkbg: "#14151a", // Dark page background
        darkcard: "#1c1e25", // Dark card surface (one step above darkbg)
        darkborder: "#2a2d36", // Dark borders / chips
        darknav: "#0b1020", // Dark navbar (matches top of the night sky)
        darktext: "#ffffff", // White text for dark mode
        darktextSecondary: "rgba(255, 255, 255, 0.7)", // Secondary text with opacity
        accent: "#facc15", // Vàng sáng
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
    },
  },
  plugins: [],
};
