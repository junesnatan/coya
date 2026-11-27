/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coya: {
          ivory: '#FAF8F4',
          stone: '#ECE8DF',
          espresso: '#2B1B16',
          muted: '#665750',
          terracotta: '#8F492E',
          'terracotta-dark': '#733822',
          emerald: '#1F6F43',
          copper: '#C28E66',
          hairline: '#E2DBD0',
        },
      },
      fontFamily: {
        script: ['"Alex Brush"', 'cursive'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
