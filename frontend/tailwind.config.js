/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Palette: white, maroon, burgundy and black (plus two neutrals for quiet surfaces and text)
      colors: {
        white: '#FFFFFF',     // page background
        mist: '#F6F2F2',      // alternate section background
        ink: '#0B0B0B',       // black: text, dark sections
        muted: '#6E6666',     // secondary text
        burgundy: '#800020',  // primary accent: buttons, active states
        maroon: '#4D0C14',    // deep accent: dark bands, hover states
        border: '#E4DADA',    // thin lines
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
