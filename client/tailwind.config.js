/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0edff',
          100: '#e0dbff',
          200: '#c5baff',
          300: '#a08bff',
          400: '#7b5cf0',
          500: '#5a32d9',
          600: '#4B1FD9',
          700: '#3a14b0',
          800: '#2d0f8a',
          900: '#1e0a5e',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
