/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0d0518',
        aubergine: '#1c0a2e',
        ember: '#d9436a',
        flare: '#ff8a3d',
        gold: '#f6c453',
        mist: '#f4eefb',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.37)',
        glow: '0 0 40px rgba(255, 138, 61, 0.25)',
      },
    },
  },
  plugins: [],
}
