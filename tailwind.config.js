/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 28px 80px rgba(15, 23, 42, 0.12)',
        innerGlass: 'inset 0 0 0 1px rgba(255,255,255,0.1)'
      },
      backgroundImage: {
        'hero-glass': 'radial-gradient(circle at top, rgba(59, 130, 246, 0.22), transparent 30%), radial-gradient(circle at bottom right, rgba(15, 23, 42, 0.12), transparent 26%)'
      },
      colors: {
        brand: {
          950: '#071423',
          900: '#0b1a2c',
          800: '#10243f',
          700: '#15325f',
          500: '#1d64ff'
        }
      },
      fontFamily: {
        heading: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      animation: {
        float: 'float 10s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
