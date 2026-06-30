/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0C5A30', // Logo Deep Green
          light: '#0E6E3B',   // Logo Light Green
          dark: '#063C1D',    // Logo Dark Green
        },
        secondary: {
          DEFAULT: '#8A6D2C', // Logo Gold Bronze
          light: '#A28135',
          dark: '#5E481A',
        },
        accent: {
          DEFAULT: '#D1A128', // Logo Shiny Gold
          light: '#F7D25E',
          dark: '#9E7411',
        },
        cream: {
          DEFAULT: '#FAF9F6', // Off-white Background
          dark: '#F5F2EB', // Neutral Light
        },
        charcoal: '#1A2920', // Deep Forest-Charcoal (Body text)
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(27, 94, 32, 0.1)',
        'premium-hover': '0 20px 40px -15px rgba(27, 94, 32, 0.15)',
      }
    },
  },
  plugins: [],
}
