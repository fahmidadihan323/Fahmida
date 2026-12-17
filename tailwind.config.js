/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        bg2: 'var(--bg2)',
        ink: 'var(--text)',
        muted: 'var(--muted)',
        gold: 'var(--gold)',
        purple: 'var(--purple)',
        line: 'var(--line)',
        onGold: 'var(--on-gold)'
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'sans-serif'],
        sans: ['Inter', '"Hind Siliguri"', 'sans-serif']
      }
    }
  },
  plugins: []
}
