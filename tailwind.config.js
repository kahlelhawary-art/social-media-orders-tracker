/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Kufi Arabic', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        surface: {
          0: 'var(--surface-0)',
          1: 'var(--surface-1)',
          2: 'var(--surface-2)',
          3: 'var(--surface-3)',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'shake': 'shake 0.8s ease-in-out both',
        'aura1': 'aura1 28s ease-in-out infinite',
        'aura2': 'aura2 34s ease-in-out infinite',
        'aura3': 'aura3 40s ease-in-out infinite',
        'stardust': 'stardust 1s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '20%': { transform: 'translate3d(-3px, 2px, 0) rotate(-1deg)' },
          '40%': { transform: 'translate3d(2px, -1px, 0) rotate(1deg)' },
          '60%': { transform: 'translate3d(-1px, 1px, 0) rotate(-0.5deg)' },
          '80%': { transform: 'translate3d(1px, 0, 0) rotate(0.5deg)' },
        },
        aura1: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(15vw, 11vh) scale(1.25)' },
        },
        aura2: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1.1)' },
          '50%': { transform: 'translate(-13vw, 9vh) scale(0.85)' },
        },
        aura3: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(9vw, -13vh) scale(1.22)' },
        },
        stardust: {
          '0%': { transform: 'scale(1) translateY(0)', opacity: '1' },
          '100%': { transform: 'scale(0) translateY(15px)', opacity: '0' },
        }
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.06)',
        'modal': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        'sidebar': '4px 0 6px -1px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
