/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        marathi: ['"Tiro Devanagari Marathi"', '"Noto Serif Devanagari"', 'serif'],
      },
      colors: {
        canvas: {
          50: '#fafaf5',
          100: '#f5f3ea',
          200: '#ece8d8',
        },
        forest: {
          50: '#effaf3',
          100: '#d8f3e1',
          200: '#b3e6c5',
          300: '#7fd1a0',
          400: '#48b577',
          500: '#239a5a',
          600: '#157c47',
          700: '#11623a',
          800: '#0f4e30',
          900: '#0c3d27',
          950: '#062318',
        },
        harvest: {
          50: '#fdf9ed',
          100: '#faf0cd',
          200: '#f5df96',
          300: '#efc55a',
          400: '#eaad32',
          500: '#d18d18',
          600: '#b46d12',
          700: '#904f12',
          800: '#783e15',
          900: '#653417',
        },
        ink: {
          50: '#f4f5f4',
          100: '#e5e7e5',
          200: '#cbd0cd',
          300: '#a1a9a4',
          400: '#717b76',
          500: '#576159',
          600: '#444c46',
          700: '#373d39',
          800: '#22272a',
          900: '#0e1311',
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        'radial-glow': 'radial-gradient(60% 60% at 50% 0%, rgba(234,173,50,0.18) 0%, rgba(15,77,48,0) 60%)',
        'hero-gradient': 'linear-gradient(135deg, rgba(6,35,24,0.95) 0%, rgba(15,78,48,0.85) 40%, rgba(15,78,48,0.55) 70%, rgba(15,62,38,0.35) 100%)',
      },
      boxShadow: {
        'glow-gold': '0 10px 40px -10px rgba(234,173,50,0.45)',
        'glow-green': '0 10px 40px -10px rgba(15,77,48,0.45)',
        'soft': '0 1px 2px rgba(14,19,17,0.04), 0 8px 24px -8px rgba(14,19,17,0.08)',
        'card': '0 2px 8px -2px rgba(14,19,17,0.06), 0 16px 48px -16px rgba(14,19,17,0.10)',
        'glass': '0 4px 16px -4px rgba(15,78,48,0.12), inset 0 1px 0 rgba(255,255,255,0.7)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(234,173,50,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(234,173,50,0.6)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'scale-in': 'scale-in 0.5s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.6s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.6s ease-out forwards',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
