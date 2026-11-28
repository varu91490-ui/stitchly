/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Midnight Blue & Soft Gold design system
        studio: {
          bg: '#F5F4F0',        // Warm off-white main background
          sidebar: '#17243A',   // Dark midnight navy sidebar
          navy: '#233653',      // Primary navy
          card: '#FFFFFF',      // Pure white cards
          gold: '#C6A66B',      // Champagne gold highlight
          goldSoft: '#E8D9B8',  // Soft gold accent/tags
          goldDark: '#9A7B3E',  // Deep antique gold
          text: '#202B3C',      // Main text
          muted: '#788394',     // Secondary/muted text
          border: '#E5E7EB',    // Clean subtle borders
        },
        navy: {
          50: '#F5F7FA',
          100: '#EAEFF5',
          200: '#D5DFEC',
          300: '#9CB3D1',
          400: '#4D72A4',
          500: '#2F486E',
          600: '#233653', // Primary navy
          700: '#1C2C44',
          800: '#17243A', // Sidebar navy
          900: '#101A2B',
          950: '#0B111D',
        },
        gold: {
          50: '#FDFCF7',
          100: '#FAF5EA',
          200: '#F3E9D2',
          300: '#E8D9B8', // Soft gold
          400: '#D8C294',
          500: '#C6A66B', // Champagne gold
          600: '#B08E50',
          700: '#9A7B3E',
          800: '#7B6230',
          900: '#5F4B23',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans Kannada"', '"Noto Sans Devanagari"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'studio': '0 4px 20px -2px rgba(23, 36, 58, 0.06), 0 2px 6px -1px rgba(23, 36, 58, 0.04)',
        'studio-lg': '0 12px 30px -4px rgba(23, 36, 58, 0.12), 0 4px 8px -2px rgba(23, 36, 58, 0.06)',
        'gold-glow': '0 0 20px -2px rgba(198, 166, 107, 0.35)',
      }
    },
  },
  plugins: [],
}
