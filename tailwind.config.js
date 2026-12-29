/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#11100f',
        surface: '#191715',
        'surface-2': '#211e1b',
        accent: '#d49a76',
        'accent-dim': '#a96f4d',
        'text-primary': '#f3eee9',
        'text-muted': '#b5ada5',
        'text-subtle': '#8a8178',
        border: '#39332e',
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
