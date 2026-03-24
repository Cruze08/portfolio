/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        dark: "#0F172A",
        bgWhite: "#FFFFFF",
        bgLight: "#F8FAFC",
        accent: "#22C55E"
      },
      fontFamily: {
        heading: ['Inter', 'Poppins', 'sans-serif'],
        body: ['Inter', 'Open Sans', 'sans-serif']
      }
    },
  },
  plugins: [],
}
