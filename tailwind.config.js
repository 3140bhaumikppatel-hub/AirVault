/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        airvault: {
          50: "#eef8f7",
          100: "#d8efec",
          500: "#16817d",
          600: "#0f6f6b",
          700: "#0f5755",
          900: "#0f3d3e",
        },
      },
    },
  },
  plugins: [],
};
