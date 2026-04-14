import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#101114",
          900: "#181a1f",
          800: "#2c3139",
          700: "#46505d",
          600: "#647182",
          500: "#8994a4",
          400: "#b0b7c2",
          300: "#d0d5dd",
          200: "#e6e9ee",
          100: "#f3f4f6"
        },
        sand: "#f7f3eb",
        paper: "#fbfaf8"
      },
      fontFamily: {
        sans: ["'Instrument Sans'", "system-ui", "sans-serif"],
        display: ["'Cormorant Garamond'", "Georgia", "serif"]
      },
      boxShadow: {
        card: "0 18px 60px rgba(16, 17, 20, 0.08)",
        badge: "0 10px 30px rgba(16, 17, 20, 0.08)"
      },
      letterSpacing: {
        subtle: "0.14em"
      }
    }
  },
  plugins: [],
};

export default config;
