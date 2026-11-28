/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#080A0B',
          900: '#0C0F11',
          850: '#101417',
          800: '#151A1E',
          700: '#1E252A',
          600: '#2A3238',
          500: '#3A444B',
        },
        steel: {
          600: '#5A646A',
          500: '#6E797F',
          400: '#8C979D',
          300: '#B4BEC3',
          200: '#D6DDDF',
          100: '#E8EDEE',
          50: '#F2F5F5',
        },
        amber: {
          700: '#A9610A',
          600: '#C97C0B',
          500: '#F2A11D',
          400: '#FFB43A',
          300: '#FFC96B',
          100: '#FFF1D6',
        },
        paper: '#F6F5F1',
        clay: '#EFEDE6',
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1.2' }],
      },
      letterSpacing: {
        wider2: '0.18em',
      },
      opacity: {
        12: '0.12',
        15: '0.15',
        18: '0.18',
        22: '0.22',
        28: '0.28',
        32: '0.32',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        72: '0.72',
        82: '0.82',
        85: '0.85',
        88: '0.88',
        92: '0.92',
        96: '0.96',
        97: '0.97',
      },
      maxWidth: {
        shell: '1280px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(8,10,11,0.04), 0 12px 32px -16px rgba(8,10,11,0.18)',
        lift: '0 2px 4px rgba(8,10,11,0.05), 0 24px 48px -20px rgba(8,10,11,0.28)',
        insetline: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(12,15,17,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(12,15,17,0.055) 1px, transparent 1px)',
        'hero-glow':
          'radial-gradient(120% 90% at 78% 18%, rgba(242,161,29,0.16) 0%, rgba(242,161,29,0.04) 34%, transparent 62%)',
      },
      backgroundSize: {
        grid: '56px 56px',
      },
      keyframes: {
        flow: {
          to: { strokeDashoffset: '-160' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        ticker: {
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        flow: 'flow 3.2s linear infinite',
        'flow-slow': 'flow 5.5s linear infinite',
        drift: 'drift 7s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2.4s ease-in-out infinite',
        ticker: 'ticker 38s linear infinite',
      },
    },
  },
  plugins: [],
}
