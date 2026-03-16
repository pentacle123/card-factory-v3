/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        kb: {
          gold: "#e8a800",
          goldBright: "#f5b800",
          dark: "#2a2a2a",
          sub: "#5a5a5a",
          badge: "#6b6b5a",
          badgeBg: "#f5e6a0",
          mint: "#e8f4f0",
          mintDark: "#d4eae4",
        },
        cf: {
          bg: "#0a0a0c",
          cyan: "#00e0f0",
          purple: "#a78bfa",
          orange: "#f0a040",
        },
      },
      fontFamily: {
        pretendard: ["Pretendard", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
    },
  },
  plugins: [],
};
