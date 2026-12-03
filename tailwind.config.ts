import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        theme: {
          deep: 'rgb(var(--bg-deep) / <alpha-value>)',
          surface: 'rgb(var(--bg-surface) / <alpha-value>)',
          soft: 'rgb(var(--bg-soft) / <alpha-value>)',
          elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
          footer: 'rgb(var(--bg-footer) / <alpha-value>)',
          accent: 'rgb(var(--accent) / <alpha-value>)',
          'accent-hover': 'rgb(var(--accent-hover) / <alpha-value>)',
          'accent-ink': 'rgb(var(--accent-ink) / <alpha-value>)',
          ink: 'rgb(var(--ink-primary) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        editorial: 'var(--shadow-editorial)',
        card: 'var(--shadow-card)',
      },
    },
  },
  plugins: [],
};

export default config;
