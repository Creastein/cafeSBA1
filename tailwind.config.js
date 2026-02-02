export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sugar Bloom Brand Palette
        'brand-pink': '#FFD1DC',
        'brand-cream': '#FFFDD0',
        'brand-peach': '#FFDAB9',
        'brand-white': '#FFFAF0',     // Floral White
        'brand-text': '#4A4A4A',
        'brand-text-light': '#666666', // Darkened for better readability
      },
      fontFamily: {
        'heading': ['Playfair Display', 'serif'],
        'body': ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        'xl': '24px',
        '2xl': '32px',
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [],
}
