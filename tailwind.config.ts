import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B2545", "navy-2": "#13335C", "navy-3": "#1B4375",
        gold: "#E8A317", "gold-soft": "#F2B93B", "gold-deep": "#9A5B00",
        paper: "#F3F5F8", sand: "#E6EBF2", rule: "#CBD3DF",
        "text-soft": "#4A5B75", "on-navy-soft": "#B7C4D6",
      },
      fontFamily: {
        display: ["var(--font-display)", "Helvetica Neue", "Arial", "sans-serif"],
        text: ["var(--font-text)", "Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
