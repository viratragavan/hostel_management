/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F1E7',
        paperDark: '#EDE5D3',
        ink: '#2B2620',
        inkSoft: '#5B5346',
        rule: '#D8CDB6',
        navy: '#2F4858',
        navyDeep: '#22363F',
        brass: '#C08A28',
        brassSoft: '#E7CB93',
        sage: '#4C7A52',
        sageSoft: '#DCE8DD',
        brick: '#B3492C',
        brickSoft: '#F1DBD2',
      },
      fontFamily: {
        serif: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(43, 38, 32, 0.06), 0 1px 0 rgba(43,38,32,0.04)',
      },
    },
  },
  plugins: [],
}
