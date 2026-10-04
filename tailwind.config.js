/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:    '#081847',
          'navy-dark': '#060f2a',
          orange:  '#f47c20',
          'orange-dark': '#c4522a',
          gold:    '#ffad13',
          cream:   '#fffbf3',
          muted:   '#60687a',
          border:  '#e8dcc8',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #f47c20, #c4522a)',
      },
      animation: {
        marquee:         'marquee 35s linear infinite',
        'marquee-pause': 'marquee 35s linear infinite paused',
        'pulse-ring':    'pulseRing 2s ease-out infinite',
        'count-up':      'fadeInUp 0.6s ease forwards',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%':   { transform: 'scale(1)',   opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      borderRadius: {
        card: '1.8rem',
      },
    },
  },
  plugins: [],
}
