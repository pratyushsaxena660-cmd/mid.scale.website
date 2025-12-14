/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        secondary: '#4A90E2',
        accent: '#FFFFFF',
        'ui-grey-light': '#F2F2F2',
        'ui-grey': '#D9D9D9',
        highlight: '#7FDBFF',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'SF Pro Display', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'grid': '8px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}

