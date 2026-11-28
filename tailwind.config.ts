import type { Config } from 'tailwindcss';

/**
 * デザイントークンは src/styles/globals.css の CSS 変数で一元管理する。
 * ブランドカラーを変更する場合は CSS 変数のみを変更すること（docs/DESIGN_SYSTEM.md）。
 */
const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2.5rem', xl: '3rem' },
      screens: { '2xl': '1320px' },
    },
    extend: {
      colors: {
        forest: token('forest'),
        deep: token('deep'),
        ivory: token('ivory'),
        gold: { DEFAULT: token('gold'), ink: token('gold-ink') },
        beige: token('beige'),
        charcoal: token('charcoal'),
        stone: token('stone'),
        alert: token('alert'),
      },
      fontFamily: {
        serif: ['var(--font-serif-latin)', 'var(--font-serif-jp)', 'Hiragino Mincho ProN', 'Yu Mincho', 'serif'],
        sans: ['var(--font-sans-jp)', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Meiryo', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.24em',
      },
      maxWidth: {
        prose: '42rem',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 900ms cubic-bezier(0.2, 0.6, 0.2, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
