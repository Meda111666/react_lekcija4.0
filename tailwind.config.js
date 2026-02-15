/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
          mainBlue: "#1E40AF",
          mainGreen: "#22C55E",
          red: "#EF4444",
          gray: "#6B7280",
        },
    },
  },
  plugins: [],
}

