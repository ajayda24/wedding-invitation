/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          900: '#05060f',
          800: '#0a0c1b',
          700: '#101329',
        },
        gold: {
          DEFAULT: '#d4af37',
          light: '#f3d98b',
          dark: '#a87f29',
        },
        // Light theme (ivory & gold)
        ivory: {
          50: '#fbf7ee',
          100: '#f7f1e3',
          200: '#efe6d2',
        },
        champagne: {
          DEFAULT: '#e7d3a6',
          dark: '#c9ab6e',
        },
        // Deep gold that reads on a light background
        goldink: {
          DEFAULT: '#9a7420',
          light: '#b8902e',
        },
        ink: {
          900: '#241c12',
          800: '#3a2e22',
          700: '#5a4a36',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        arabic: ['"Amiri"', 'serif'],
      },
    },
  },
  plugins: [],
};
