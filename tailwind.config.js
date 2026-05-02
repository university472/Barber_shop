// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
//   theme: {
//     extend: {
//       colors: {
//         gold: {
//           300: '#F0D060',
//           400: '#D4AF37',
//           500: '#C9A84C',
//           600: '#B8860B'
//         },
//         barber: {
//           dark: '#0A0A0A',
//           surface: '#111111',
//           card: '#1A1A1A',
//           border: '#2A2A2A',
//           muted: '#3A3A3A'
//         },
//         cream: '#F5F0E8'
//       },
//       fontFamily: {
//         display: ['"Playfair Display"', 'Georgia', 'serif'],
//         body: ['"Work Sans"', '"Helvetica Neue"', 'sans-serif']
//       }
//     }
//   },
//   plugins: []
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#F0D060',
          400: '#D4AF37',
          500: '#C9A84C',
          600: '#B8860B'
        },
        barber: {
          dark: '#0A0A0A',
          surface: '#111111',
          card: '#1A1A1A',
          border: '#2A2A2A',
          muted: '#3A3A3A'
        },
        cream: '#F5F0E8'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Work Sans"', '"Helvetica Neue"', 'sans-serif']
      }
    }
  },
  plugins: []
}
