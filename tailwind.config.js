/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#101010',
          900: '#161616',
          850: '#1C1C1C',
          800: '#242424',
          700: '#333333',
          600: '#4A4A4A',
          500: '#666666',
          400: '#7A7A7A',
          300: '#9A9A9A',
        },
        steel: {
          600: '#6B665C',
          500: '#847E72',
          400: '#A39C8E',
          300: '#C2BBAD',
          200: '#DAD3C5',
          100: '#EAE4D7',
          50: '#F4F0E6',
        },
        brand: {
          900: '#003B52',
          800: '#005B7D',
          700: '#0077A3',
          600: '#0095CC',
          500: '#00AEEF',
          400: '#33C6F4',
          300: '#7ADBF7',
          200: '#A8E7FA',
          100: '#D9F3FD',
          50: '#EAF9FE',
        },
        signal: {
          700: '#99150F',
          600: '#C01C14',
          500: '#E2231A',
          400: '#F0554D',
          100: '#FDE7E6',
        },
        cream: {
          DEFAULT: '#FFFEF6',
          50: '#FFFEF6',
          100: '#F8F4EA',
          200: '#F0EADC',
          300: '#E4DBC9',
        },
        gold: {
          700: '#8F6A34',
          600: '#A87C3E',
          500: '#C29454',
          400: '#DBA356',
          300: '#E8BE82',
        },
        paper: '#FFFEF6',
        clay: '#F0EADC',
      },
      fontFamily: {
        display: ['"Instrument Sans"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        sans: ['"Instrument Sans"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1.2' }],
      },
      letterSpacing: {
        wider2: '0.08em',
      },
      maxWidth: {
        shell: '1440px',
      },
      spacing: {
        gutter: '2rem',
      },
      boxShadow: {
        card: 'none',
        lift: 'none',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(16,16,16,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,16,16,0.06) 1px, transparent 1px)',
        'hero-glow':
          'radial-gradient(90% 80% at 70% 20%, rgba(219,163,86,0.16) 0%, transparent 60%)',
      },
      backgroundSize: {
        grid: '72px 72px',
      },
      keyframes: {
        flow: { to: { strokeDashoffset: '-160' } },
        drift: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        ticker: { to: { transform: 'translateX(-50%)' } },
        rise: {
          from: { opacity: '0', transform: 'translate3d(0, 32px, 0)' },
          to: { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        flow: 'flow 3.2s linear infinite',
        'flow-slow': 'flow 5.5s linear infinite',
        drift: 'drift 7s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2.4s ease-in-out infinite',
        ticker: 'ticker 42s linear infinite',
        rise: 'rise 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
