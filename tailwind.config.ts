import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#111111',
          secondary: '#6b7280',
          accent: '#111111',
          bg: '#ffffff',
          muted: '#f9fafb',
          border: '#e5e7eb',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1120px',
      },
    },
  },
  plugins: [],
};

export default config;
