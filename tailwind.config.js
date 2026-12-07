/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        espresso: "#17110e",
        charcoal: "#221a16",
        ivory: "#f6efe4",
        sand: "#c9bba9",
        gold: { DEFAULT: "#c9a45c", light: "#e6cd92", dark: "#a8843f" },
      },
      fontFamily: {
        serif: ['"Iowan Old Style"', '"Palatino Linotype"', "Palatino", "Georgia", "serif"],
        sans: ["system-ui", "-apple-system", '"Segoe UI"', "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
};
