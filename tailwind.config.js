/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E2230",       // deep lab-navy — dark sections, headers
        paper: "#F2F6F5",     // cool clinical white — page background
        teal: {
          DEFAULT: "#157A72",
          light: "#CFEEE9",
          dark: "#0E5850",
        },
        amber: {
          DEFAULT: "#E2A33D",
          light: "#FBEBD1",
          dark: "#B87C1F",
        },
        slate: {
          DEFAULT: "#56666F",
          light: "#8A99A1",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sig: "2px", // near-square, lab-instrument feel — used sparingly
      },
    },
  },
  plugins: [],
};
