/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#080706',
        obsidian: '#11100e',
        graphite: '#191715',
        champagne: '#d6b36a',
        gold: '#b88a3d',
        ivory: '#f4eee1',
        smoke: '#a79d8d',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(214, 179, 106, 0.14)',
      },
      backgroundImage: {
        'gold-line': 'linear-gradient(90deg, transparent, rgba(214,179,106,.75), transparent)',
        'dark-radial': 'radial-gradient(circle at top right, rgba(184,138,61,.18), transparent 32rem)',
      },
    },
  },
  plugins: [],
};
