import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#08090C",
        panel: "#12141A",
        panel2: "#181B22",
        line: "#232733",
        signal: "#4CC9F0",
        pulse: "#8B7CFF",
        ember: "#FF8C5A",
        hi: "#EDEFF3",
        lo: "#8B90A0",
        lo2: "#5A5F6E",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, transparent 0%, rgba(76,201,240,0.04) 50%, transparent 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
