/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#E9ECEF',
        surface: '#FFFFFF',
        surfaceDark: '#14171F',
        ink: '#14171F',
        inkSoft: '#4A4F5C',
        muted: '#7A8090',
        border: '#D7DBE0',
        amber: '#F0B429',
        teal: '#16A394',
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
