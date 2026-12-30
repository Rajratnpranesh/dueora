import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#102B29", deep: "#0A1F1D", soft: "#183936", line: "#2A4B47" },
        mint: { DEFAULT: "#B5E8C8", deep: "#27704B" },
        ivory: { DEFAULT: "#F6F5EE", dim: "#ECEADF" },
        gold: "#D5B078",
        ink: "#142A25",
        muted: "#52635B",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { site: "76rem" },
      letterSpacing: { tightest: "-0.04em" },
    },
  },
  plugins: [],
};
export default config;
