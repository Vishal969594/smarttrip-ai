import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.35)',
        soft: '0 12px 28px rgba(2,6,23,0.55)'
      }
    }
  },
  plugins: []
} satisfies Config;
