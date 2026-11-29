/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        tesla: {
          black: '#000000',
          dark: '#171a20',
          gray: '#393c41',
          light: '#f4f4f4',
        }
      }
    },
  },
  plugins: [],
}