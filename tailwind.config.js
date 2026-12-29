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
        // Requested Progress Without Punishment Palette
        bg: {
          main: '#17191F',
          secondary: '#20232B',
          card: '#282C36',
          elevated: '#303542',
        },
        text: {
          primary: '#E9EAF0',
          secondary: '#A3A9B7',
          muted: '#7E8597',
        },
        accent: {
          muted: '#8B9CCB',      // Calm periwinkle / slate blue
          'muted-hover': '#9DB0E3',
          success: '#82B99A',    // Sage / muted green
          'success-dark': '#23372B',
          warm: '#D8B779',       // Warm wheat gold / amber
          'warm-dark': '#383120',
        },
        // Semantic aliases
        brand: {
          50: '#F0F3FA',
          100: '#E1E7F5',
          200: '#C7D2EE',
          300: '#A9BCE3',
          400: '#8B9CCB',
          500: '#7386B9',
          600: '#5C6FA3',
          700: '#475685',
          800: '#343F63',
          900: '#232A42',
          950: '#161A2B',
        },
        surface: {
          50: '#F5F6F8',
          100: '#E9EAF0',
          200: '#D5D7E2',
          700: '#3E4454',
          800: '#303542',        // Elevated
          850: '#282C36',        // Card
          900: '#20232B',        // Secondary
          950: '#17191F',        // Main
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      borderRadius: {
        'xl': '0.875rem',
        '2xl': '1.125rem',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.25)',
        'gentle': '0 2px 10px -1px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
