import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        sumi: "#1f2937",
        mist: "#f5f7f8",
        line: "#e5e7eb",
        accent: "#0f766e",
        vermilion: "#d9480f",
        gold: "#b7791f"
      },
      boxShadow: {
        soft: "0 14px 40px rgba(17, 24, 39, 0.08)",
        lift: "0 18px 60px rgba(15, 118, 110, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
