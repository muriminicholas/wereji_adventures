import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'earth-deep':   '#1A2410',
        'earth-forest': '#2C4A1E',
        'earth-mid':    '#4A7A30',
        'earth-light':  '#8FB96A',
        'clay':         '#C4762A',
        'clay-dark':    '#A85F1C',
        'sand':         '#F5E9D0',
        'mist':         '#E8F4F0',
        'sky-deep':     '#1B4F72',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:    ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg:   'var(--radius)',
        md:   'calc(var(--radius) - 2px)',
        sm:   'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
}

export default config