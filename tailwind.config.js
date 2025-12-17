/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        teal: {
          500: '#14b8a6',
          600: '#0d9488',
        },
        sunset: {
          500: '#fb7185',
          600: '#f97316',
        },
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, rgba(37,99,235,0.95), rgba(20,184,166,0.9), rgba(249,115,22,0.9))',
        'card-gradient':
          'linear-gradient(135deg, rgba(15,23,42,0.9), rgba(15,118,110,0.9))',
      },
    },
  },
  plugins: [],
}
