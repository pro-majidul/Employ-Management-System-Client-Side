/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Dark mode is driven by the `dark` class on <html> (see Provider + index.html)
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#17213A',
          50: '#F4F6FA',
          100: '#E6EAF2',
          200: '#C9D0DE',
          300: '#9CA6BC',
          400: '#6B7690',
          500: '#4A5570',
          600: '#333E58',
          700: '#253049',
          800: '#17213A',
          900: '#111A2E',
          950: '#0B1222',
        },
        paper: '#F6F7F9',
        line: {
          DEFAULT: '#E2E5EB',
          dark: '#26314B',
        },
        brand: {
          DEFAULT: '#3445C4',
          50: '#EEF0FC',
          100: '#DDE1F9',
          200: '#BBC3F2',
          300: '#929EE8',
          400: '#6474DA',
          500: '#4555CF',
          600: '#3445C4',
          700: '#2A38A0',
          800: '#232F7F',
          900: '#1E2866',
        },
        amber: {
          DEFAULT: '#E39B2D',
          50: '#FDF6EA',
          100: '#FAEACB',
          300: '#F0C277',
          500: '#E39B2D',
          600: '#C27F1C',
          700: '#9A6316',
        },
        success: {
          DEFAULT: '#1F8A5B',
          50: '#E9F6EF',
          600: '#1F8A5B',
          700: '#196F49',
        },
        danger: {
          DEFAULT: '#C23B36',
          50: '#FCECEB',
          600: '#C23B36',
          700: '#A0302C',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        pop: '0 12px 32px -12px rgba(23, 33, 58, 0.28)',
      },
    },
  },
  plugins: [],
}
