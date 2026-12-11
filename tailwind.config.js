/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#fdfbf7',
          100: '#fbf7ee',
          200: '#f4ecd9',
          300: '#ebe0c3',
          400: '#decfa9',
          500: '#cfbc8b',
          600: '#b7a26f',
          700: '#958155',
          800: '#756543',
          900: '#534832',
        },
        royal: {
          saffron: '#e65c00',
          vermilion: '#c83803',
          maroon: '#801313',
          gold: '#cfa03f',
          brass: '#ab7d22',
        },
        ink: {
          dark: '#1c1815',
          medium: '#3d342d',
          muted: '#695c52',
          faint: '#9c8e82',
        }
      },
      fontFamily: {
        modi: ['"Modi"', 'system-ui', 'serif'],
        marathi: ['"Noto Sans Devanagari"', '"Mukta"', 'system-ui', 'sans-serif'],
        heading: ['"Cinzel Decorative"', '"Rozha One"', '"Cinzel"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'parchment': '0 4px 20px -2px rgba(92, 64, 40, 0.12), 0 2px 6px -1px rgba(92, 64, 40, 0.08)',
        'parchment-lg': '0 10px 30px -4px rgba(92, 64, 40, 0.18), 0 4px 12px -2px rgba(92, 64, 40, 0.12)',
        'glow-gold': '0 0 20px rgba(207, 160, 63, 0.35)',
      }
    },
  },
  plugins: [],
}

