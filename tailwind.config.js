/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        posPrimary: '#0ea5e9',
        posSuccess: '#22c55e',
        posWarning: '#f59e0b',
        posDanger: '#ef4444',
      },
    },
  },
  plugins: [],
};
