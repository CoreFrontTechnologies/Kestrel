/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FDFCF9',
          100: '#FAF7F2',
          200: '#F4EFE6',
          300: '#ECE4D6',
          400: '#DFD4C3',
          500: '#C7B69E',
        },
        terracotta: {
          50: '#FDF6F1',
          100: '#FAECE3',
          200: '#F4D6C3',
          300: '#EBB99D',
          400: '#DD895F',
          500: '#BA5424',
          600: '#A3461D',
          700: '#873616',
          800: '#6C2B13',
          900: '#451B0C',
        },
        obsidian: {
          950: '#0E0C0B',
          900: '#161311',
          850: '#1D1917',
          800: '#26211E',
          750: '#2F2925',
          700: '#3D3631',
          600: '#524942',
          500: '#6E635A',
        },
        ink: {
          900: '#1C1815',
          800: '#2E2823',
          700: '#4A423B',
          600: '#6A6056',
          500: '#8A7E72',
          400: '#ABA094',
          300: '#CBC2B7',
          200: '#E6DFD6',
          100: '#F2EDE6',
        }
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, rgba(40, 30, 20, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(40, 30, 20, 0.045) 1px, transparent 1px)",
        'dark-grid': "linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid-sm': '24px 24px',
        'grid-md': '32px 32px',
        'grid-lg': '48px 48px',
      }
    },
  },
  plugins: [],
}
