/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'card': '0 1px 2px 0 rgb(16 24 40 / 0.04), 0 4px 16px -4px rgb(16 24 40 / 0.06)',
        'card-hover': '0 2px 4px 0 rgb(16 24 40 / 0.05), 0 8px 28px -6px rgb(16 24 40 / 0.10)',
        'floating': '0 8px 40px -8px rgb(16 24 40 / 0.12)',
        'sidebar': '0 8px 40px -8px rgb(16 24 40 / 0.08)',
        'header': '0 1px 2px 0 rgb(16 24 40 / 0.04)',
      },
    },
  },
}
