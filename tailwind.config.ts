import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // JalNiti Brand Colors
        'navy': {
          DEFAULT: '#0F2A44',
          dark: '#0B1020',
          darker: '#070B16',
        },
        'agri-green': '#8BCF9E',
        'water-blue': '#2FA4FF',
        'warning-red': '#E5533D',
        'success-green': '#8BCF9E',
        'warning-yellow': '#F5A623',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
