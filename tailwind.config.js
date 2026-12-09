/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'sans-serif'],
      },
      colors: {
        coffee: {
          50: '#FAF8F5',
          100: '#F5F0E8',
          200: '#E8DCC8',
          300: '#D4C0A0',
          400: '#B89B6E',
          500: '#9C7A4A',
          600: '#7D5E35',
          700: '#5E4527',
          800: '#3F2E1A',
          900: '#1C1917',
        },
        brand: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        accent: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
        },
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(28, 25, 23, 0.07), 0 10px 20px -2px rgba(28, 25, 23, 0.04)',
        'card': '0 4px 20px -4px rgba(28, 25, 23, 0.08)',
        'card-hover': '0 12px 30px -6px rgba(28, 25, 23, 0.15)',
      },
      borderRadius: {
        'xl2': '1.25rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}