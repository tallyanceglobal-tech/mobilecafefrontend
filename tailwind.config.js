/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0B0B0D', 800: '#141417', 700: '#1C1C21', 600: '#26262C' },
        gold: { DEFAULT: '#D4A73A', light: '#F2D27A', dark: '#A87F22', soft: '#F7EBCB' },
        cream: { DEFAULT: '#FAF7F0', 200: '#F3EDE0', 300: '#E9E0CC' },
        // legacy names used by the policy pages, mapped onto the new palette
        'azhar-red': '#A87F22',
        'azhar-brown': '#8A6A2E',
        'azhar-dark': '#141417',
        'azhar-light': '#FAF7F0',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        gold: '0 10px 40px -10px rgba(212,167,58,0.45)',
        soft: '0 10px 30px -12px rgba(11,11,13,0.18)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        fadeUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        floaty: 'floaty 5s ease-in-out infinite',
        fadeUp: 'fadeUp .5s ease-out both',
        fadeIn: 'fadeIn .2s ease-out both',
      },
    },
  },
  plugins: [],
};
