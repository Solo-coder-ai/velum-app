/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        surface: '#141414',
        raised: '#1c1c1c',
        fg: '#f5f5f5',
        muted: '#a3a3a3',
        subtle: '#737373',
        accent: '#e8e0d5',
        'accent-fg': '#0a0a0a',
      },
      fontFamily: {
        display: ['ui-serif', 'Georgia', 'serif'],
      },
      boxShadow: {
        border: '0 0 0 1px rgba(255,255,255,0.08)',
        'border-hover': '0 0 0 1px rgba(255,255,255,0.16)',
      },
    },
  },
  plugins: [],
}
