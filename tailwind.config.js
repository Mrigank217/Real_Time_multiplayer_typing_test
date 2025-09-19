/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // → match any .js/.jsx/.ts/.tsx in src and all sub-folders
    "./src/**/*.{js,jsx,ts,tsx}",
    // Optional: if you have plain .html files
    "./public/*.html",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}