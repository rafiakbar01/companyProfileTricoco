/** Palette: Cream (#F3EEE3), Ink Black (#111111), Burnt Orange (#D9541E)
 *  Editorial luxury high-contrast design.
 *  Nama token lama (gold/ember/ivory/ink) tetap di-mapping agar seluruh
 *  komponen dan admin panel tetap berfungsi serasi.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F3EEE3',
          50: '#FCFAF6',
          100: '#F8F5EE',
          200: '#F3EEE3',
          300: '#EBE5D8',
          400: '#E2DAC9',
        },
        ink: {
          DEFAULT: '#F3EEE3',
          black: '#111111',
          charcoal: '#1A1A1A',
          muted: '#524F49',
        },
        charcoal: '#F3EEE3',
        darkGray: '#EBE5D8',
        line: 'rgba(17, 17, 17, 0.12)',
        burntOrange: {
          DEFAULT: '#D9541E',
          50: '#FDF6F0',
          100: '#FCEEE8',
          200: '#F9DCDE',
          300: '#F4B89B',
          500: '#D9541E',
          600: '#C04514',
          700: '#A8380C',
          800: '#872B07',
        },
        accent: {
          DEFAULT: '#D9541E',
          ember: '#D9541E',
          bright: '#F06730',
          green: '#2E7D5B',
        },
        ember: {
          100: '#FCEEE8',
          300: '#F4B89B',
          DEFAULT: '#D9541E',
          500: '#D9541E',
          600: '#C04514',
          700: '#D9541E',
          800: '#A8380C',
        },
        gold: {
          100: '#FCEEE8',
          300: '#F4B89B',
          DEFAULT: '#D9541E',
          500: '#D9541E',
          600: '#C04514',
          700: '#D9541E',
          800: '#A8380C',
        },
        burgundy: {
          900: '#111111',
          700: '#1F1D1B',
          500: '#383532',
        },
        ivory: {
          DEFAULT: '#111111',
          muted: '#524F49',
        },
        surface: {
          1: '#EBE5D8',
          2: '#FFFFFF',
          3: '#E2DAC9',
        },
        success: '#2E7D5B',
        warning: '#B45309',
        danger: '#DC2626',
        info: '#2563EB',
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderColor: {
        line: 'rgba(17, 17, 17, 0.12)',
      },
      borderRadius: {
        industrial: '4px',
        panel: '8px',
      },
      maxWidth: {
        container: '1200px',
        reading: '720px',
      },
      animation: {
        'fade-in': 'fadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in-up': 'fadeInUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in-down': 'fadeInDown 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 17, 17, 0.04), 0 10px 30px -18px rgba(17, 17, 17, 0.16)',
        'card-hover': '0 2px 4px rgba(17, 17, 17, 0.05), 0 22px 40px -22px rgba(17, 17, 17, 0.24)',
        'gold-glow': '0 0 24px rgba(217, 84, 30, 0.22)',
      },
    },
  },
  plugins: [],
}
