import forms from '@tailwindcss/forms';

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
          DEFAULT: '#B88E2F',
          light: '#D4A84B',
          dark: '#9A7B2A'
        },
        secondary: {
          DEFAULT: '#FFF3E3',
          light: '#FAF3EA'
        },
        dark: '#333333',
        gray: {
          light: '#F4F5F7',
          DEFAULT: '#9F9F9F',
          dark: '#666666'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['Merriweather', 'serif']
      }
    },
  },
  plugins: [forms],
}