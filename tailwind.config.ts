import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';
import tailwindcssAnimate from 'tailwindcss-animate';

export default <Config>{
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './src/**/**/*.{js,ts,jsx,tsx}',
    './node_modules/@shadcn/ui/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: { 300: '#d4af37', 400: '#aa8c2c', 500: '#8c7324' },
        luxury: { dark: '#0a0a0a', light: '#f8f8f8' },
        maroon: { 800: '#4a0404', 900: '#2a0000' },
        ivory: '#fffff0',
        diamond: '#f1f5f9',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', ...defaultTheme.fontFamily.serif],
        sans: ['var(--font-inter)', ...defaultTheme.fontFamily.sans],
        cinematic: ['var(--font-cinzel)', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: { luxury: '0 4px 12px rgba(0,0,0,0.15)' },
      backgroundImage: { 'luxury-gradient': 'linear-gradient(135deg, var(--color-gold-300), var(--color-gold-400))' },
      keyframes: { float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } } },
      animation: { float: 'float 6s ease-in-out infinite' },
    },
  },
  plugins: [tailwindcssAnimate],
};
