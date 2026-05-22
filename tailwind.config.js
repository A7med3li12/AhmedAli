/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#050505',
        frost: '#F8F8F8',
        ember: '#F03434',
        cobalt: '#1E66FF',
        crimson: '#7D0018',
        gold: '#D7A044',
        ivory: '#F4EBD6',
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(240,52,52,0.35), 0 12px 42px rgba(30,102,255,0.26)',
        soft: '0 10px 34px rgba(0,0,0,0.35)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(120% 120% at 50% 0%, rgba(30,102,255,0.25) 0%, rgba(125,0,24,0.2) 32%, rgba(5,5,5,0.95) 76%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        shimmer: 'shimmer 8s linear infinite alternate',
      },
    },
  },
  plugins: [],
}
