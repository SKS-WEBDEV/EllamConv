/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'electric-purple': '#5938F5',
        'dark-navy': '#101832',
        'lavender-light': '#F3F0FF',
        'mint-light': '#F0FDFE',
        mint: '#10B981',
        pink: '#EC4899',
        'pink-light': '#FFF1F6',
        'slate-500': '#6B7280',
        'slate-600': '#4B5563',
      },
    },
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
    },
    borderRadius: {
      '2xl': '16px',
      xl: '12px',
    },
  },
  plugins: [],
};
