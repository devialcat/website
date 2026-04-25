import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: '#0ea5e9',
        forest: '#059669'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(2, 132, 199, 0.15)'
      }
    }
  },
  plugins: []
};

export default config;
