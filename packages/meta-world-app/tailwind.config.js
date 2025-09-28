/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        cosmic: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        soul: {
          creativity: '#ff6b6b',
          ethics: '#51cf66',
          richness: '#ffd43b',
          soulful: '#748ffc'
        },
        metaworld: {
          primary: '#667eea',
          secondary: '#764ba2',
          accent: '#f093fb',
          background: '#0a0a0f',
          surface: '#1a1a2e'
        },
        governance: {
          council: '#ffd700',
          pending: '#ffa500',
          approved: '#32cd32',
          rejected: '#ff6347'
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
        'galaxy-rotate': 'galaxy-rotate 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #4f46e5' },
          '100%': { boxShadow: '0 0 20px #4f46e5, 0 0 30px #4f46e5' },
        },
        'galaxy-rotate': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      },
      fontFamily: {
        'cosmic': ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}