/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#FEF9F8',
        blush: '#FDEDEB',
        powder: '#F8DFDC',
        rosebeige: '#F0D1CB',
        dusty: '#D59892',
        mutedrose: '#B87570',
        espresso: '#47312A',
        taupe: '#CEC0BC',
        // semantic aliases
        surface: '#FFFFFF',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(71, 49, 42, 0.06)',
        lifted: '0 12px 32px rgba(71, 49, 42, 0.12)',
        card: '0 2px 12px rgba(71, 49, 42, 0.05)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'marquee': 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
