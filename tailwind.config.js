/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts}"],
  theme: {
    extend: {
      screens: {
        xs: "420px",
      },
      colors: {
        // Near-black brutalist surface
        bg: "#0A0A0A",
        panel: "#121212",
        panelAlt: "#181818",
        line: "#262626",
        text: "#F2F2F2",
        muted: "#8A8A8A",
        // The one loud accent
        accent: {
          DEFAULT: "#E8361F",
          hover: "#FF4A2E",
        },
        // Agent cursor colors: the only non-red hues on the site
        agent: {
          blue: "#3B82F6",
          green: "#22C55E",
          yellow: "#EAB308",
          purple: "#A855F7",
          orange: "#F97316",
          cyan: "#06B6D4",
        },
      },
      fontFamily: {
        display: ["Anton", "'Bebas Neue'", "Impact", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        sign: ["Caveat", "cursive"],
      },
      letterSpacing: {
        label: "0.22em",
      },
    },
  },
  plugins: [],
};
