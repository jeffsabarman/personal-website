/** @type {import('tailwindcss').Config} */
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        "accent": "var(--color-accent)", // orange
        "accent-light": "var(--color-accent-light)", // light orange
        "primary": "var(--color-primary)" // dark blue
      }
    },
    fontFamily: {
      sans: ['"Poppins"', ...defaultTheme.fontFamily.sans],
    },
    fontSize: {
      sm: "1.2rem",
      base: "1.8rem",
      lg: "2rem",
      xl: "2.4rem",
      "2xl": "4.8rem",
      "3xl": "7.2rem",
    },
  },
  plugins: [],
};
