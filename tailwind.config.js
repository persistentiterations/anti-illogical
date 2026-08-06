/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0D10',
        'raised-dark': '#12151A',
        'near-white': '#F4F2ED',
        'muted-text': '#A7ADB7',
        border: '#292D34',
        'primary-red': '#E23B3B',
        'dark-red': '#A82828',
        'evidence-green': '#4FA875',
        'caution-amber': '#C9953D',
        'neutral-blue': '#668AB5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'card': '12px',
      },
    },
  },
  plugins: [],
}