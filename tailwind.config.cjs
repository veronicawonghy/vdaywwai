/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#fdd6e4",
        berry: "#f06292",
        cocoa: "#5d4037"
      },
      fontFamily: {
        display: ['"Press Start 2P"', "system-ui", "sans-serif"]
      },
      boxShadow: {
        "pixel-soft": "0 0 0 2px #fecdd3, 4px 4px 0 0 rgba(148, 27, 74, 0.25)"
      },
      keyframes: {
        "pixel-heart-beat": {
          "0%, 100%": { transform: "scale(1)", filter: "brightness(1)" },
          "50%": { transform: "scale(1.12)", filter: "brightness(1.12)" }
        },
        "pixel-heart-float": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "20%": { opacity: "1" },
          "100%": { transform: "translateY(-40px)", opacity: "0" }
        }
      },
      animation: {
        "pixel-heart-beat": "pixel-heart-beat 1.4s ease-in-out infinite",
        "pixel-heart-float": "pixel-heart-float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

