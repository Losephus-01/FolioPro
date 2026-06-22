/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#050505',
        accentPurple: '#6D28D9',
        accentBlue: '#2563EB',
        highlightCyan: '#22D3EE',
        textWhite: '#FFFFFF',
        textSlate: '#94A3B8',
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
      },
      backgroundImage: {
        'purple-blue-gradient': 'linear-gradient(to right, #6D28D9, #2563EB)',
      },
    },
  },
  plugins: [],
}
