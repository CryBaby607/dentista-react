/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        accent: "#137fec",
        "background-light": "#ffffff",
        "surface-light": "#f8f9fa",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      spacing: {
        '128': '32rem',
      },
    },
  },
  plugins: [],
}