/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],

  screens: {
    xs: '320px',
    sm: '375px',
    sml: '500px',
    md: '667px',
    lg: '960px',
    lgl: '1024px',
    xl: '1280px'
  }
} 