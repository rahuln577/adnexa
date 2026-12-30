/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F8F9FC',
        parchment: '#EEF1F7',
        linen: '#E2E7F0',
        obsidian: '#0F172A',
        charcoal: '#1E293B',
        muted: '#5B6577',
        champagne: {
          DEFAULT: '#C9A227',
          light: '#E6C96E',
          dark: '#9A7812',
          muted: '#B89430',
        },
        emerald: {
          deep: '#0B132B',
          rich: '#131E3E',
          border: '#22325C',
        },
        nocturne: {
          DEFAULT: '#070D1F',
          soft: '#101A36',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Sans Kannada"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Kannada"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        widest: '0.28em',
      },
      boxShadow: {
        editorial: '0 24px 64px -20px rgba(11, 19, 43, 0.09)',
        'editorial-lg': '0 32px 80px -24px rgba(11, 19, 43, 0.16)',
        'gold-glow': '0 12px 40px -10px rgba(201, 162, 39, 0.42)',
      },
    },
  },
  plugins: [],
};
