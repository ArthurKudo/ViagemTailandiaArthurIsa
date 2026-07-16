/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#ECE7D3',
        card: '#FBF8EE',
        ink: '#17332E',
        inkSoft: '#56675F',
        jade: '#0F5C52',
        jadeDark: '#0A3B35',
        gold: '#C99A3B',
        goldLight: '#E8CE8B',
        coral: '#E0604C',
        // Nome "hairline" (não "dashed") para não colidir com a utility nativa border-dashed (border-style).
        hairline: 'rgba(23,51,46,.16)',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      keyframes: {
        'flip-in': {
          '0%': { transform: 'translateY(-45%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.96)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'flip-in': 'flip-in 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        'pop-in': 'pop-in 0.15s ease-out',
      },
    },
  },
  plugins: [],
}
