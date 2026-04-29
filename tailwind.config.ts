import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-manrope)', 'sans-serif'],
      },
      colors: {
        white:    '#FFFFFF',
        surface:  '#F5F4F1',
        border:   '#E4E2DE',
        muted:    '#A8A5A0',
        secondary:'#5C5955',
        primary:  '#111110',
        photo:    '#D0CECC',
      },
      fontSize: {
        hero:    ['clamp(3rem, 7vw, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        display: ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        section: ['clamp(1.6rem, 2.8vw, 2.5rem)', { lineHeight: '1.1',  letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
}

export default config
