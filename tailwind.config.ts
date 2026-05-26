import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#fff3e7",
        ink: "#030302",
        linen: "#f7f7f7",
        cloud: "#efefef",
        ash: "#e1e1e1",
        stone: "#bebbba",
        graphite: "#41413f",
        mint: "#9bd8a9",
        marigold: "#fde99b",
        periwinkle: "#b8caf5",
      },
      fontFamily: {
        serif: ["var(--font-lora)", "Lora", "serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      boxShadow: {
        scrapbook: "rgba(0,0,0,0.01) 0px 50px 40px 0px, rgba(0,0,0,0.02) 0px 50px 40px 0px, rgba(0,0,0,0.05) 0px 20px 40px 0px, rgba(0,0,0,0.08) 0px 3px 10px 0px",
        "scrapbook-hover": "rgba(0,0,0,0.1) 0px 12px 12px 2px, rgba(0,0,0,0.06) 0px 2px 4px -1px",
      },
      borderRadius: {
        "3xl": "24px",
        "4xl": "30px",
        "5xl": "36px",
      },
    },
  },
  plugins: [],
};

export default config;
