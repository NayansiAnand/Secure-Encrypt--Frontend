/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: '#07080F',
        surface: '#0E1117',
        card: '#131720',
        border: '#1C2333',
        violet: '#7C3AED',
        cyan: '#06B6D4',
        amber: '#F59E0B',
        green: '#10B981',
      }
    }
  },
  plugins: [],
}
