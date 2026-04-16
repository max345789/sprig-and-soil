/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          light:   'var(--color-primary-light)',
          muted:   'var(--color-primary-muted)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          card:    'var(--color-surface-card)',
          dark:    'var(--color-surface-dark)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          light:   'var(--color-accent-light)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          strong:  'var(--color-border-strong)',
        },
        text: {
          primary:   'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          inverse:   'var(--color-text-inverse)',
          accent:    'var(--color-text-accent)',
        },
        whatsapp: {
          DEFAULT: 'var(--color-whatsapp)',
          dark:    'var(--color-whatsapp-dark)',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(42px, 8vw, 88px)',
      },
      maxWidth: {
        'site':    '1280px',
        'content': '720px',
      },
      spacing: {
        'section': '120px',
        'section-mobile': '64px',
      }
    }
  },
  plugins: []
}
