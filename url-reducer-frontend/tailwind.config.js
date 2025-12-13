// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // 💥 Crucial step for dark mode toggle: Set to 'class'
  darkMode: 'class', 
  
  // 💥 Crucial step for Tailwind to process your files
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Adjust path if your source code is elsewhere
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}