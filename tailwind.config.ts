import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAFAF8",
        forest: "#2D5A27",
        gold: "#C9A96E",
        sage: "#7A9E7E",
        ink: "#2C2C2C",
        mint: "#F0F5EE",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        leaf: "0 20px 40px -18px rgba(45, 90, 39, 0.35)",
        card: "0 8px 24px -12px rgba(44, 44, 44, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
