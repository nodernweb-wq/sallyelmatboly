/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#12100e", deep: "#0d0b0a", head: "#151210", surface: "#181411", card: "#1d1815", line: "#2a231e",
        gold: "#e9c349", "gold-d": "#d3ae37", peach: "#fdb48d", pink: "#f979a8", ink: "#f6f0e7", muted: "#a89f94",
        wa: "#25d366", chat: "#12382f", "chat-out": "#0b4d3f",
      },
      fontFamily: {
        sans: ["var(--f-ar)", "var(--f-lat)", "system-ui", "sans-serif"],
        num: ["var(--f-num)", "var(--f-ar)", "var(--f-lat)", "system-ui", "sans-serif"],
      },
      boxShadow: { gold: "0 10px 34px -10px rgb(233 195 73 / .55)", wa: "0 12px 40px -10px rgb(37 211 102 / .6)" },
    },
  },
  plugins: [],
};
