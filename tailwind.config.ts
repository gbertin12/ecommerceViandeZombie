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
        background: "#f2ede6",
        primary: "#c41818",
        text: "#0a0a0a",
        secondary: "#666666",
        dark: "#1a1a1a",
        warning: "#e8a012",
      },
      fontFamily: {
        anton: ["var(--font-anton)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      boxShadow: {
        brutal: "8px 8px 0 #0a0a0a",
        "brutal-red": "8px 8px 0 #c41818",
        "brutal-sm": "4px 4px 0 #0a0a0a",
      },
    },
  },
  plugins: [],
};

export default config;
