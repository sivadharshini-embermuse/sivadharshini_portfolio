import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#06070A',
        elevated: '#0C0F16',
        electric: {
          DEFAULT: '#2EE6FF',
          dim: 'rgba(46, 230, 255, 0.14)',
        },
        warm: {
          DEFAULT: '#FFB35C',
          dim: 'rgba(255, 179, 92, 0.14)',
        },
        ink: {
          primary: '#F3F6FA',
          secondary: '#A4B0C2',
          muted: '#748298',
        },
        signal: {
          error: '#FF6B7A',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Syne"', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        electric: '0 0 40px -10px rgba(46, 230, 255, 0.45)',
        warm: '0 0 36px -12px rgba(255, 179, 92, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
