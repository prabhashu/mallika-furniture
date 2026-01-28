
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0047AB', // Royal Blue
          hover: '#003580',
        },
        accent: {
          DEFAULT: '#FFD700', // Mallika Yellow
          hover: '#E6C200',
        },
        danger: {
          DEFAULT: '#D32F2F', // Sale Red
        },
        dark: {
          DEFAULT: '#1A1A1A', // Showroom Black
          light: '#333333',
        },
        light: {
          DEFAULT: '#F5F5F5',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
