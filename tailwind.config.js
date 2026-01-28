/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        todoist: {
          red: '#DC4C3E',
          hover: '#C3392C',
          text: '#202020',
          grey: '#808080',
          bg: '#FAFAFA',
          sidebar: '#FAFAFA',
          border: '#EEEEEE'
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', "Segoe UI", 'Roboto', 'Helvetica', 'Arial', 'sans-serif', "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"],
      }
    },
  },
  plugins: [],
}
