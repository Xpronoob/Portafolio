/** @type {import('tailwindcss').Config} */
export default {
  content: ['./public/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Consolas', 'monospace']
      },
      colors: {
        accent: {
          DEFAULT: '#2F4BD8',
          hover: '#2238B0',
          light: '#8EA0FF',
          soft: '#E6EAFC',
          deep: '#1F2645'
        },
        ink: {
          50: '#F5F6F8',
          100: '#ECEEF2',
          200: '#DDE1EA',
          400: '#9AA3B8',
          500: '#5A6275',
          700: '#2A303D',
          800: '#181C25',
          900: '#11141B',
          950: '#0B0D12'
        }
      },
      screens: {
        xs: '350px'
      }
    }
  },
  plugins: [],
  darkMode: 'class'
}
