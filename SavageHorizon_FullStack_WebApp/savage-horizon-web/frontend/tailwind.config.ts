import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0E3B2E",
          dark: "#08251C",
          light: "#185241",
        },
        ember: {
          DEFAULT: "#E8651A",
          dark: "#C85212",
        },
        gold: {
          DEFAULT: "#F6B731",
          soft: "#FAD27A",
        },
        sand: {
          DEFAULT: "#F5E9D2",
          light: "#FAF5EA",
          dark: "#E5D6BA",
        },
        clay: {
          DEFAULT: "#A8421B",
          dark: "#853112",
        },
        bush: {
          DEFAULT: "#17201C",
          soft: "#33423B",
        },
      },
      fontFamily: {
        display: ["var(--font-anton)", "Anton", "sans-serif"],
        sans: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Fraunces", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
