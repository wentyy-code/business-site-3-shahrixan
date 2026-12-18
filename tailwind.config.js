/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#F7F0E6',
        paper: '#FFFDF8',
        brick: '#8E3524',
        saffron: '#D79A4A',
        charcoal: '#2A1A13',
        olive: '#6C7447',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Golos Text"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
