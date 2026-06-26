/** @type {import('tailwindcss').Config} */
export default {
  content: ['./public/**/*.{html,js}'],
  safelist: ['btn-primary', 'btn-outline', 'btn-icon', 'pill', 'card'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        accent: {
          DEFAULT: '#6366F1',
          hover: '#4F46E5'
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
