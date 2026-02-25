/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.12)'
      },
      backgroundImage: {
        'fintech-gradient': 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 40%, #7c3aed 100%)'
      }
    }
  },
  plugins: []
};
