/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Aquí puedes añadir los colores exactos de tu Figma después
        brand: {
          orange: '#ff5733',
          dark: '#0f172a',
        }
      },
    },
  },
  plugins: [],
}