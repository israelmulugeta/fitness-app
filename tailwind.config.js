/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        accent: '#10b981',
        navy: '#0f172a',
      },
      boxShadow: {
        glow: '0 12px 30px rgba(16, 185, 129, 0.2)',
      },
    },
  },
  plugins: [],
};
