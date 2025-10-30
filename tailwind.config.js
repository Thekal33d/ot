/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Palette inspired by the provided refs
        'ink': '#0A0A0A',
        'paper': '#F4F4F4',
        'lavender': '#E8D7FF',
        'coin-yellow': '#FFD84D',
        'coin-mint': '#39C09A',
        'deep-forest': '#2F3E33',
        'slate-void': '#1B1B1B'
      },
      boxShadow: {
        soft: '6px 6px 0 0 rgba(0,0,0,0.75)',
        glow: '0 0 0 3px #0A0A0A, 8px 8px 0 0 rgba(0,0,0,0.75)'
      },
      borderRadius: {
        brutal: '14px'
      },
      fontFamily: {
        display: ['Chivo', 'system-ui', 'sans-serif'],
        grotesk: ['Space Grotesk', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}


