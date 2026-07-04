/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#020705',
          900: '#050f0b',
          800: '#0a1a14',
          700: '#12291f',
        },
        gunmetal: {
          300: '#c4d1cb',
          500: '#7c8f87',
          700: '#3c4a44',
          900: '#1a2420',
        },
        accent: {
          violet: '#2bff6e',
          cyan: '#0fe6c0',
          fuchsia: '#ff7a29',
          gold: '#ffb627',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', '"Space Grotesk"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'grid-lines': 'linear-gradient(to right, rgba(43,255,110,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(43,255,110,0.06) 1px, transparent 1px)',
        'hex-grid': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cpath d='M28 0 L56 16 L56 50 L28 66 L0 50 L0 16 Z' fill='none' stroke='rgba(43,255,110,0.09)' stroke-width='1'/%3E%3Cpath d='M28 34 L56 50 L56 84 L28 100 L0 84 L0 50 Z' fill='none' stroke='rgba(43,255,110,0.09)' stroke-width='1'/%3E%3C/svg%3E\")",
        'circuit-maze': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'%3E%3Cg fill='none' stroke='rgba(43,255,110,0.10)' stroke-width='3'%3E%3Cpath d='M0 40 H60 V90 H110 V20 H160 V70 H220'/%3E%3Cpath d='M0 120 H40 V160 H90 V200 H150 V150 H220'/%3E%3Cpath d='M20 0 V40 M100 0 V70 M180 0 V50 M20 200 V220 M130 180 V220'/%3E%3C/g%3E%3C/svg%3E\")",
      },
      backgroundSize: {
        grid: '48px 48px',
        hex: '56px 100px',
        circuit: '220px 220px',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(43,255,110,0.6)',
        'glow-cyan': '0 0 40px -8px rgba(15,230,192,0.55)',
        'glow-ember': '0 0 34px -6px rgba(255,122,41,0.55)',
        'inner-glass': 'inset 0 1px 0 0 rgba(43,255,110,0.06)',
      },
      animation: {
        'gradient-move': 'gradient-move 12s ease infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 30s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
        'spin-reverse': 'spin-reverse 20s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s ease-in-out infinite',
        'pulse-core': 'pulse-core 3.2s ease-in-out infinite',
        scan: 'scan 3.5s linear infinite',
      },
      keyframes: {
        'gradient-move': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'pulse-ring': {
          '0%, 100%': { opacity: 0.55, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.08)' },
        },
        'pulse-core': {
          '0%, 100%': { opacity: 0.5, filter: 'brightness(1)' },
          '50%': { opacity: 1, filter: 'brightness(1.35)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}
