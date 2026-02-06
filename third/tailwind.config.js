/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",          // Vite entry
    "./src/**/*.{js,jsx,ts,tsx}" // all your React files
  ],
  theme: {
    extend: {
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'gradient-x': 'gradientX 8s ease infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        gradientX: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
