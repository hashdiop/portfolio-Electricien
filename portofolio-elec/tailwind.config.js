/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        volt: '#FFD700',
        spark: '#FFA500',
        'dark-circuit': '#0a0e17',
        wire: '#1e293b',
        current: '#22d3ee',
      },
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
