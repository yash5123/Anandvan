/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          50:  'var(--nature-50, #f4f7f4)',
          100: 'var(--nature-100, #e5eee6)',
          200: 'var(--nature-200, #cbdad0)',
          300: 'var(--nature-300, #a3bea9)',
          400: 'var(--nature-400, #75997e)',
          500: 'var(--nature-500, #547b5f)',
          600: 'var(--nature-600, #40604a)',
          700: 'var(--nature-700, #1a1a1a)',  // dark mode surface
          800: 'var(--nature-800, #141414)',  // dark mode card
          900: 'var(--nature-900, #0d0d0d)',  // dark mode page bg
          950: 'var(--nature-950, #080808)',  // darkest bg
        },
        earth: {
          50: '#f9f6f0',
          100: '#eee8dc',
          200: '#ded0b8',
          300: '#cbb08e',
          400: '#b89269',
          500: '#a8794d',
          600: '#996241',
          700: '#804d36',
          800: '#68402f',
          900: '#543628',
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.1)',
          DEFAULT: 'rgba(255, 255, 255, 0.2)',
          dark: 'rgba(0, 0, 0, 0.2)',
          border: 'rgba(255, 255, 255, 0.15)',
        }
      },
      opacity: {
        '4': '0.04',
        '8': '0.08',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))',
        'forest-mist': 'linear-gradient(to bottom, #f4f7f4, #e5eee6)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
