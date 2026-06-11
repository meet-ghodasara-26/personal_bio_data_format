/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        gujarati: ['"Noto Sans Gujarati"', 'sans-serif'],
      },
      colors: {
        ivory:   { DEFAULT: '#FBF8F2', dark: '#F3EDE0' },
        saffron: { light: '#FDF0E0', DEFAULT: '#E8831A', dark: '#C96D0E' },
        teal:    { light: '#EAF4F3', mid: '#2A8C89',    DEFAULT: '#1A5C5A', dark: '#0F3836' },
        sand:    { DEFAULT: '#D4B896', dark: '#B8956A' },
        ink:     { DEFAULT: '#1C1C1C', soft: '#3D3530', muted: '#6B5E56' },
      },
      clipPath: {
        'wedge-bottom': 'polygon(0 0, 100% 0, 100% 88%, 0 100%)',
        'wedge-top':    'polygon(0 6%, 100% 0, 100% 100%, 0 100%)',
      },
    },
  },
  plugins: [],
};
