/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17233d',
        brand: '#3157d5',
        mist: '#f5f7fb',
        teal: '#159b8a',
      },
      fontFamily: { sans: ['Tajawal', 'Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 8px 26px rgba(29, 48, 89, .045)' },
    },
  },
  plugins: [],
};
