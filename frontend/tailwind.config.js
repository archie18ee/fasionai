// frontend/tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // This content array tells Tailwind to scan all React files for classes
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}