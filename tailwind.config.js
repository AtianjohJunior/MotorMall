/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dbe7ff',
          200: '#b8d0ff',
          300: '#8ab0ff',
          400: '#5a87ff',
          500: '#3760f5',
          600: '#2745da',
          700: '#2136ad',
          800: '#1f3089',
          900: '#1e2c6d',
          950: '#141a3f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
