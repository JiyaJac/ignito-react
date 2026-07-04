/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#06070F',
        deep: '#0D1128',
        panel: '#131834',
        panel2: '#181f42',
        violet: '#7C5CFF',
        cyan: '#3FE0D0',
        orange: '#FF7A45',
        starwhite: '#F4F2ED',
        mist: '#9BA3C4',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(63,224,208,0.35)' },
          '100%': { boxShadow: '0 0 0 14px rgba(63,224,208,0)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        pulseRing: 'pulseRing 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
