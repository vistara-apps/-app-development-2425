/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': 'hsl(210 30% 95%)',
        'app-accent': 'hsl(140 60% 50%)',
        'app-primary': 'hsl(210 40% 45%)',
        'app-surface': 'hsl(210 30% 98%)',
        'app-text-primary': 'hsl(210 30% 15%)',
        'app-text-secondary': 'hsl(210 30% 40%)',
        'dark-bg': 'hsl(225 39% 11%)',
        'dark-surface': 'hsl(225 39% 15%)',
        'dark-text': 'hsl(210 20% 98%)',
        'dark-text-secondary': 'hsl(215 20% 65%)',
        'purple-accent': 'hsl(270 80% 60%)',
        'blue-accent': 'hsl(220 90% 70%)',
      },
      borderRadius: {
        'app-lg': '16px',
        'app-md': '10px',
        'app-sm': '6px',
      },
      spacing: {
        'app-lg': '20px',
        'app-md': '12px',
        'app-sm': '8px',
      },
      boxShadow: {
        'app-card': '0 4px 12px hsla(210, 30%, 15%, 0.1)',
        'dark-card': '0 4px 24px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}