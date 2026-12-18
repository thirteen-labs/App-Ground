/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './components/**/*.{js,ts,tsx}', './src/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        muted: '#64748b',
        accent: '#4f46e5',
        onAccent: '#ffffff',
        line: '#e2e8f0',
        chip: '#f1f5f9',
        surface: '#ffffff',
      },
    },
  },
  plugins: [],
};
