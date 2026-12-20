/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAFAFA',
        ink: '#111827',
        muted: '#64748B',
        accent: '#635BFF',
        line: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(17,24,39,0.04), 0 8px 24px -8px rgba(17,24,39,0.08)',
        lift: '0 2px 4px rgba(17,24,39,0.04), 0 20px 40px -12px rgba(99,91,255,0.18)',
      },
    },
  },
  plugins: [],
}
