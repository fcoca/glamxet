/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Paleta inspirada en les imatges artesanals: tons terrosos, càlids, alegres
        glamxet: {
          cream: '#FFF4F5',
          sand: '#D99CB1',
          terracotta: '#AF1F45',
          terracottaLight: '#C93A60',
          sage: '#006854',
          sageLight: '#C4FFEA',
          mustard: '#006B57',
          mustardLight: '#FFE0E9',
          rose: '#C47B8A',
          roseLight: '#FFE0E9',
          charcoal: '#4B2132',
          charcoalLight: '#7E4D5F',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        // Tipografies de la marca (extretes del PDF de la targeta)
        display: ['Zilla Slab', 'Georgia', 'serif'], // Títols, text expressiu
        body: ['Merriweather Sans', 'system-ui', 'sans-serif'], // Text de cos, UI
        accent: ['Zilla Slab', 'Georgia', 'serif'], // Cites, lema
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [
    function({ addUtilities, addComponents, theme }) {
      // Components reutilitzables (botons, cards, inputs, badges)
      addComponents({
        '.btn': {
          '@apply inline-flex items-center justify-center px-6 py-3 rounded-full font-body font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed': {},
        },
        '.btn-primary': {
          '@apply btn bg-glamxet-terracotta text-glamxet-white hover:bg-glamxet-terracottaLight focus:ring-glamxet-terracotta': {},
        },
        '.btn-secondary': {
          '@apply btn bg-glamxet-sage text-glamxet-white hover:bg-glamxet-sageLight focus:ring-glamxet-sage': {},
        },
        '.btn-outline': {
          '@apply btn border-2 border-glamxet-terracotta text-glamxet-terracotta hover:bg-glamxet-terracotta hover:text-glamxet-white focus:ring-glamxet-terracotta': {},
        },
        '.btn-ghost': {
          '@apply btn text-glamxet-charcoalLight hover:text-glamxet-terracotta hover:bg-glamxet-sand focus:ring-glamxet-terracotta': {},
        },
        '.card': {
          '@apply bg-glamxet-white rounded-2xl shadow-soft overflow-hidden transition-all duration-300 hover:shadow-medium': {},
        },
        '.card-hover-lift': {
          '@apply hover:-translate-y-1 hover:shadow-lg': {},
        },
        '.input-field': {
          '@apply w-full px-4 py-3 rounded-xl border border-glamxet-sand bg-glamxet-white text-glamxet-charcoal placeholder-glamxet-charcoalLight focus:outline-none focus:ring-2 focus:ring-glamxet-terracottaLight focus:border-transparent transition-all duration-200': {},
        },
        '.label-field': {
          '@apply block text-sm font-medium text-glamxet-charcoalLight mb-1': {},
        },
        '.section-container': {
          '@apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24': {},
        },
        '.badge': {
          '@apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium': {},
        },
        '.badge-premium': {
          '@apply badge bg-glamxet-mustardLight text-glamxet-charcoal': {},
        },
        '.badge-accessible': {
          '@apply badge bg-glamxet-sageLight text-glamxet-charcoal': {},
        },
      });

      // Utilitats personalitzades
      addUtilities({
        '.shadow-soft': {
          'box-shadow': '0 2px 15px -3px rgba(61, 61, 61, 0.07), 0 10px 20px -2px rgba(61, 61, 61, 0.04)',
        },
        '.shadow-medium': {
          'box-shadow': '0 4px 25px -5px rgba(61, 61, 61, 0.1), 0 20px 40px -5px rgba(61, 61, 61, 0.06)',
        },
        '.shadow-lg': {
          'box-shadow': '0 10px 40px -10px rgba(61, 61, 61, 0.15), 0 30px 60px -10px rgba(61, 61, 61, 0.08)',
        },
        '.text-balance': {
          'text-wrap': 'balance',
        },
        '.animate-delay-100': { 'animation-delay': '100ms' },
        '.animate-delay-200': { 'animation-delay': '200ms' },
        '.animate-delay-300': { 'animation-delay': '300ms' },
        '.animate-delay-400': { 'animation-delay': '400ms' },
        '.animate-delay-500': { 'animation-delay': '500ms' },
      });
    },
  ],
};