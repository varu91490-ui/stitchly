/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Royal Lavender palette
        lavender: {
          bg: '#F7F4FF',
          soft: '#DDD0FF',
          accent: '#A78BFA',
          primary: '#7653C9',
          deep: '#29213D',
        },
        brand: {
          50: '#F7F4FF',
          100: '#EDE7FD',
          200: '#DDD0FF',
          300: '#C6B2FA',
          400: '#A78BFA',
          500: '#8E6DE3',
          600: '#7653C9', // Royal Lavender Primary
          700: '#603FA8',
          800: '#4B3088',
          900: '#372365',
          950: '#29213D', // Deep charcoal-purple
        },
        kannada: {
          gold: '#f59e0b',
          amber: '#d97706',
          emerald: '#10b981',
          rose: '#f43f5e',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans Kannada"', '"Noto Sans Devanagari"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'royal': '0 10px 30px -5px rgba(118, 83, 201, 0.15), 0 4px 6px -2px rgba(118, 83, 201, 0.05)',
        'royal-lg': '0 20px 40px -10px rgba(118, 83, 201, 0.25)',
        'glow-violet': '0 0 25px -5px rgba(118, 83, 201, 0.4)',
        'glow-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.4)',
        'glow-amber': '0 0 25px -5px rgba(245, 158, 11, 0.4)',
      }
    },
  },
  plugins: [],
}
