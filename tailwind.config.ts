import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: { soft: "0 24px 80px rgba(0,0,0,0.08)" },
      borderRadius: { huge: "2rem" },
    },
  },
  plugins: [],
};
export default config;
