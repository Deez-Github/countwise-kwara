/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f1ff',
          100: '#cce3ff',
          200: '#99c7ff',
          300: '#66aaff',
          400: '#338eff',
          500: '#0072ff',
          600: '#005dd9',
          700: '#0048a3',
          800: '#00336d',
          900: '#001e37',
        },
        secondary: {
          50: '#e6fcf5',
          100: '#ccf8eb',
          200: '#99f1d7',
          300: '#66eac3',
          400: '#33e3af',
          500: '#00dca5',
          600: '#00b88a',
          700: '#00946f',
          800: '#007054',
          900: '#004c39',
        },
      },
    },
  },
  plugins: [],
}