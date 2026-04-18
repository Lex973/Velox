import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#FFFFFF',
        muted: '#F5F5F5',
        accent: '#FFD600',
        accentHover: '#E6C200',
        text: '#111111',
        subdued: '#555555',
        border: '#EEEEEE',
        success: '#138A36',
        danger: '#C62828',
      },
      boxShadow: {
        card: '0 8px 32px rgba(0, 0, 0, 0.08)',
        header: '0 12px 32px rgba(17, 17, 17, 0.06)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1280px',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
