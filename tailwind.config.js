/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-2': 'var(--color-surface-2)',
        rose: {
          DEFAULT: 'var(--color-rose)',
          deep: 'var(--color-rose-deep)',
          soft: 'var(--color-rose-soft)',
        },
        sage: {
          DEFAULT: 'var(--color-sage)',
          deep: 'var(--color-sage-deep)',
          soft: 'var(--color-sage-soft)',
        },
        text: {
          DEFAULT: 'var(--color-text)',
          soft: 'var(--color-text-soft)',
          muted: 'var(--color-text-muted)',
        }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Nunito"', 'sans-serif'],
        handwriting: ['"Caveat"', 'cursive'],
      }
    },
  },
  plugins: [],
}
