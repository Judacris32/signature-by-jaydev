import type { Config } from 'tailwindcss'

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    container: { center: true },
    extend: {
      colors: {
        bg: v('bg'),
        soft: v('soft'),
        card: v('card'),
        fg: v('fg'),
        muted: v('muted'),
        line: v('line'),
        accent: v('accent'),
        'accent-fg': v('accent-fg'),
        'accent-soft': v('accent-soft'),
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['clamp(2.9rem, 7.4vw, 6.4rem)', { lineHeight: '0.98', letterSpacing: '-0.045em' }],
        h1: ['clamp(2.5rem, 5.6vw, 4.6rem)', { lineHeight: '1.02', letterSpacing: '-0.04em' }],
        h2: ['clamp(2rem, 4.2vw, 3.4rem)', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
        lead: ['clamp(1.06rem, 1.5vw, 1.22rem)', { lineHeight: '1.65' }],
      },
      borderRadius: { '4xl': '2rem' },
      boxShadow: {
        card: '0 1px 2px rgb(0 0 0 / 0.04), 0 12px 32px -18px rgb(0 0 0 / 0.18)',
        lift: '0 2px 4px rgb(0 0 0 / 0.04), 0 30px 60px -28px rgb(0 0 0 / 0.35)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
