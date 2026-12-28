/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cinzel"', 'Georgia', 'serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#e11d48',
          dark: '#be123c',
          light: '#fb7185',
        },
        obsidian: {
          950: '#050508',
          900: '#090910',
          850: '#100d18',
          800: '#181322',
        },
      },
    },
  },
  plugins: [],
}
