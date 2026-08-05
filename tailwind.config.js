/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#0b0f19",
          card: "#131a2a",
          border: "#1e293b",
          gold: "#f59e0b",
          red: "#ef4444",
          green: "#10b981",
          blue: "#3b82f6",
          purple: "#8b5cf6",
          cyan: "#06b6d4"
        }
      },
      fontFamily: {
        mono: ['"Fira Code"', '"JetBrains Mono"', "monospace"]
      }
    },
  },
  plugins: [],
}
