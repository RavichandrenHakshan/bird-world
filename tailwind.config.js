/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx,mdx}',
    './src/components/**/*.{js,jsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F1F7F4',
          100: '#DCECE4',
          200: '#B8D8C9',
          300: '#8ABEA7',
          400: '#589E82',
          500: '#357D62',
          600: '#25614B',
          700: '#1D4D3C',
          800: '#173D30',
          900: '#133227',
          950: '#0B1F18',
        },
        cream: {
          50: '#FEFEFC',
          100: '#FAF7F0',
          200: '#F2ECE0',
          300: '#E5DCC9',
          400: '#D2C5AA',
        },
        sage: {
          50: '#F4F7F2',
          100: '#E5EDE0',
          200: '#CBDAC2',
          300: '#A6C098',
          500: '#648556',
        },
        ochre: {
          400: '#D49A45',
          500: '#BE7F2B',
          600: '#9A621C',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 12px 36px -12px rgba(19, 50, 39, 0.12)',
        'editorial-lg': '0 24px 60px -18px rgba(19, 50, 39, 0.18)',
      },
    },
  },
  plugins: [],
};
