import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#06080E",
          900: "#0A0D15",
          800: "#10141F",
          700: "#191E2C",
          600: "#242A3B",
        },
        gold: {
          300: "#F2D896",
          400: "#E8C268",
          500: "#D4A843",
          600: "#A87F2A",
        },
        indigoX: {
          400: "#8C96F5",
          500: "#6E7BF2",
          600: "#5560D8",
        },
        cream: "#F2F1EC",
        muted: "#8B90A0",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(232,194,104,0.25)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 50px -30px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(110,123,242,0.13), transparent)",
      },
    },
  },
  plugins: [],
};
export default config;
