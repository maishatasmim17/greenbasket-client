/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F0F7F2',
          100: '#D9EDE0',
          200: '#B5DBC2',
          300: '#84C19B',
          400: '#4FA171',
          500: '#16A34A',
          600: '#15803D',
          700: '#14532D',
          800: '#0F4224',
          900: '#0A2E19',
        },
        canvas: '#FBFBF8',
        harvest: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        },
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 16px -4px rgba(15, 66, 36, 0.08)',
        card: '0 10px 30px -12px rgba(15, 66, 36, 0.12)',
        float: '0 18px 45px -12px rgba(15, 66, 36, 0.22)',
      },
      borderRadius: {
        card: '1.125rem',
      },
    },
  },
  plugins: [],
};
