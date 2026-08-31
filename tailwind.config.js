/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        'off-white': '#EFEFEF',
        red: '#FF0000',
      },
      fontFamily: {
        josefin: ['Josefin Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
