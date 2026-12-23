/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        igc: {
          navy: '#0a2558',
          navyLight: '#143a7a',
          blue: '#0d3b86',
          sky: '#6d9ee1',
          ice: '#edf3fc',
          gold: '#f5c542',
          coral: '#0d3b86',
          coralDark: '#092a61',
          light: '#f4f7fc',
        },
      },
      fontFamily: {
        display: ['"Karla"', 'sans-serif'],
        sans: ['"Karla"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 16px rgba(10, 37, 88, 0.06)',
        phone: '0 24px 60px rgba(7, 15, 40, 0.25)',
      },
    },
  },
  plugins: [],
};
