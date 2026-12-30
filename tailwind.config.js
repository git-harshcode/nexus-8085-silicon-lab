/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'Space Grotesk', 'sans-serif'],
        display: ['Space Grotesk', 'Outfit', 'sans-serif'],
        mono: ['Space Mono', 'IBM Plex Mono', 'monospace'],
      },
      colors: {
        carbon: {
          950: '#0a0b0e',
          900: '#101116',
          850: '#16171e',
          800: '#1c1e27',
          750: '#232632',
          700: '#2b2e3d',
          600: '#3e4256',
          500: '#5c627c',
          400: '#8b92ad',
          300: '#bec4d8',
          200: '#e1e4ef',
          100: '#f0f2f8',
          50: '#f8f9fc',
        },
        tangerine: {
          50: '#fff5f0',
          100: '#ffe8dc',
          200: '#ffd0b8',
          300: '#ffad8a',
          400: '#ff7f52',
          500: '#ff5400', // Primary signal orange
          600: '#eb4400',
          700: '#c43300',
          800: '#9c2a00',
          900: '#7e2504',
        },
        klein: {
          50: '#edf4ff',
          100: '#d7e6ff',
          200: '#b8d3ff',
          300: '#87b6ff',
          400: '#4e8eff',
          500: '#0047ff', // International Klein Blue
          600: '#0038db',
          700: '#002cb0',
          800: '#00258d',
          900: '#052271',
        },
        acid: {
          300: '#f3ff80',
          400: '#ebff47',
          500: '#e2fd52', // Signal Acid Lime
          600: '#c5e324',
        },
        paper: {
          50: '#ffffff',
          100: '#faf9f5',
          200: '#f4f2ea',
          300: '#ebe8dc',
          400: '#dfdac9',
          500: '#ccc6b0',
        }
      },
      boxShadow: {
        'tactile': '0 4px 0 0 rgba(0,0,0,0.65)',
        'tactile-lg': '0 6px 0 0 rgba(0,0,0,0.7)',
        'tactile-orange': '0 4px 0 0 #c43300',
        'tactile-blue': '0 4px 0 0 #002cb0',
        'inset-panel': 'inset 0 2px 5px rgba(0,0,0,0.5)',
        'paper-card': '0 1px 3px rgba(0,0,0,0.06), 0 8px 24px -4px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
};
