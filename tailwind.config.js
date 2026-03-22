/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#003f7a",
        secondary: "#fecb00",
        "accent-blue": "#2d68ff",
        background: "#f9f9fa",
        "on-background": "#1a1c1d",
        surface: "#ffffff",
        "surface-variant": "#f3f3f4",
        "outline-variant": "#c2c6d3",
        error: "#ba1a1a",
        "on-primary": "#ffffff",
        "sent-pos": "#52b788",
        "sent-neu": "#94a3b8",
        "sent-neg": "#f87171",
      },
      fontFamily: {
        headline: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
