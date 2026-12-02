/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080B16',
        charcoal: '#101626',
        violet: {
          electric: '#9B6CFF',
          soft: '#C8B2FF',
          deep: '#6C3CE9',
        },
        cyan: {
          glow: '#35D5FF',
          soft: '#8AE8FF',
        },
        ink: {
          primary: '#F8FAFF',
          secondary: '#9BA8C4',
          muted: '#6B7A99',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Sora"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radial-violet': 'radial-gradient(circle at center, rgba(155, 108, 255, 0.16) 0%, transparent 70%)',
        'radial-cyan': 'radial-gradient(circle at center, rgba(53, 213, 255, 0.14) 0%, transparent 70%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'border-spin': 'borderSpin 8s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        borderSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
