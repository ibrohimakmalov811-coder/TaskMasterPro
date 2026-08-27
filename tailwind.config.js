/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        task: {
          bg: '#090e17',
          panel: 'rgba(18, 26, 43, 0.7)',
          card: '#151f33',
          border: 'rgba(255, 255, 255, 0.08)',
          cyan: '#06b6d4',
          purple: '#8b5cf6',
          pink: '#ec4899',
          green: '#10b981',
          yellow: '#f59e0b',
          red: '#f43f5e',
        }
      }
    },
  },
  plugins: [],
};
