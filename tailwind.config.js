/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#6366F1",
        "secondary": "#C084FC",
        "tertiary": "#22D3EE",
        "background": "#F8FAFC",
        "on-primary": "#ffffff",
        "on-secondary": "#000000",
        "on-tertiary": "#000000",
        "surface": "#ffffff",
        "outline": "#000000",
      },
      fontFamily: {
        "headline": ["Space Grotesk", "sans-serif"],
        "body": ["Manrope", "sans-serif"],
        "label": ["Manrope", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "0px",
        xl: "0px",
        full: "9999px",
      },
    },
  },
  plugins: [],
};
