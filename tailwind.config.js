/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#071A3D',
        coal: '#0C2350',
        concrete: '#F4F6FA',
        sand: '#E3E9F3',
        steel: '#6B7385',
        brand: '#002D75', // logo navy
        royal: '#013EA6', // logo blue bar
        accent: '#1D5FD8',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: { site: '90rem' },
    },
  },
  plugins: [],
};
