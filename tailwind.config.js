/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#009cde',
        'brand-dark': '#0080b8',
        'brand-deeper': '#005f8a',
        'brand-pale': '#e6f6fd',
        'brand-mid': '#33b0e5',
        ink: '#0d1117',
        'ink-2': '#1e2530',
        muted: '#64748b',
        subtle: '#94a3b8',
        surface: '#f8fafc',
        'surface-2': '#f1f5f9',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
