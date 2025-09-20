/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': 'hsl(220, 20%, 95%)',
        'app-accent': 'hsl(160, 80%, 40%)',
        'app-primary': 'hsl(210, 100%, 50%)',
        'app-surface': 'hsl(220, 10%, 100%)',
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
        'app-card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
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