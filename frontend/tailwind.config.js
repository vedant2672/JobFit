/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#161617',
          100: '#000000',
          200: '#1D1D1F',
          300: '#2C2C2E',
        },
        ink: {
          900: '#F5F5F7',
          700: '#D2D2D7',
          500: '#86868B',
          400: '#A1A1A6',
        },
        cobalt: {
          50: 'rgba(41, 151, 255, 0.14)',
          100: 'rgba(41, 151, 255, 0.28)',
          400: '#2997FF',
          600: '#0071E3',
          700: '#0077ED',
        },
        teal: {
          50: 'rgba(48, 209, 88, 0.14)',
          100: 'rgba(48, 209, 88, 0.28)',
          700: '#30D158',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
