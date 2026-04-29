/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        primary: '#3b82f6',
        accent: '#22c55e',
        muted: '#94a3b8',
        line: '#e2e8f0',
        surface: '#f8fafc',
        card: '#ffffff',
        critical: '#ef4444',
        warning: '#f97316',
        safe: '#22c55e',
      },
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.10)',
        glow: '0 0 0 1px rgba(59, 130, 246, 0.25), 0 22px 70px rgba(59, 130, 246, 0.18)',
      },
    },
  },
  plugins: [],
};
