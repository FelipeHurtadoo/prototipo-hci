/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#101E1A',
          soft: '#3C4B45',
          mute: '#6B7A73',
          line: '#DDE3DF',
        },
        pine: {
          50: '#EAF3EF',
          100: '#D3E7DF',
          200: '#A6CFC0',
          300: '#6FB29B',
          400: '#2E8A6E',
          500: '#0F7A63',
          600: '#0B5C4B',
          700: '#084538',
          800: '#053228',
        },
        amber: {
          50: '#FDF3E4',
          100: '#FAE3C2',
          400: '#F0A03C',
          500: '#DE8A1E',
          600: '#B26A00',
        },
        paper: '#F5F6F3',
        surface: '#FFFFFF',
        ok: '#16794E',
        danger: '#B3261E',
        info: '#2A5CA8',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        micro: ['0.6875rem', { lineHeight: '1rem' }],
      },
      borderRadius: {
        card: '18px',
        sheet: '26px',
        device: '42px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,30,26,0.06), 0 8px 20px -14px rgba(16,30,26,0.28)',
        lift: '0 10px 30px -12px rgba(16,30,26,0.35)',
        device: '0 40px 90px -30px rgba(0,0,0,0.55)',
      },
      keyframes: {
        'sheet-in': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'screen-in': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(14px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'heart-pop': {
          '0%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
        'check-draw': {
          from: { strokeDashoffset: '48' },
          to: { strokeDashoffset: '0' },
        },
        'ring-grow': {
          from: { transform: 'scale(0.7)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          from: { backgroundPosition: '-200% 0' },
          to: { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'sheet-in': 'sheet-in 220ms cubic-bezier(0.22,1,0.36,1)',
        'fade-in': 'fade-in 180ms ease-out',
        'screen-in': 'screen-in 200ms ease-out',
        'toast-in': 'toast-in 200ms cubic-bezier(0.22,1,0.36,1)',
        'heart-pop': 'heart-pop 320ms ease-out',
        'check-draw': 'check-draw 520ms 120ms ease-out forwards',
        'ring-grow': 'ring-grow 380ms cubic-bezier(0.22,1,0.36,1)',
        shimmer: 'shimmer 1.4s linear infinite',
      },
    },
  },
  plugins: [],
}
