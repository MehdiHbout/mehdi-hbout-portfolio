import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#102E47",
          deep: "#0B2133",
          mid: "#173E62",
        },
        gold: {
          DEFAULT: "#C5A46D",
          soft: "#D4BC8E",
        },
        canvas: "#F5F7FA",
        ink: {
          DEFAULT: "#182533",
          muted: "#526477",
        },
        line: "#D5DDE6",
        paper: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-source-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      boxShadow: {
        quiet: "0 1px 2px rgba(16, 46, 71, 0.06)",
        lifted: "0 10px 30px -16px rgba(16, 46, 71, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
