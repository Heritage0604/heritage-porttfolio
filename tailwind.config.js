/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: "#1d1d1f", soft: "#6e6e73" },
        canvas: { DEFAULT: "#ffffff", alt: "#f5f5f7" },
        accent: { DEFAULT: "#0071e3", hover: "#0077ed", dark: "#2997ff" },
      },
      transitionTimingFunction: { apple: "cubic-bezier(0.28, 0.11, 0.32, 1)", spring: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
