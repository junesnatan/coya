/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coya: {
          ivory: '#FAF8F4',
          stone: '#F2EFE9',
          'stone-warm': '#ECE8DF',
          espresso: '#2B1B16',
          forest: '#183D28',
          muted: '#63564F',
          terracotta: '#8F492E',
          'terracotta-dark': '#733822',
          emerald: '#1F6F43',
          copper: '#C28E66',
          'cream-pill': '#EFE2CC',
          hairline: '#E2DBD0',
        },
      },
      fontFamily: {
        script: ['"Alex Brush"', 'cursive'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Geist"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
