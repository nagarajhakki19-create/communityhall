/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F2342',
          50: '#EEF3FA',
          100: '#D4E0F2',
          600: '#1B365D',
          700: '#152B4D',
          800: '#0F2342',
          900: '#09162B',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          dark: '#F0E9DC',
          border: '#E5DDD0',
        },
        accent: {
          DEFAULT: '#1F7A5A',
          light: '#E8F5F0',
          hover: '#176147',
        },
        primary: {
          50: '#EEF3FA',
          100: '#D4E0F2',
          500: '#1B365D',
          600: '#0F2342',
          700: '#09162B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
