/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8",
        ink: "#0E0E0C",
        charcoal: "#2E2E28",
        muted: "#6E6E64",
        line: "#E3E3DB",
      },
      fontFamily: {
        sans: ['"Inter Tight"', '"Helvetica Neue"', "Helvetica", "Arial", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", '"Times New Roman"', "serif"],
      },
    },
  },
  plugins: [],
};
