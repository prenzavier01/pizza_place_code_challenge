/** @type {import('tailwindcss').Config} */

const colors = require('tailwindcss/colors')

module.exports = {
  darkMode: 'class',
  important: true,
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1440px',
    },
    fontFamily: {
      sans: ["Roboto, sans-serif"],
    },
    extend: {
      colors: {
        'primary':'#0f0230',
        'primary-light':'#200565',
        'primary-dark':'#001529',        
        'secondary':'#d53a01',
        'secondary-light':'#f94604',
        'secondary-dark':'#a62f03',        
        'grey':'#7e7e7e',
        'grey-light':'#aaaaaa',
        'grey-dark':'#616161',
        
      }
    },
  },
  plugins: []
}