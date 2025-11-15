/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      colors: {
        night: '#040313',
        nebula: '#0f172a',
        aurora: '#6c8cff',
        blush: '#ff7ecb',
        mint: '#58ffd7',
        dusk: '#1e1b4b',
        card: 'rgba(15,23,42,0.65)',
      },
      boxShadow: {
        glow: '0 40px 120px rgba(90, 125, 255, 0.3)',
        innerGlow: 'inset 0 0 60px rgba(255,255,255,0.05)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at 20% 20%, rgba(88,255,215,0.15), transparent 45%), radial-gradient(circle at 80% 0%, rgba(255,126,203,0.12), transparent 40%), linear-gradient(135deg, #05020f 10%, #070a1c 40%, #0a0f29 100%)',
        'grid-dots':
          'radial-gradient(circle at center, rgba(255,255,255,0.25) 1px, transparent 1px)',
      },
      animation: {
        floatSlow: 'float 18s ease-in-out infinite',
        floatMedium: 'float 14s ease-in-out infinite',
        marquee: 'marquee 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

