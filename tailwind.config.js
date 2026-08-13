/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        surface: '#111111',
        'surface-2': '#1a1a1a',
        accent: '#7c6ff7',
        'accent-dim': '#5a4fc4',
        'text-primary': '#f0f0f0',
        'text-muted': '#a0a0a0',
        'text-subtle': '#555555',
        border: '#2a2a2a',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(4rem, 12vw, 9rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(3rem, 8vw, 6rem)', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.1' }],
      },
      screens: {
        xs: '375px',
      },
    },
  },
  plugins: [],
};
