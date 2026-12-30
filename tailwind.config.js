/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF8F5',
        parchment: '#F3EFE8',
        linen: '#EAE3D7',
        obsidian: '#1C1917',
        charcoal: '#2C2825',
        muted: '#6B645C',
        champagne: {
          DEFAULT: '#C5A059',
          light: '#DFC58D',
          dark: '#9E7B3B',
          muted: '#B5945B',
        },
        emerald: {
          deep: '#0E1F1A',
          rich: '#142B24',
          border: '#213D34',
        },
        nocturne: {
          DEFAULT: '#12151E',
          soft: '#1A1E2B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        widest: '0.28em',
      },
      boxShadow: {
        editorial: '0 24px 64px -20px rgba(28, 25, 23, 0.08)',
        'editorial-lg': '0 32px 80px -24px rgba(28, 25, 23, 0.14)',
        'gold-glow': '0 12px 40px -10px rgba(197, 160, 89, 0.35)',
      },
    },
  },
  plugins: [],
};
