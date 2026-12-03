import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#071522",
        navy: "#0C2032",
        panel: "#112B40",
        orange: "#FF6B35",
        cream: "#F5F7F8",
        muted: "#9AAAB7"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Arial", "sans-serif"],
        display: ["var(--font-space)", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 18px 60px rgba(255,107,53,.22)"
      }
    }
  },
  plugins: []
};
export default config;
