/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B365D',
          50: '#F3F6FA',
          100: '#E4EBF3',
          200: '#C5D3E4',
          300: '#94AECD',
          400: '#5C82AE',
          500: '#3B6193',
          600: '#2A4A78',
          700: '#213C63',
          800: '#1B365D',
          900: '#142945',
          950: '#0D1B2F',
        },
        gold: {
          DEFAULT: '#C59B27',
          50: '#FCF8EC',
          100: '#F7EDCB',
          200: '#EFDA96',
          300: '#E4C05D',
          400: '#D6A934',
          500: '#C59B27',
          600: '#A57F1B',
          700: '#846219',
          800: '#6E511C',
          900: '#5E451D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.12)',
        float: '0 24px 60px -18px rgba(15, 23, 42, 0.35)',
        soft: '0 10px 30px -18px rgba(27, 54, 93, 0.4)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(18px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        toastIn: {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out both',
        slideUp: 'slideUp 0.26s cubic-bezier(0.22, 1, 0.36, 1) both',
        slideInRight: 'slideInRight 0.3s cubic-bezier(0.22, 1, 0.36, 1) both',
        slideInLeft: 'slideInLeft 0.3s cubic-bezier(0.22, 1, 0.36, 1) both',
        toastIn: 'toastIn 0.25s ease-out both',
        pulseSoft: 'pulseSoft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
